import os
import subprocess
import time
import webbrowser

print("Starting Django server...")
manage_exe_path = os.path.join(os.getcwd(), "manage", "manage.exe")

if os.path.exists(manage_exe_path):
  subprocess.Popen([manage_exe_path, "runserver", "127.0.0.1:8000", "--noreload"])
else:
  subprocess.Popen(["python", "manage.py", "runserver", "127.0.0.1:8000", "--noreload"])

time.sleep(3)
print("Opening browser...")
webbrowser.open("http://127.0.0.1:8000/app/login")

