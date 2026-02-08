@echo off
REM ImmoSaaS Installation Script for Windows
REM This script installs all dependencies and sets up the application

setlocal enabledelayedexpansion

echo.
echo ==========================================
echo ImmoSaaS - Installation Script for Windows
echo ==========================================
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo Error: This script must be run as Administrator
    echo Please right-click on this file and select "Run as administrator"
    pause
    exit /b 1
)

REM Step 1: Check PHP
echo.
echo Step 1: Checking PHP installation...
where php >nul 2>&1
if %errorLevel% neq 0 (
    echo Warning: PHP not found
    echo Please install PHP from https://windows.php.net/download/
    echo Make sure to add PHP to your system PATH
    pause
    exit /b 1
) else (
    for /f "tokens=2" %%i in ('php -v ^| findstr /R "PHP [0-9]"') do set PHP_VERSION=%%i
    echo [OK] PHP !PHP_VERSION! found
)

REM Step 2: Check Composer
echo.
echo Step 2: Checking Composer installation...
where composer >nul 2>&1
if %errorLevel% neq 0 (
    echo Warning: Composer not found
    echo Please install Composer from https://getcomposer.org/download/
    pause
    exit /b 1
) else (
    echo [OK] Composer found
)

REM Step 3: Check Node.js
echo.
echo Step 3: Checking Node.js installation...
where node >nul 2>&1
if %errorLevel% neq 0 (
    echo Warning: Node.js not found
    echo Please install Node.js from https://nodejs.org/
    echo Make sure to add Node.js to your system PATH
    pause
    exit /b 1
) else (
    for /f "tokens=1" %%i in ('node -v') do set NODE_VERSION=%%i
    echo [OK] Node.js !NODE_VERSION! found
)

REM Step 4: Check MySQL
echo.
echo Step 4: Checking MySQL installation...
where mysql >nul 2>&1
if %errorLevel% neq 0 (
    echo Warning: MySQL not found
    echo Please install MySQL from https://dev.mysql.com/downloads/mysql/
    echo Make sure to add MySQL to your system PATH
    pause
    exit /b 1
) else (
    echo [OK] MySQL found
)

REM Step 5: Install Laravel dependencies
echo.
echo Step 5: Installing Laravel dependencies...
echo This may take a few minutes...
call composer install --no-interaction
if %errorLevel% neq 0 (
    echo Error: Failed to install Laravel dependencies
    pause
    exit /b 1
)
echo [OK] Laravel dependencies installed

REM Step 6: Install Node dependencies
echo.
echo Step 6: Installing Node.js dependencies...
echo This may take a few minutes...
cd frontend
call npm install
if %errorLevel% neq 0 (
    echo Error: Failed to install Node.js dependencies
    cd ..
    pause
    exit /b 1
)
cd ..
echo [OK] Node.js dependencies installed

REM Step 7: Setup environment file
echo.
echo Step 7: Setting up environment configuration...
if not exist .env (
    copy .env.example .env
    echo [OK] Created .env file from .env.example
) else (
    echo [OK] .env file already exists
)

REM Step 8: Generate application key
echo.
echo Step 8: Generating application key...
call php artisan key:generate
if %errorLevel% neq 0 (
    echo Error: Failed to generate application key
    pause
    exit /b 1
)
echo [OK] Application key generated

REM Step 9: Create database
echo.
echo Step 9: Setting up database...
echo Please enter your MySQL root password when prompted:
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS immosaas_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
if %errorLevel% neq 0 (
    echo Error: Failed to create database
    echo Make sure MySQL is running and credentials are correct
    pause
    exit /b 1
)
echo [OK] Database created

REM Step 10: Run migrations
echo.
echo Step 10: Running database migrations...
call php artisan migrate --force
if %errorLevel% neq 0 (
    echo Error: Failed to run migrations
    pause
    exit /b 1
)
echo [OK] Migrations completed

REM Step 11: Build frontend
echo.
echo Step 11: Building frontend...
cd frontend
call npm run build
if %errorLevel% neq 0 (
    echo Error: Failed to build frontend
    cd ..
    pause
    exit /b 1
)
cd ..
echo [OK] Frontend built

REM Step 12: Setup complete
echo.
echo ==========================================
echo Installation Complete!
echo ==========================================
echo.
echo Next steps:
echo.
echo 1. Update your .env file with database credentials:
echo    - DB_HOST=localhost
echo    - DB_DATABASE=immosaas_db
echo    - DB_USERNAME=root
echo    - DB_PASSWORD=your_password
echo.
echo 2. Start the development servers:
echo.
echo    Terminal 1 (Backend):
echo    $ php artisan serve
echo.
echo    Terminal 2 (Frontend):
echo    $ cd frontend
echo    $ npm run dev
echo.
echo 3. Access the application:
echo    - Frontend: http://localhost:5173
echo    - Backend: http://localhost:8000
echo    - GraphQL: http://localhost:8000/graphql
echo.
echo 4. Default credentials:
echo    - Email: admin@immosaas.com
echo    - Password: password
echo.
echo ==========================================
echo.
echo Installation script completed successfully!
echo.
pause
