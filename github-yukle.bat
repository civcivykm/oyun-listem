@echo off
chcp 65001 >nul
cd /d "%~dp0"

where git >nul 2>nul
if errorlevel 1 (
  echo Git bulunamadi. https://git-scm.com adresinden Git'i kurup tekrar deneyin.
  pause
  exit /b 1
)

echo Paketler kontrol ediliyor...
call npm install
echo Proje derleniyor...
call npm run build
if errorlevel 1 (
  echo Derleme hatasi oldu. Bu pencereyi kapatmadan Claude'a haber verin.
  pause
  exit /b 1
)

set "MESAJ=%~1"
if "%MESAJ%"=="" set "MESAJ=Siyah-kirmizi ag temasi ve RAWG oyun gorselleri"

if not exist .git git init

git config user.name >nul 2>nul
if errorlevel 1 git config user.name "civcivykm"
git config user.email >nul 2>nul
if errorlevel 1 git config user.email "civcivykm@users.noreply.github.com"

git add .
git commit -m "%MESAJ%"
git branch -M main
git remote remove origin >nul 2>nul
git remote add origin https://github.com/civcivykm/oyun-listem.git

echo.
echo GitHub'a gonderiliyor...
git push -u origin main

echo.
if errorlevel 1 (
  echo Bir sorun oldu. Bu pencereyi kapatmadan Claude'a haber verin.
) else (
  echo BITTI: https://github.com/civcivykm/oyun-listem
)
pause
