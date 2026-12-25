import sys,subprocess,numpy as np,cv2
from PIL import Image,ImageDraw
S=sys.argv[1]; W,H=1080,1920; FPS=30
SW,SH=671,1452; X0=(W-SW)//2; Y0=412
bg=np.array(Image.open(f'{S}/bg.png').convert('RGB')).astype(np.float32)
end=np.array(Image.open(f'{S}/end.png').convert('RGB')).astype(np.float32)
caps={k:np.array(Image.open(f'{S}/{k}.png').convert('RGBA')).astype(np.float32) for k in ('c1','c2','c3','c4')}
m=Image.new('L',(SW,SH),0);ImageDraw.Draw(m).rounded_rectangle((0,0,SW-1,SH-1),radius=64,fill=255)
mask=(np.array(m).astype(np.float32)/255)[...,None]
PRE=0.9; ENDD=5.4
sched=[('c1',0,3.5),('c2',3.5,7.2),('c3',7.2,13.1),('c4',13.1,99)]
cap=cv2.VideoCapture(f'{S}/clip.mp4'); n=int(cap.get(cv2.CAP_PROP_FRAME_COUNT)); clipd=n/FPS
total=PRE+clipd+ENDD; N=int(total*FPS)
out=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','17','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart',f'{S}/out_silent.mp4'],stdin=subprocess.PIPE)
last=None
def ease(x): x=min(max(x,0),1); return 1-(1-x)**3
for i in range(N):
    t=i/FPS
    ok,fr=cap.read() if (t>=PRE or last is None) else (False,None)
    if ok: last=cv2.cvtColor(cv2.resize(fr,(SW,SH),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB).astype(np.float32)
    img=bg.copy()
    dy=0
    y=Y0+dy; reg=img[y:y+SH,X0:X0+SW]; reg[:]=last*mask+reg*(1-mask)
    if dy: img[Y0+SH:,:]=img[Y0+SH:,:]  # no-op
    for k,a,b in sched:
        al=min(1,(t-a)/0.25,(b-t)/0.25) if a<=t<=b else 0
        if al>0:
            c=caps[k]; A=c[...,3:4]/255*al; img=img*(1-A)+c[...,:3]*A
    if t>PRE+clipd:
        al=ease((t-PRE-clipd)/0.4); img=img*(1-al)+end*al
    out.stdin.write(np.clip(img,0,255).astype(np.uint8).tobytes())
    if abs(t-1.5)<1e-6 or abs(t-9)<1e-6 or abs(t-14.5)<1e-6 or i==N-1:
        Image.fromarray(np.clip(img,0,255).astype(np.uint8)).save(f'{S}/prev_{i}.png')
out.stdin.close(); out.wait(); print('frames',N,'dur',round(total,2))
