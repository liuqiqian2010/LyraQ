from http.server import HTTPServer, BaseHTTPRequestHandler
import os
import mimetypes
import subprocess
import webbrowser

# 修复：确保识别常见静态文件类型
mimetypes.add_type('application/javascript', '.js')
mimetypes.add_type('text/css', '.css')
mimetypes.add_type('image/svg+xml', '.svg')
mimetypes.add_type('image/png', '.png')
mimetypes.add_type('image/jpeg', '.jpg')
mimetypes.add_type('image/gif', '.gif')
mimetypes.add_type('font/woff2', '.woff2')
mimetypes.add_type('font/woff', '.woff')
mimetypes.add_type('application/json', '.json')

class SPAHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        # 处理路径
        path = self.path
        if path == '/':
            path = '/index.html'

        # 本地文件路径
        file_path = os.path.join(os.getcwd(), path.lstrip('/'))

        # 如果文件存在 -> 正常返回静态资源
        if os.path.isfile(file_path):
            self.send_response(200)
            # 自动获取正确的 Content-Type
            content_type, _ = mimetypes.guess_type(file_path)
            self.send_header('Content-Type', content_type or 'application/octet-stream')
            self.end_headers()

            with open(file_path, 'rb') as f:
                self.wfile.write(f.read())
            return

        # 文件不存在 -> 返回 index.html
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.end_headers()
        with open('index.html', 'rb') as f:
            self.wfile.write(f.read())

    # 关闭日志（可选，去掉不影响）
    def log_message(self, format, *args):
        return

if __name__ == '__main__':
    host = '0.0.0.0'
    port = 8000

    print(r'''      ___       ___           ___           ___           ___     
     /\__\     |\__\         /\  \         /\  \         /\  \    
    /:/  /     |:|  |       /::\  \       /::\  \       /::\  \   
   /:/  /      |:|  |      /:/\:\  \     /:/\:\  \     /:/\:\  \  
  /:/  /       |:|__|__   /::\~\:\  \   /::\~\:\  \    \:\~\:\  \ 
 /:/__/        /::::\__\ /:/\:\ \:\__\ /:/\:\ \:\__\    \:\ \:\__\
 \:\  \       /:/~~/~    \/_|::\/:/  / \/__\:\/:/  /     \:\/:/  /
  \:\  \     /:/  /         |:|::/  /       \::/  /       \::/  / 
   \:\  \    \/__/          |:|\/__/        /:/  /        /:/  /  
    \:\__\                  |:|  |         /:/  /        /:/  /   
     \/__/                   \|__|         \/__/         \/__/    
''')
    backend = subprocess.Popen('./backend/backend.exe', stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    chat_server = subprocess.Popen('./chat-server/chat-server.exe', stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    print('后端服务器已启动')
    print('聊天服务器已启动')

    server = HTTPServer((host, port), SPAHandler)
    print(f"前端服务器已在 http://127.0.0.1:{port} 启动")
    webbrowser.open(f"http://127.0.0.1:{port}")
    server.serve_forever()

    print('服务器已停止')
