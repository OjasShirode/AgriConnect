@echo off
title AgriConnect Local Server
echo Starting AgriConnect on http://127.0.0.1:5500 ...
start "" http://127.0.0.1:5500/index.html
python -m http.server 5500 --bind 127.0.0.1
pause
