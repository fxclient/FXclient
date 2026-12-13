@echo off
cd /d "%~dp0"
set "FX_NODE=node"
if exist "%~dp0node.exe" set "FX_NODE=%~dp0node.exe"
echo Starting FXclient (connects to Territorial.io online)...
"%FX_NODE%" server.cjs
if errorlevel 1 pause
