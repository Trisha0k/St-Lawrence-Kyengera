# 🎓 START HERE - St. Lawrence Kyengera

## ✅ Project Structure Complete!

Your project now has **separate frontend and backend** folders:

```
St-Lawrence-Kyengera/
├── BSchool/          ← Backend (Laravel 13 API)
├── FSchool/          ← Frontend (React 18 + Vite)
├── README.md         ← Overview
├── SETUP.md          ← Detailed setup guide
└── START-HERE.md     ← This file
```

---

## 🚀 Quick Start (10 Minutes)

### Terminal 1: Backend

```bash
cd St-Lawrence-Kyengera/BSchool
composer install
cp .env.example .env
# Edit .env with database credentials
php artisan migrate
php artisan storage:link
php artisan tinker
App\Models\Admin::create(['username' => 'admin', 'password' => 'admin123']);
exit
php artisan serve
```

✅ Backend running on **http://localhost:8000**

### Terminal 2: Frontend

```bash
cd St-Lawrence-Kyengera/FSchool
npm install
npm run dev
```

✅ Frontend running on **http://localhost:3000**

---

## 🌐 Access Your Application

- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin/login
- **Login**: username: `admin`, password: `admin123`

---

## 📚 Documentation

| File | Purpose |
|------|---------|
| **SETUP.md** | Complete step-by-step setup guide |
| **README.md** | Project overview and quick reference |
| **BSchool/README.md** | Backend API documentation |
| **FSchool/README.md** | Frontend documentation |

---

## ✨ What You Have

### Frontend (FSchool)
- ✅ React 18 + Vite 5
- ✅ Tailwind CSS 3
- ✅ React Router DOM
- ✅ Axios for API calls
- ✅ Fully responsive design

### Backend (BSchool)
- ✅ Laravel 13 REST API
- ✅ PHP 8.4
- ✅ MySQL database
- ✅ Laravel Sanctum auth
- ✅ File upload handling

### Features
- ✅ Public website (Home, About, Admissions, Gallery, Contact)
- ✅ Admin panel (Dashboard, Students, Staff, Events, Gallery)
- ✅ Complete CRUD operations
- ✅ Authentication & authorization
- ✅ File uploads

---

## 🎯 Next Steps

1. **Today**: Follow Quick Start above
2. **This Week**: Read SETUP.md for detailed instructions
3. **Before Launch**: Test all features, add real data

---

## 🆘 Common Issues

### "Database connection failed"
→ Edit `BSchool/.env` with correct database credentials

### "npm install fails"
→ Delete `FSchool/node_modules` and run `npm install` again

### "API calls fail"
→ Ensure backend is running on http://localhost:8000

### "CORS errors"
→ Check `BSchool/config/cors.php` includes http://localhost:3000

---

## 💡 Key Differences from Before

### Before (Integrated)
```
st-lawrence-school/
├── app/              (Laravel)
├── resources/js/     (React inside Laravel)
└── ...
```

### Now (Separated)
```
St-Lawrence-Kyengera/
├── BSchool/          (Pure Laravel API)
└── FSchool/          (Pure React App)
```

**Benefits:**
- ✅ Cleaner separation of concerns
- ✅ Independent deployment
- ✅ Easier to scale
- ✅ Better development workflow
- ✅ Can use different hosting for each

---

## 🔧 Development Workflow

### Every Day

**Terminal 1:**
```bash
cd St-Lawrence-Kyengera/BSchool
php artisan serve
```

**Terminal 2:**
```bash
cd St-Lawrence-Kyengera/FSchool
npm run dev
```

### When Done
Press `Ctrl + C` in both terminals

---

## 📦 Folder Contents

### BSchool (Backend)
- `app/` - Laravel application code
- `database/migrations/` - Database schema
- `routes/api.php` - API endpoints
- `config/` - Configuration files
- `.env` - Environment variables

### FSchool (Frontend)
- `src/` - React source code
- `src/pages/` - Page components
- `src/components/` - Reusable components
- `src/api/` - API configuration
- `vite.config.js` - Vite configuration

---

## ✅ Verification Checklist

After setup, verify:

- [ ] Backend runs on http://localhost:8000
- [ ] Frontend runs on http://localhost:3000
- [ ] Can access homepage
- [ ] Can login to admin panel
- [ ] Can add a student
- [ ] Can upload an image
- [ ] No console errors

---

## 🎉 You're Ready!

Your school management system is now set up with:
- ✅ Separate frontend and backend
- ✅ Modern tech stack
- ✅ Clean folder structure
- ✅ Complete documentation

**Start with SETUP.md for detailed instructions!**

---

**Questions?** Check the documentation files listed above.

**Ready to code?** Follow the Quick Start section!

Good luck! 🚀
