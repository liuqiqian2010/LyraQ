import http.server
import socketserver
import subprocess
import webbrowser

PORT = 7999
DIRECTORY = './'


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

print('''\
      ___       ___           ___           ___           ___     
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


with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"服务于 {DIRECTORY}，端口 {PORT}")
    print("按 Ctrl+C 停止服务")
    webbrowser.open(f"http://127.0.0.1:{PORT}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        backend.terminate()
        chat_server.terminate()
        print("\n服务已停止")
