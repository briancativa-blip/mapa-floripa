@echo off
cd /d "%~dp0"
node actualizar-agua.cjs
if errorlevel 1 goto fin
git diff --quiet agua.js
if errorlevel 1 (
  git add agua.js
  git commit -q -m "Agua del IMA actualizada"
  git push -q
  echo Subido: el celular ya ve el agua nueva.
) else (
  echo No hace falta subir nada.
)
:fin
pause
