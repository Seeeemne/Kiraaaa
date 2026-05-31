from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import webbrowser
from pathlib import Path


HOST = "127.0.0.1"
PORT = 8000


class CustomHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


def main():
    project_path = Path(__file__).parent.resolve()

    server = ThreadingHTTPServer((HOST, PORT), CustomHandler)

    print("Сервер запущен!")
    print(f"Папка проекта: {project_path}")
    print(f"Открой сайт: http://{HOST}:{PORT}")
    print("Чтобы остановить сервер, нажми Ctrl + C")

    webbrowser.open(f"http://{HOST}:{PORT}")

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nСервер остановлен.")


if __name__ == "__main__":
    main()