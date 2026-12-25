import sys,os,base64;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from still import serve
from playwright.sync_api import sync_playwright
JS=r"""()=>{ctx.save();ctx.fillStyle='#0E0E0C';ctx.fillRect(0,0,W,H);const im=IMG.miami_cab,s=1600/im.naturalWidth;ctx.imageSmoothingQuality='high';const ih=im.naturalHeight*s;ctx.drawImage(im,580,H-ih,1600,ih);
let g=ctx.createLinearGradient(600,0,1350,0);g.addColorStop(0,'rgba(14,14,12,1)');g.addColorStop(1,'rgba(14,14,12,0)');ctx.fillStyle=g;ctx.fillRect(0,0,1350,H);
g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(14,14,12,.75)');g.addColorStop(.3,'rgba(14,14,12,0)');g.addColorStop(.72,'rgba(14,14,12,0)');g.addColorStop(1,'rgba(14,14,12,.85)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
ctx.drawImage(LOGO,50,44,230,230*LOGO.naturalHeight/LOGO.naturalWidth);
ctx.shadowColor='rgba(0,0,0,.6)';ctx.shadowBlur=30;text('로보택시',70,420,K9(150),C.ink);ctx.shadowBlur=0;
block('부상자 0명?',110,660,205,1);ctx.shadowColor='rgba(0,0,0,.7)';ctx.shadowBlur=30;text('세는 법이 달랐다',70,880,K9(136),C.ink);ctx.shadowBlur=0;
ctx.save();ctx.translate(1610,235);ctx.rotate(.09);ctx.fillStyle='rgba(14,14,12,.8)';rr(-235,-88,470,176,14);ctx.fill();ctx.strokeStyle=C.red;ctx.lineWidth=11;ctx.stroke();text('팩트체크',0,38,K9(108),C.red,'center');ctx.restore();ctx.restore();return cv.toDataURL('image/jpeg',.95)}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport=dict(width=1920,height=1080));g.goto(f'http://127.0.0.1:{serve()}/index.html');g.wait_for_function('window.READY===true',timeout=60000)
    open('/tmp/th.jpg','wb').write(base64.b64decode(g.evaluate(JS).split(',')[1]))
os.system('ffmpeg -v error -y -i /tmp/th.jpg -vf scale=1280:720:flags=lanczos -q:v 2 out/thumb.jpg')
