# St. Lawrence Kyengera - Backend (BSchool)

Laravel 13 REST API backend for St. Lawrence Kyengera School Management System.

## Prerequisites

- PHP 8.4+
- Composer
- MySQL 8.0+

## Setup

1. **Install dependencies**
```bash
composer install
```

2. **Environment configuration**
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=myschool
DB_USERNAME=root
DB_PASSWORD=your_password
```

3. **Generate application key**
```bash
php artisan key:generate
```

4. **Run migrations**
```bash
php artisan migrate
```

5. **Create storage link**
```bash
php artisan storage:link
```

6. **Create admin user**
```bash
php artisan tinker
App\Models\Admin::create(['username' => 'admin', 'password' => 'admin123']);
exit
```

7. **Start server**
```bash
php artisan serve
```

The API will run on http://localhost:8000

## API Endpoints

### Public Endpoints
- `POST /api/admissions` - Submit admission
- `POST /api/contact` - Submit contact message
- `GET /api/gallery` - Get gallery images
- `GET /api/events` - Get events
- `GET /api/staff` - Get staff list
- `GET /api/students` - Get students list

### Admin Endpoints (Requires Authentication)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/admissions` - Get all admissions
- `GET /api/admin/messages` - Get all messages
- `POST /api/admin/logout` - Logout

#### Student Management
- `GET /api/admin/students` - List students
- `POST /api/admin/students` - Add student
- `GET /api/admin/students/{id}` - Get student
- `PUT /api/admin/students/{id}` - Update student
- `DELETE /api/admin/students/{id}` - Delete student

#### Staff Management
- `GET /api/admin/staff` - List staff
- `POST /api/admin/staff` - Add staff
- `GET /api/admin/staff/{id}` - Get staff
- `PUT /api/admin/staff/{id}` - Update staff
- `DELETE /api/admin/staff/{id}` - Delete staff

#### Events Management
- `POST /api/admin/events` - Create event
- `PUT /api/admin/events/{id}` - Update event
- `DELETE /api/admin/events/{id}` - Delete event

#### Gallery Management
- `POST /api/admin/gallery` - Upload image
- `DELETE /api/admin/gallery/{id}` - Delete image

## Database Tables

- `admissions` - Student applications
- `messages` - Contact messages
- `events` - School events
- `gallery` - Photo gallery
- `staff` - Staff members
- `students` - Enrolled students
- `admins` - Admin users
- `personal_access_tokens` - API tokens

## CORS Configuration

The backend is configured to accept requests from:
- http://localhost:3000 (Frontend dev server)
- http://127.0.0.1:3000

To add more origins, edit `config/cors.php`

## Technologies

- Laravel 13
- PHP 8.4
- MySQL
- Laravel Sanctum (Authentication)
- Laravel Storage (File Management)
