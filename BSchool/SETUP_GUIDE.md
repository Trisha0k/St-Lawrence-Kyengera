# Quick Setup Guide

## Prerequisites

Before you begin, ensure you have:
- PHP 8.4 or higher
- Composer
- Node.js 18+ and npm
- MySQL 8.0+

## Step-by-Step Setup

### 1. Navigate to Project Directory
```bash
cd st-lawrence-school
```

### 2. Install Dependencies

**PHP Dependencies:**
```bash
composer install
```

**Node Dependencies:**
```bash
npm install
```

### 3. Environment Setup

Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` and configure your database:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=myschool
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 4. Generate Application Key
```bash
php artisan key:generate
```

### 5. Create Database

Create a MySQL database named `myschool` (or whatever you specified in .env):
```sql
CREATE DATABASE myschool CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 6. Run Migrations
```bash
php artisan migrate
```

You should see output like:
```
Migration table created successfully.
Migrating: 2026_05_05_121634_create_admissions_table
Migrated:  2026_05_05_121634_create_admissions_table
...
```

### 7. Create Storage Link
```bash
php artisan storage:link
```

### 8. Create Admin User

Open Laravel Tinker:
```bash
php artisan tinker
```

Create admin user:
```php
App\Models\Admin::create([
    'username' => 'admin',
    'password' => 'admin123'
]);
```

Type `exit` to leave Tinker.

### 9. Start Development Servers

**Terminal 1 - Laravel Backend:**
```bash
php artisan serve
```

**Terminal 2 - Vite Frontend:**
```bash
npm run dev
```

### 10. Access the Application

Open your browser and visit:
- **Public Website**: http://localhost:8000
- **Admin Panel**: http://localhost:8000/admin/login

**Admin Credentials:**
- Username: `admin`
- Password: `admin123`

## Verification Checklist

After setup, verify everything works:

- [ ] Homepage loads at http://localhost:8000
- [ ] Can navigate to About, Admissions, Gallery, Contact pages
- [ ] Can access admin login at http://localhost:8000/admin/login
- [ ] Can login with admin credentials
- [ ] Admin dashboard displays
- [ ] Can access all admin pages (Students, Staff, Events, Gallery)

## Common Issues & Solutions

### Issue: "SQLSTATE[HY000] [1045] Access denied"
**Solution:** Check your database credentials in `.env` file

### Issue: "Class 'App\Models\Admin' not found"
**Solution:** Run `composer dump-autoload`

### Issue: "npm run dev" fails
**Solution:** Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Issue: Images not displaying
**Solution:** Make sure you ran `php artisan storage:link`

### Issue: 404 on API calls
**Solution:** Make sure Laravel server is running on port 8000

### Issue: CORS errors
**Solution:** Check that `withCredentials: true` is set in axios config

## Next Steps

1. **Test all features** - Go through each page and test functionality
2. **Add content** - Upload images to gallery, create events, etc.
3. **Customize** - Update school information in About page
4. **Change admin password** - Use a secure password for production

## Development Tips

### Clear Cache
If you make changes to config files:
```bash
php artisan config:clear
php artisan cache:clear
```

### View Logs
Check Laravel logs for errors:
```bash
tail -f storage/logs/laravel.log
```

### Database Reset
To reset database and start fresh:
```bash
php artisan migrate:fresh
```
Then recreate admin user.

## Building for Production

When ready to deploy:
```bash
npm run build
```

See `DEPLOYMENT.md` for full production deployment guide.

## Need Help?

- Check `README.md` for detailed documentation
- Check `DEPLOYMENT.md` for deployment instructions
- Review `MIGRATION_COMPLETE.md` for feature overview

---

**Setup Time:** ~10 minutes
**Difficulty:** Easy

Happy coding! 🚀
