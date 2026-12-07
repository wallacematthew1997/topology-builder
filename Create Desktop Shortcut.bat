@echo off
title Riser Builder desktop shortcut
set "PS1=%TEMP%\riser-shortcut.ps1"
> "%PS1%" echo $roots = @($env:LOCALAPPDATA + '\Programs', $env:ProgramFiles, ${env:ProgramFiles(x86)})
>>"%PS1%" echo $exe = $null
>>"%PS1%" echo foreach ($r in $roots) { if (-not $exe -and $r -and (Test-Path $r)) { $exe = Get-ChildItem -Path $r -Filter 'Riser Builder.exe' -Recurse -ErrorAction SilentlyContinue ^| Select-Object -First 1 -ExpandProperty FullName } }
>>"%PS1%" echo if (-not $exe) { Write-Host ''; Write-Host ' Riser Builder is not installed yet. Run Install Riser Builder first.'; exit 1 }
>>"%PS1%" echo $lnk = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Riser Builder.lnk'
>>"%PS1%" echo $s = (New-Object -ComObject WScript.Shell).CreateShortcut($lnk)
>>"%PS1%" echo $s.TargetPath = $exe
>>"%PS1%" echo $s.WorkingDirectory = Split-Path $exe
>>"%PS1%" echo $s.IconLocation = $exe + ',0'
>>"%PS1%" echo $s.Description = 'Riser Builder'
>>"%PS1%" echo $s.Save()
>>"%PS1%" echo Write-Host ''; Write-Host (' Desktop shortcut created: ' + $lnk)
powershell -NoProfile -ExecutionPolicy Bypass -File "%PS1%"
del /f /q "%PS1%" >nul 2>&1
echo.
pause
