import shutil, os
print("Before:", os.listdir('.'))
shutil.copyfile('index-v3.html', 'index.html')
shutil.copyfile('sw-v2.js', 'sw.js')
print("Copied index-v3.html -> index.html and sw-v2.js -> sw.js")