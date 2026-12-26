import http.server, sys, urllib.parse
TEXT = {
    "ja": (["吾輩は猫である.csv", "名前はまだ無い.pdf", "どこで生れたか.zip"], "吾輩は猫である", "名前はまだ無い。どこで生れたかとんと見当がつかぬ。"),
    "en": (["r8vq2kzm.csv", "h7xc9p.pdf", "z2nf6wj.zip"], "m5dq1s xr9", "p3ky7g nw2c t6bz4h qv8m w9fj2r dx5k."),
}
names, TITLE, BODY = TEXT[sys.argv[1]]
FILES = dict(zip(names, [52000, 380000, 2400000]))
PAGE = f"<!doctype html><meta charset=utf-8><meta name=color-scheme content='light dark'><title>{TITLE}</title><body style='font-family:sans-serif;margin:24px'><h1>{TITLE}</h1><p>{BODY}</p>" + "".join(f"<p><a href='/{urllib.parse.quote(n)}'>{n}</a></p>" for n in FILES)
class H(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        name = urllib.parse.unquote(self.path[1:])
        body = b"0" * FILES[name] if name in FILES else PAGE.encode()
        self.send_response(200)
        if name in FILES:
            self.send_header("Content-Type", "application/octet-stream")
            self.send_header("Content-Disposition", "attachment; filename*=UTF-8''" + urllib.parse.quote(name))
        else:
            self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def log_message(self, *a): pass
http.server.ThreadingHTTPServer(("127.0.0.1", 8765), H).serve_forever()
