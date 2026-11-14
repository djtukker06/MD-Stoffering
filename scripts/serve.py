#!/usr/bin/env python3
"""Lokale dev-server zonder browsercache, zodat je na een aanpassing altijd de nieuwste versie ziet.

Gebruik:  python3 scripts/serve.py [poort] [map]
          python3 scripts/serve.py 4173                          (development, deze map)
          python3 scripts/serve.py 4174 ../md-stoffering-main    (main-worktree)
Onbekende URL's tonen 404.html, net als straks op de echte hosting.
"""
import functools, http.server, os, sys

port = int(sys.argv[1]) if len(sys.argv) > 1 else 4173
root = os.path.abspath(sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), ".."))

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def send_error(self, code, message=None, explain=None):
        page = os.path.join(root, "404.html")
        if code == 404 and os.path.exists(page):
            body = open(page, "rb").read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)
            return
        super().send_error(code, message, explain)

http.server.ThreadingHTTPServer.allow_reuse_address = True
with http.server.ThreadingHTTPServer(("", port), functools.partial(Handler, directory=root)) as httpd:
    print(f"MD Stoffering op http://localhost:{port}  ({root})", flush=True)
    httpd.serve_forever()
