# ImmoSaaS - Quick Start Guide

## ⚡ 5-Minute Setup

### Linux/Mac

```bash
# 1. Make script executable
chmod +x install.sh

# 2. Run installation
./install.sh

# 3. Start backend (Terminal 1)
php artisan serve

# 4. Start frontend (Terminal 2)
cd frontend && npm run dev

# 5. Open browser
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
```

### Windows

```bash
# 1. Right-click install.bat → Run as administrator
# Or from Command Prompt (as Administrator):
install.bat

# 2. Start backend (Terminal 1)
php artisan serve

# 3. Start frontend (Terminal 2)
cd frontend
npm run dev

# 4. Open browser
# Frontend: http://localhost:5173
# Backend: http://localhost:8000
```

---

## 🔑 Login Credentials

```
Email: admin@immosaas.com
Password: password
```

---

## 📱 Main Features

### CRM Dashboard
- **URL**: http://localhost:5173/crm
- Manage leads with activity history
- Track interactions (calls, emails, meetings)
- Temperature-based lead scoring

### Visits Management
- **URL**: http://localhost:5173/visits
- Schedule property visits
- Calendar-based management
- Track visit status

### Financial Dashboard
- **URL**: http://localhost:5173/financial
- Track sales and commissions
- Agent performance metrics
- Transaction history

### Properties Management
- **URL**: http://localhost:5173/properties
- Create and manage properties
- Upload photos
- Set pricing

### Leads Management
- **URL**: http://localhost:5173/leads
- Track all leads
- Assign to agents
- Monitor conversions

---

## 🔧 Common Commands

### Backend (Laravel)

```bash
# Run migrations
php artisan migrate

# Create new migration
php artisan make:migration create_table_name

# Seed database
php artisan db:seed

# Clear cache
php artisan cache:clear

# Generate GraphQL schema
php artisan lighthouse:schema

# Run tests
php artisan test
```

### Frontend (React)

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm run test

# Format code
npm run format
```

---

## 🌐 API Endpoints

### GraphQL Endpoint
```
http://localhost:8000/graphql
```

### GraphQL Playground
```
http://localhost:8000/graphiql
```

### Example Query
```graphql
query {
  leads(agencyId: 1) {
    id
    firstName
    lastName
    email
    temperature
  }
}
```

---

## 📊 Database

### Access MySQL

```bash
mysql -u root -p immosaas_db
```

### View Tables

```sql
SHOW TABLES;
DESCRIBE agencies;
DESCRIBE users;
DESCRIBE properties;
DESCRIBE leads;
DESCRIBE visits;
DESCRIBE transactions;
```

---

## 🚀 Deployment

### Using Docker

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Manual Deployment

1. Set `APP_ENV=production` in `.env`
2. Run `php artisan config:cache`
3. Run `php artisan route:cache`
4. Build frontend: `npm run build`
5. Deploy to server

---

## 🎯 Next Steps

1. **Customize Settings**
   - Update agency information
   - Configure email
   - Set up payment processing

2. **Add Users**
   - Create admin account
   - Add agents
   - Set permissions

3. **Create Properties**
   - Add real estate listings
   - Upload photos
   - Set pricing

4. **Test Features**
   - Create leads
   - Schedule visits
   - Track transactions

---

## 📞 Support

For issues:
1. Check INSTALLATION.md
2. Review error logs
3. Check browser console
4. Verify database connection

---

**Ready to go! 🎉**
