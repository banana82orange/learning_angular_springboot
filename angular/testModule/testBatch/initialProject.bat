@echo off
set /p moduleName="Enter Module Name (e.g., dashboard, admin): "

echo Creating folders for %moduleName%...

:: สร้างโฟลเดอร์หลักและโฟลเดอร์ย่อย
mkdir %moduleName%
cd %moduleName%
mkdir components guards pages services

echo Generating Angular Module with Routing...

:: รันคำสั่ง ng generate 
:: --flat คือการไม่สร้างโฟลเดอร์ซ้ำซ้อน เพราะเราสร้างไว้ก่อนแล้ว
call ng generate module %moduleName% --routing --flat

echo Setup for %moduleName% completed!
pause