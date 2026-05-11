# Complete Setup Guide

Step-by-step guide to set up St. Lawrence Kyengera School Management System with separate frontend and backend.

## Prerequisites

Before starting, ensure you have:
- ✅ PHP 8.4 or higher
- ✅ Composer
- ✅ Node.js 18+ and npm
- ✅ MySQL 8.0+
- ✅ Git (optional)

## Project Structure

```
St-Lawrence-Kyengera/
├── BSchool/          # Backend (Laravel API)
└── FSchool/          # Frontend (React + Vite)
```

---

## Part 1: Backend Setup (BSchool)

### Step 1: Navigate to Backend

```bash
cd St-Lawrence-Kyengera/BSchool
```

### Step 2: Install PHP Dependencies

```bash
composer install
```

This will install all Laravel dependencies.

### Step 3: Environment Configuration

```bash
cp .env.example .env
```

Open `.env` file and configure your database:

```env
APP_NAME="St. Lawrence Kyengera"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=myschool
DB_USERNAME=root
DB_PASSWORD=your_password_here
```

### Step 4: Create Database

Create a MySQL database:

```sql
CREATE DATABASE myschool CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Step 5: Generate Application Key

```bash
php artisan key:generate
```

### Step 6: Run Migrations

```bash
php artisan migrate
```

You should see:
```
Migration table created successfully.
Migrating: 2026_05_05_121634_create_admissions_table
Migrated:  2026_05_05_121634_create_admissions_table
...
```

### Step 7: Create Storage Link

```bash
php artisan storage:link
```

### Step 8: Create Admin User

```bash
php artisan tinker
```

In Tinker, run:
```php
App\Models\Admin::create(['username' => 'admin', 'password' => 'admin123']);
```

Type `exit` to leave Tinker.

### Step 9: Start Backend Server

```bash
php artisan serve
```

✅ Backend is now running on **http://localhost:8000**

Keep this terminal open!

---

## Part 2: Frontend Setup (FSchool)

### Step 1: Open New Terminal

Open a **new terminal window** (keep backend running in the first one).

### Step 2: Navigate to Frontend

```bash
cd St-Lawrence-Kyengera/FSchool
```

### Step 3: Install Node Dependencies

```bash
npm install
```

This will install React, Vite, Tailwind CSS, and other dependencies.

### Step 4: Start Frontend Server

```bash
npm run dev
```

✅ Frontend is now running on **http://localhost:3000**

---

## Part 3: Verify Setup

### Backend Verification

1. Open browser: http://localhost:8000/api/events
2. You should see: `[]` (empty array - this is correct!)

### Frontend Verification

1. Open browser: http://localhost:3000
2. You should see the homepage
3. Navigate to: http://localhost:3000/admin/login
4. Login with:
   - Username: `admin`
   - Password: `admin123`
5. You should see the admin dashboard

---

## Part 4: Testing

### Test Public Pages

- ✅ Homepage: http://localhost:3000/
- ✅ About: http://localhost:3000/about
- ✅ Admissions: http://localhost:3000/admissions
- ✅ Gallery: http://localhost:3000/gallery
- ✅ Contact: http://localhost:3000/contact

### Test Admin Panel

1. Login: http://localhost:3000/admin/login
2. Dashboard: http://localhost:3000/admin/dashboard
3. Students: http://localhost:3000/admin/students
4. Staff: http://localhost:3000/admin/staff
5. Events: http://localhost:3000/admin/events
6. Gallery: http://localhost:3000/admin/gallery

### Test Adding Data

1. Go to Students page
2. Click "Add Student"
3. Fill in the form
4. Submit
5. Student should appear in the list

---

## Troubleshooting

### Backend Issues

**Issue: Database connection failed**
```
Solution: Check .env file in BSchool folder
- Verify DB_DATABASE, DB_USERNAME, DB_PASSWORD
- Ensure MySQL is running
- Ensure database exists
```

**Issue: Class not found**
```bash
cd St-Lawrence-Kyengera/BSchool
composer dump-autoload
```

**Issue: Storage link failed**
```bash
cd St-Lawrence-Kyengera/BSchool
php artisan storage:link
```

### Frontend Issues

**Issue: npm install fails**
```bash
cd St-Lawrence-Kyengera/FSchool
rm -rf node_modules package-lock.json
npm install
```

**Issue: Port 3000 already in use**
```bash
# Kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in vite.config.js
```

**Issue: API calls return 404**
```
Solution: 
1. Ensure backend is running on http://localhost:8000
2. Check src/api/axios.js has correct baseURL
3. Clear browser cache
```

**Issue: CORS errors**
```
Solution:
1. Verify backend is running
2. Check BSchool/config/cors.php includes http://localhost:3000
3. Restart backend server
```

---

## Daily Development Workflow

### Starting Development

**Terminal 1 - Backend:**
```bash
cd St-Lawrence-Kyengera/BSchool
php artisan serve
```

**Terminal 2 - Frontend:**
```bash
cd St-Lawrence-Kyengera/FSchool
npm run dev
```

### Stopping Development

- Press `Ctrl + C` in both terminals

---

## Production Build

### Backend

```bash
cd St-Lawrence-Kyengera/BSchool
composer install --optimize-autoloader --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Frontend

```bash
cd St-Lawrence-Kyengera/FSchool
npm run build
```

Built files will be in `FSchool/dist/`

---

## Next Steps

1. ✅ Change admin password
2. ✅ Add real school data
3. ✅ Upload school photos
4. ✅ Customize content
5. ✅ Test all features
6. ✅ Deploy to production

---

## Quick Reference

### Backend Commands

```bash
# Navigate
cd St-Lawrence-Kyengera/BSchool

# Start server
php artisan serve

# Run migrations
php artisan migrate

# Clear cache
php artisan config:clear
php artisan cache:clear

# Create admin
php artisan tinker
App\Models\Admin::create(['username' => 'admin', 'password' => 'password']);
exit
```

### Frontend Commands

```bash
# Navigate
cd St-Lawrence-Kyengera/FSchool

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## URLs Reference

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **Admin Login**: http://localhost:3000/admin/login

---

**Setup Time:** ~15 minutes
**Difficulty:** Easy

Need help? Check the README files in BSchool and FSchool folders!
