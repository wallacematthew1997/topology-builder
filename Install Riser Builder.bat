@echo off
title Install Riser Builder
echo.
echo  Riser Builder installer
echo  Downloading the latest version from GitHub...
echo.
set "OUT=%TEMP%\Riser-Builder-Setup.exe"
if exist "%OUT%" del /f /q "%OUT%" >nul 2>&1
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; $ProgressPreference='SilentlyContinue'; Invoke-WebRequest -UseBasicParsing -Uri 'https://github.com/wallacematthew1997/topology-builder/releases/latest/download/Riser-Builder-Setup.exe' -OutFile ($env:TEMP + '\Riser-Builder-Setup.exe')"
if not exist "%OUT%" (
  echo  The download did not finish. Check the internet connection and try again,
  echo  or download Riser-Builder-Setup.exe from the Releases page on GitHub.
  echo.
  pause
  exit /b 1
)
echo  Starting the installer. It adds a Riser Builder shortcut to your desktop
echo  and Start menu. If Windows shows a blue warning, click More info, then Run anyway.
echo.
start "" "%OUT%"
