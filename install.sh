#!/bin/bash

# ImmoSaaS Installation Script for Linux/Mac
# This script installs all dependencies and sets up the application

set -e

echo "=========================================="
echo "ImmoSaaS - Installation Script"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[!]${NC} $1"
}

# Check if running on macOS or Linux
if [[ "$OSTYPE" == "darwin"* ]]; then
    OS="mac"
    PACKAGE_MANAGER="brew"
else
    OS="linux"
    if command -v apt-get &> /dev/null; then
        PACKAGE_MANAGER="apt"
    elif command -v yum &> /dev/null; then
        PACKAGE_MANAGER="yum"
    else
        print_error "Unsupported Linux distribution"
        exit 1
    fi
fi

print_status "Detected OS: $OS"

# Step 1: Check and install PHP
echo ""
echo "Step 1: Checking PHP installation..."
if ! command -v php &> /dev/null; then
    print_warning "PHP not found. Installing..."
    if [ "$OS" = "mac" ]; then
        brew install php
    else
        if [ "$PACKAGE_MANAGER" = "apt" ]; then
            sudo apt-get update
            sudo apt-get install -y php php-cli php-fpm php-mysql php-mbstring php-xml php-curl php-zip
        else
            sudo yum install -y php php-cli php-fpm php-mysql php-mbstring php-xml php-curl php-zip
        fi
    fi
else
    print_status "PHP $(php -v | head -n 1 | awk '{print $2}')"
fi

# Step 2: Check and install Composer
echo ""
echo "Step 2: Checking Composer installation..."
if ! command -v composer &> /dev/null; then
    print_warning "Composer not found. Installing..."
    if [ "$OS" = "mac" ]; then
        brew install composer
    else
        curl -sS https://getcomposer.org/installer | php
        sudo mv composer.phar /usr/local/bin/composer
        sudo chmod +x /usr/local/bin/composer
    fi
else
    print_status "Composer $(composer --version | awk '{print $3}')"
fi

# Step 3: Check and install Node.js
echo ""
echo "Step 3: Checking Node.js installation..."
if ! command -v node &> /dev/null; then
    print_warning "Node.js not found. Installing..."
    if [ "$OS" = "mac" ]; then
        brew install node
    else
        if [ "$PACKAGE_MANAGER" = "apt" ]; then
            curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
            sudo apt-get install -y nodejs
        else
            curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
            sudo yum install -y nodejs
        fi
    fi
else
    print_status "Node.js $(node -v)"
fi

# Step 4: Check and install MySQL
echo ""
echo "Step 4: Checking MySQL installation..."
if ! command -v mysql &> /dev/null; then
    print_warning "MySQL not found. Installing..."
    if [ "$OS" = "mac" ]; then
        brew install mysql
        brew services start mysql
    else
        if [ "$PACKAGE_MANAGER" = "apt" ]; then
            sudo apt-get install -y mysql-server
            sudo systemctl start mysql
        else
            sudo yum install -y mysql-server
            sudo systemctl start mysqld
        fi
    fi
else
    print_status "MySQL installed"
fi

# Step 5: Install Laravel dependencies
echo ""
echo "Step 5: Installing Laravel dependencies..."
print_warning "This may take a few minutes..."
composer install --no-interaction
print_status "Laravel dependencies installed"

# Step 6: Install Node dependencies
echo ""
echo "Step 6: Installing Node.js dependencies..."
print_warning "This may take a few minutes..."
cd frontend
npm install
cd ..
print_status "Node.js dependencies installed"

# Step 7: Setup environment file
echo ""
echo "Step 7: Setting up environment configuration..."
if [ ! -f .env ]; then
    cp .env.example .env
    print_status "Created .env file from .env.example"
else
    print_status ".env file already exists"
fi

# Step 8: Generate application key
echo ""
echo "Step 8: Generating application key..."
php artisan key:generate
print_status "Application key generated"

# Step 9: Create database
echo ""
echo "Step 9: Setting up database..."
print_warning "Please enter your MySQL root password when prompted:"
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS immosaas_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
print_status "Database created"

# Step 10: Run migrations
echo ""
echo "Step 10: Running database migrations..."
php artisan migrate --force
print_status "Migrations completed"

# Step 11: Build frontend
echo ""
echo "Step 11: Building frontend..."
cd frontend
npm run build
cd ..
print_status "Frontend built"

# Step 12: Setup complete
echo ""
echo "=========================================="
echo -e "${GREEN}Installation Complete!${NC}"
echo "=========================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Update your .env file with database credentials:"
echo "   - DB_HOST=localhost"
echo "   - DB_DATABASE=immosaas_db"
echo "   - DB_USERNAME=root"
echo "   - DB_PASSWORD=your_password"
echo ""
echo "2. Start the development servers:"
echo ""
echo "   Terminal 1 (Backend):"
echo "   $ php artisan serve"
echo ""
echo "   Terminal 2 (Frontend):"
echo "   $ cd frontend && npm run dev"
echo ""
echo "3. Access the application:"
echo "   - Frontend: http://localhost:5173"
echo "   - Backend: http://localhost:8000"
echo "   - GraphQL: http://localhost:8000/graphql"
echo ""
echo "4. Default credentials:"
echo "   - Email: admin@immosaas.com"
echo "   - Password: password"
echo ""
echo "=========================================="
echo ""
print_status "Installation script completed successfully!"
