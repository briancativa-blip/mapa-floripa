@echo off
rem Doble clic: actualiza y espera una tecla. La tarea programada lo corre con "auto" (sin pausa, deja registro).
cd /d "%~dp0"
if /i "%~1"=="auto" (
  echo ==== %date% %time% >> registro-agua.txt
  call :actualizar >> registro-agua.txt 2>&1
  exit /b
)
call :actualizar
pause
exit /b

:actualizar
node actualizar-agua.cjs
if errorlevel 1 exit /b 1
git diff --quiet agua.js
if errorlevel 1 (
  git add agua.js
  git commit -q -m "Agua del IMA actualizada"
  git push -q
  echo Subido: el celular ya ve el agua nueva.
) else (
  echo No hace falta subir nada.
)
exit /b 0
