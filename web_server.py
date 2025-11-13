import os
import http.server
import socketserver

print("🔄 MINI APP: Starting web server...")
print(f"📁 Current directory: {os.getcwd()}")

# Проверяем есть ли папка static
try:
    files = os.listdir('static')
    print(f"📁 Static files found: {files}")
except FileNotFoundError:
    print("❌ Static folder not found! Creating...")
    os.makedirs('static', exist_ok=True)


class MyHttpRequestHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory="static", **kwargs)

    def do_GET(self):
        # Для SPA - все пути ведут на index.html
        if self.path != '/' and '.' not in self.path:
            self.path = '/'
        return super().do_GET()

    def log_message(self, format, *args):
        # Убираем лишние логи в консоль
        pass


def start_web_server():
    PORT = int(os.getenv('PORT', 8000))
    print(f"🌐 MINI APP: Starting on port {PORT}")

    with socketserver.TCPServer(("", PORT), MyHttpRequestHandler) as httpd:
        print(f"✅ MINI APP: Running on port {PORT}")
        print("📱 Mini App is READY!")
        print("🚀 Waiting for requests...")
        httpd.serve_forever()


if __name__ == "__main__":
    start_web_server()