import sys,os,threading,http.server,functools,base64
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve():
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=R));threading.Thread(target=s.serve_forever,daemon=True).start();return s.server_port
if __name__=='__main__':
    out=sys.argv[1];ts=[float(x) for x in sys.argv[2:]];os.makedirs(out,exist_ok=True)
    with sync_playwright() as p:
        b=p.chromium.launch();g=b.new_page(viewport=dict(width=1920,height=1080));g.on('console',lambda m:print('JS',m.text));g.on('pageerror',lambda e:print('ERR',e))
        g.goto(f'http://127.0.0.1:{serve()}/index.html');g.wait_for_function('window.READY===true',timeout=60000)
        for t in ts:
            d=g.evaluate("async t=>{await prep(t);render(t);return document.getElementById('out').toDataURL('image/jpeg',.92)}",t);open(f'{out}/{t:07.2f}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        b.close()
