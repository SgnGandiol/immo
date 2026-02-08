# ImmoSaaS - Installation Guide

## 🚀 Quick Start

### For Linux/Mac Users

```bash
# Make the script executable
chmod +x install.sh

# Run the installation script
./install.sh
```

### For Windows Users

```bash
# Right-click on install.bat and select "Run as administrator"
# Or run from command prompt (as Administrator):
install.bat
```

---

## 📋 Prerequisites

Before running the installation script, ensure you have:

### Required Software
- **PHP 8.2+** - [Download](https://www.php.net/downloads)
- **Composer** - [Download](https://getcomposer.org/download/)
- **Node.js 18+** - [Download](https://nodejs.org/)
- **MySQL 8.0+** - [Download](https://dev.mysql.com/downloads/mysql/)

### PHP Extensions Required
- php-cli
- php-fpm
- php-mysql
- php-mbstring
- php-xml
- php-curl
- php-zip

---

## 🔧 Manual Installation (If Script Fails)

### Step 1: Install Backend Dependencies

```bash
# Navigate to project directory
cd immo-laravel-graphql

# Install Composer dependencies
composer install

# Generate application key
php artisan key:generate

# Copy environment file
cp .env.example .env
```

### Step 2: Setup Database

```bash
# Create database
mysql -u root -p
> CREATE DATABASE immosaas_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
> EXIT;

# Update .env file with database credentials
# Edit .env and set:
# DB_HOST=localhost
# DB_DATABASE=immosaas_db
# DB_USERNAME=root
# DB_PASSWORD=your_password

# Run migrations
php artisan migrate
```

### Step 3: Install Frontend Dependencies

```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install

# Build frontend
npm run build

# Return to root
cd ..
```

### Step 4: Generate GraphQL Schema

```bash
# Generate GraphQL schema
php artisan lighthouse:schema
```

---

## 🎯 Environment Configuration

### .env File Setup

```env
# Application
APP_NAME=ImmoSaaS
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

# Database
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=immosaas_db
DB_USERNAME=root
DB_PASSWORD=

# JWT
JWT_SECRET=your-secret-key-here
JWT_ALGORITHM=HS256

# Mail (Optional)
MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_username
MAIL_PASSWORD=your_password
MAIL_FROM_ADDRESS=noreply@immosaas.com

# Frontend
FRONTEND_URL=http://localhost:5173
```

---

## 🚀 Running the Application

### Start Backend Server

```bash
# Terminal 1: Backend (Laravel)
php artisan serve

# Server will run on http://localhost:8000
```

### Start Frontend Server

```bash
# Terminal 2: Frontend (React)
cd frontend
npm run dev

# Server will run on http://localhost:5173
```

### Access the Application

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:8000
- **GraphQL Playground**: http://localhost:8000/graphql

---

## 🔑 Default Credentials

After installation, you can log in with:

```
Email: admin@immosaas.com
Password: password
```

**⚠️ Important**: Change these credentials immediately in production!

---

## 📁 Project Structure

```
immo-laravel-graphql/
├── app/
│   ├── Models/              # Eloquent models
│   ├── GraphQL/             # GraphQL resolvers
│   └── Http/                # Controllers & Middleware
├── database/
│   ├── migrations/          # Database migrations
│   └── seeders/             # Database seeders
├── graphql/
│   └── schema.graphql       # GraphQL schema
├── frontend/
│   ├── src/
│   │   ├── pages/          # React pages
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom hooks
│   │   └── graphql/        # GraphQL queries
│   └── public/             # Static assets
├── config/
│   └── lighthouse.php      # Lighthouse config
├── routes/
│   └── api.php             # API routes
├── install.sh              # Linux/Mac installer
├── install.bat             # Windows installer
└── docker-compose.yml      # Docker configuration
```

---

## 🐳 Using Docker (Alternative)

If you prefer Docker, you can skip the manual installation:

```bash
# Start all services
docker-compose up -d

# Run migrations
docker-compose exec app php artisan migrate

# Access the application
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
```

---

## ✅ Verification

After installation, verify everything is working:

### Backend Health Check

```bash
# Check Laravel installation
php artisan tinker
> exit

# Check database connection
php artisan db:show

# Check GraphQL schema
php artisan lighthouse:schema
```

### Frontend Health Check

```bash
# Check Node installation
node -v
npm -v

# Check dependencies
cd frontend
npm list

# Build test
npm run build
```

---

## 🐛 Troubleshooting

### PHP Not Found

**Problem**: `php: command not found`

**Solution**:
- Install PHP from https://www.php.net/downloads
- Add PHP to system PATH
- Restart terminal/command prompt

### Composer Not Found

**Problem**: `composer: command not found`

**Solution**:
- Install Composer from https://getcomposer.org/download/
- Add Composer to system PATH
- Restart terminal/command prompt

### Node Not Found

**Problem**: `node: command not found`

**Solution**:
- Install Node.js from https://nodejs.org/
- Add Node.js to system PATH
- Restart terminal/command prompt

### MySQL Connection Error

**Problem**: `SQLSTATE[HY000] [2002] Connection refused`

**Solution**:
- Ensure MySQL is running
- Check DB_HOST in .env (usually `localhost` or `127.0.0.1`)
- Verify DB_USERNAME and DB_PASSWORD
- Check MySQL port (usually 3306)

### Port Already in Use

**Problem**: `Address already in use`

**Solution**:
```bash
# For Laravel (port 8000)
php artisan serve --port=8001

# For React (port 5173)
cd frontend
npm run dev -- --port 5174
```

### Permission Denied (Linux/Mac)

**Problem**: `Permission denied: ./install.sh`

**Solution**:
```bash
chmod +x install.sh
./install.sh
```

### Composer Memory Limit

**Problem**: `Allowed memory size exceeded`

**Solution**:
```bash
php -d memory_limit=-1 composer install
```

---

## 📚 Additional Resources

- [Laravel Documentation](https://laravel.com/docs)
- [Lighthouse GraphQL](https://lighthouse-php.com/)
- [React Documentation](https://react.dev)
- [Apollo Client](https://www.apollographql.com/docs/react/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

---

## 🆘 Getting Help

If you encounter issues:

1. Check the troubleshooting section above
2. Review error messages in terminal/console
3. Check `.env` configuration
4. Verify all prerequisites are installed
5. Check database connection
6. Review Laravel logs: `storage/logs/laravel.log`
7. Check browser console for frontend errors

---

## 🎉 Next Steps

After successful installation:

1. **Customize Configuration**
   - Update agency information
   - Configure email settings
   - Set up payment processing

2. **Add Sample Data**
   - Create test agencies
   - Add sample properties
   - Generate test leads

3. **Deploy to Production**
   - Set up server
   - Configure domain
   - Enable HTTPS
   - Set up backups

4. **Customize Branding**
   - Update logo and colors
   - Customize email templates
   - Configure notifications

---

## 📝 License

ImmoSaaS is licensed under the MIT License.

---

**Happy coding! 🚀**
