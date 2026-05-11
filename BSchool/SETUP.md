# Quick Setup Guide

## Step 1: Configure Database

Edit `.env` file and update these lines:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=st_lawrence_school
DB_USERNAME=root
DB_PASSWORD=your_password_here
```

## Step 2: Create Database

Open MySQL and run:
```sql
CREATE DATABASE st_lawrence_school;
```

## Step 3: Create Admin Account

Run:
```bash
php artisan tinker
```

Then paste this:
```php
App\Models\Admin::create(['username' => 'admin', 'password' => 'admin123']);
exit
```

## Step 4: Create Storage Link

```bash
php artisan storage:link
```

## Step 5: Start Servers

**Terminal 1:**
```bash
php artisan serve
```

**Terminal 2:**
```bash
npm run dev
```

## Step 6: Access Application

Open browser: `http://localhost:8000`

Admin login: `http://localhost:8000/admin/login`
- Username: `admin`
- Password: `admin123`

## Troubleshooting

### Port Already in Use
```bash
php artisan serve --port=8001
```

### Database Connection Error
- Check MySQL is running
- Verify credentials in `.env`
- Ensure database exists

### Vite Not Loading
```bash
npm install
npm run dev
```

### Storage Permission Error
```bash
chmod -R 775 storage bootstrap/cache
```
