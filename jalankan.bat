@echo off
title CBT-AI
cd /d "%~dp0"
if not exist server.py goto belum_ekstrak
where py >nul 2>nul && (py -3 server.py & goto selesai)
python --version >nul 2>nul && (python server.py & goto selesai)
echo Python belum terpasang.
echo Pasang dari https://www.python.org/downloads/ lalu centang "Add python.exe to PATH".
goto selesai
:belum_ekstrak
echo Ekstrak ZIP dulu: klik kanan berkas ZIP, pilih "Extract All", lalu jalankan lagi.
:selesai
pause
