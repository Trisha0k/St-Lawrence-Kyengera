# 🚀 Quick Start Guide

## ✅ CORS Configuration Complete!

Your frontend and backend are now properly configured to communicate:
- **Frontend (React + Vite)**: http://localhost:5173
- **Backend (Laravel API)**: http://localhost:8000

---

## 📋 Setup Steps

### 1. Configure Database

Edit `St-Lawrence-Kyengera/BSchool/.env` and set your MySQL password:

```env
DB_PASSWORD=your_mysql_password_here
```

### 2. Create Database

Open MySQL and run:
```sql
CREATE DATABASE myschool;
```

### 3. Run Migrations

```bash
cd St-Lawrence-Kyengera/BSchool
php artisan migrate
```

### 4. Create Storage Link

```bash
php artisan storage:link
```

### 5. Create Admin User

```bash
php artisan tinker
```

Then type:
```php
App\Models\Admin::create(['username' => 'admin', 'password' => 'admin123']);
```

Type `exit` to leave.

---

## 🚀 Start Development Servers

### Terminal 1 - Backend (Port 8000)

```bash
cd St-Lawrence-Kyengera/BSchool
php artisan serve
```

✅ Backend running on **http://localhost:8000**

### Terminal 2 - Frontend (Port 5173)

```bash
cd St-Lawrence-Kyengera/FSchool
npm run dev
```

✅ Frontend running on **http://localhost:5173**

---

## 🌐 Access Your Application

- **Website**: http://localhost:5173
- **Admin Panel**: http://localhost:5173/admin/login
- **API**: http://localhost:8000/api

**Login Credentials:**
- Username: `admin`
- Password: `admin123`

---

## 🔧 CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:5173`
- `http://127.0.0.1:5173`

This is set in:
- `BSchool/config/cors.php`
- `BSchool/.env` (SANCTUM_STATEFUL_DOMAINS)

The frontend proxies API requests through Vite:
- `/api/*` → `http://localhost:8000/api/*`
- `/storage/*` → `http://localhost:8000/storage/*`

This is set in:
- `FSchool/vite.config.js`

---

## ✅ Verification Checklist

After starting both servers:

- [ ] Backend responds at http://localhost:8000/api/events
- [ ] Frontend loads at http://localhost:5173
- [ ] Can login to admin panel
- [ ] No CORS errors in browser console
- [ ] Can add a student
- [ ] Can upload an image

---

## 🆘 Troubleshooting

### CORS Errors

If you see CORS errors:
1. Verify backend is running on port 8000
2. Verify frontend is running on port 5173
3. Check `BSchool/config/cors.php` includes localhost:5173
4. Restart both servers

### Database Connection Failed

```bash
# Check your .env file
cd St-Lawrence-Kyengera/BSchool
# Edit .env and verify:
# DB_DATABASE=myschool
# DB_USERNAME=root
# DB_PASSWORD=your_password
```

### Port Already in Use

**Backend (8000):**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

**Frontend (5173):**
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

---

## 📚 Next Steps

1. ✅ Test all features
2. ✅ Add real school data
3. ✅ Upload school photos
4. ✅ Customize content
5. ✅ Change admin password

---

**Need more help?** Check `SETUP.md` for detailed instructions!
