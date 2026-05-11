# Deployment Guide

## Pre-Deployment Checklist

- [ ] All migrations tested locally
- [ ] Admin user created
- [ ] Environment variables configured
- [ ] File uploads tested
- [ ] All CRUD operations tested
- [ ] API endpoints tested
- [ ] Frontend build tested

## Production Environment Setup

### 1. Server Requirements

- PHP 8.4+
- MySQL 8.0+
- Node.js 18+
- Composer
- Web server (Apache/Nginx)

### 2. Environment Configuration

Create `.env` file with production settings:

```env
APP_NAME="St. Lawrence Kyengera"
APP_ENV=production
APP_KEY=base64:YOUR_APP_KEY_HERE
APP_DEBUG=false
APP_URL=https://yourdomain.com

DB_CONNECTION=mysql
DB_HOST=your_db_host
DB_PORT=3306
DB_DATABASE=your_db_name
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password

SESSION_DRIVER=database
QUEUE_CONNECTION=database

FILESYSTEM_DISK=public
```

### 3. Deployment Steps

#### Step 1: Upload Files
```bash
# Upload all files to server
# Exclude: node_modules, vendor, .env
```

#### Step 2: Install Dependencies
```bash
composer install --optimize-autoloader --no-dev
npm install
```

#### Step 3: Build Frontend
```bash
npm run build
```

#### Step 4: Configure Laravel
```bash
php artisan key:generate
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan storage:link
```

#### Step 5: Run Migrations
```bash
php artisan migrate --force
```

#### Step 6: Create Admin User
```bash
php artisan tinker
App\Models\Admin::create(['username' => 'admin', 'password' => 'secure_password_here']);
exit
```

#### Step 7: Set Permissions
```bash
chmod -R 755 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

### 4. Web Server Configuration

#### Apache (.htaccess)
Laravel includes an `.htaccess` file in the public directory. Ensure:
- `mod_rewrite` is enabled
- `AllowOverride All` is set

#### Nginx
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /path/to/st-lawrence-school/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.4-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```

### 5. SSL Certificate

Install SSL certificate using Let's Encrypt:
```bash
sudo certbot --nginx -d yourdomain.com
```

### 6. Database Backup

Set up automated backups:
```bash
# Add to crontab
0 2 * * * mysqldump -u username -p password database_name > /backups/db_$(date +\%Y\%m\%d).sql
```

### 7. Monitoring

- Set up error logging
- Monitor disk space (for uploads)
- Monitor database size
- Set up uptime monitoring

## Post-Deployment

### Testing Checklist

- [ ] Homepage loads correctly
- [ ] All navigation links work
- [ ] Admission form submits successfully
- [ ] Contact form submits successfully
- [ ] Gallery displays images
- [ ] Admin login works
- [ ] Admin dashboard displays stats
- [ ] Student CRUD operations work
- [ ] Staff CRUD operations work
- [ ] Events CRUD operations work
- [ ] Gallery upload works
- [ ] File uploads are stored correctly
- [ ] Images display from storage

### Performance Optimization

1. **Enable OPcache**
```ini
; php.ini
opcache.enable=1
opcache.memory_consumption=128
opcache.max_accelerated_files=10000
```

2. **Database Indexing**
Ensure proper indexes on frequently queried columns

3. **CDN for Assets**
Consider using a CDN for static assets

4. **Caching**
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Security Hardening

1. **Disable Directory Listing**
2. **Hide Laravel Version**
3. **Use HTTPS Only**
4. **Set Secure Headers**
5. **Regular Updates**
```bash
composer update
npm update
```

## Troubleshooting

### Common Issues

**Issue: 500 Internal Server Error**
- Check storage permissions
- Check .env configuration
- Check error logs

**Issue: Images not displaying**
- Verify storage link exists
- Check file permissions
- Verify FILESYSTEM_DISK setting

**Issue: API returns 401**
- Check Sanctum configuration
- Verify token is being sent
- Check CORS settings

**Issue: Database connection failed**
- Verify database credentials
- Check database server is running
- Verify database exists

## Maintenance

### Regular Tasks

**Daily**
- Monitor error logs
- Check disk space

**Weekly**
- Review new admissions
- Review contact messages
- Check system performance

**Monthly**
- Update dependencies
- Review and clean old data
- Database optimization
- Security audit

### Updating the Application

```bash
# Backup database first
mysqldump -u user -p database > backup.sql

# Pull latest changes
git pull origin main

# Update dependencies
composer install --optimize-autoloader --no-dev
npm install
npm run build

# Run migrations
php artisan migrate --force

# Clear caches
php artisan config:clear
php artisan cache:clear
php artisan view:clear

# Rebuild caches
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## Support

For deployment issues, contact the development team.
