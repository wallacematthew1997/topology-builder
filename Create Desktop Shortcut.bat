@echo off
title Riser Builder desktop shortcut
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$c=@(\"$env:LOCALAPPDATA\Programs\Riser Builder\Riser Builder.exe\",\"$env:LOCALAPPDATA\Programs\riser-builder\Riser Builder.exe\",\"$env:ProgramFiles\Riser Builder\Riser Builder.exe\");" ^
  "$exe=$c | Where-Object { Test-Path $_ } | Select-Object -First 1;" ^
  "if(-not $exe){ $exe=Get-ChildItem \"$env:LOCALAPPDATA\Programs\",\"$env:ProgramFiles\" -Filter 'Riser Builder.exe' -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName };" ^
  "if(-not $exe){ Write-Host ''; Write-Host ' Riser Builder is not installed yet. Run Install Riser Builder first.'; exit 1 };" ^
  "$lnk=Join-Path ([Environment]::GetFolderPath('Desktop')) 'Riser Builder.lnk';" ^
  "$s=(New-Object -ComObject WScript.Shell).CreateShortcut($lnk); $s.TargetPath=$exe; $s.WorkingDirectory=Split-Path $exe; $s.IconLocation=$exe+',0'; $s.Description='Riser Builder'; $s.Save();" ^
  "Write-Host ''; Write-Host ' Desktop shortcut created:' $lnk"
echo.
pause
