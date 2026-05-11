# St. Lawrence Kyengera School Management System

A modern school management system with **separate** frontend and backend.

## 📁 Project Structure

```
St-Lawrence-Kyengera/
├── BSchool/              # Backend (Laravel 13 API)
├── FSchool/              # Frontend (React 18 + Vite)
├── README.md             # This file
└── SETUP.md              # Setup instructions
```

## 🚀 Quick Start

### 1. Backend Setup (BSchool)

```bash
# Navigate to backend
cd St-Lawrence-Kyengera/BSchool

# Install dependencies
composer install

# Setup environment
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
php artisan migrate
php artisan storage:link

# Create admin user
php artisan tinker
App\Models\Admin::create(['username' => 'admin', 'password' => 'admin123']);
exit

# Start backend server
php artisan serve
```

Backend runs on: **http://localhost:8000**

### 2. Frontend Setup (FSchool)

Open a **new terminal**:

```bash
# Navigate to frontend
cd St-Lawrence-Kyengera/FSchool

# Install dependencies
npm install

# Start frontend server
npm run dev
```

Frontend runs on: **http://localhost:5173**

## 🌐 Access the Application

- **Public Website**: http://localhost:5173
- **Admin Panel**: http://localhost:5173/admin/login
- **Admin Credentials**: username: `admin`, password: `admin123`
- **Backend API**: http://localhost:8000/api

## 📚 Documentation

- **[BSchool/README.md](BSchool/README.md)** - Backend documentation
- **[FSchool/README.md](FSchool/README.md)** - Frontend documentation
- **[SETUP.md](SETUP.md)** - Detailed setup guide

## ✨ Features

### Public Website
- Homepage with events and gallery
- About page
- Online admission application
- Photo gallery
- Contact form

### Admin Panel
- Dashboard with statistics
- Student management (CRUD)
- Staff management (CRUD)
- Events management (CRUD)
- Gallery management (upload/delete)
- View admissions
- View messages

## 🛠️ Tech Stack

### Backend (BSchool)
- Laravel 13
- PHP 8.4
- MySQL 8.0+
- Laravel Sanctum (Authentication)
- RESTful API

### Frontend (FSchool)
- React 18
- Vite 5
- React Router DOM 6
- Tailwind CSS 3
- Axios

## 🔧 Development

### Backend (Terminal 1)
```bash
cd St-Lawrence-Kyengera/BSchool
php artisan serve
```

### Frontend (Terminal 2)
```bash
cd St-Lawrence-Kyengera/FSchool
npm run dev
```

## 📦 Building for Production

### Backend
```bash
cd St-Lawrence-Kyengera/BSchool
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Frontend
```bash
cd St-Lawrence-Kyengera/FSchool
npm run build
```

## 🔐 Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

⚠️ **Change this before production!**

## 📝 API Endpoints

All API endpoints are prefixed with `/api`

### Public
- `POST /api/admissions` - Submit admission
- `POST /api/contact` - Submit message
- `GET /api/gallery` - Get images
- `GET /api/events` - Get events

### Admin (Requires Authentication)
- `POST /api/admin/login` - Login
- `GET /api/admin/stats` - Statistics
- `GET /api/admin/students` - List students
- `POST /api/admin/students` - Add student
- And more... (see BSchool/README.md)

## 🆘 Common Issues

### Backend Issues

**Database connection failed**
- Check `.env` credentials in BSchool folder

**Class not found**
```bash
cd St-Lawrence-Kyengera/BSchool
composer dump-autoload
```

### Frontend Issues

**npm install fails**
```bash
cd St-Lawrence-Kyengera/FSchool
rm -rf node_modules package-lock.json
npm install
```

**API calls fail**
- Ensure backend is running on http://localhost:8000
- Check `src/api/axios.js` for correct API URL

### CORS Issues

If you get CORS errors:
1. Check backend is running
2. Verify `BSchool/config/cors.php` includes `http://localhost:3000`
3. Clear browser cache

## 📊 Database Tables

- `admissions` - Student applications
- `messages` - Contact messages
- `events` - School events
- `gallery` - Photo gallery
- `staff` - Staff members
- `students` - Enrolled students
- `admins` - Admin users
- `personal_access_tokens` - API tokens

## 🎯 Next Steps

1. ✅ Complete setup (both backend and frontend)
2. ✅ Login to admin panel
3. ✅ Add test data (students, staff, events)
4. ✅ Test all features
5. ✅ Customize content
6. ✅ Deploy to production

## 📞 Support

For issues:
1. Check respective README files (BSchool/README.md or FSchool/README.md)
2. Review error logs
3. Check browser console (frontend) or Laravel logs (backend)

---

**Version:** 1.0
**Last Updated:** May 8, 2026
