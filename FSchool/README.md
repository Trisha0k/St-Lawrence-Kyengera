# St. Lawrence Kyengera - Frontend (FSchool)

React + Vite frontend application for St. Lawrence Kyengera School Management System.

## Prerequisites

- Node.js 18+ and npm
- Backend API running on http://localhost:8000

## Setup

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npm run dev
```

The app will run on http://localhost:3000

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Project Structure

```
src/
├── api/
│   └── axios.js          # API configuration
├── components/
│   ├── Navbar.jsx        # Navigation component
│   └── Footer.jsx        # Footer component
├── pages/
│   ├── Home.jsx          # Homepage
│   ├── About.jsx         # About page
│   ├── Admissions.jsx    # Admissions form
│   ├── Gallery.jsx       # Photo gallery
│   ├── Contact.jsx       # Contact form
│   └── admin/
│       ├── Login.jsx     # Admin login
│       ├── Dashboard.jsx # Admin dashboard
│       ├── Students.jsx  # Student management
│       ├── Staff.jsx     # Staff management
│       ├── Events.jsx    # Events management
│       └── GalleryManagement.jsx
├── app.jsx               # Main app with routes
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## API Configuration

The frontend connects to the backend API at `http://localhost:8000/api`

To change this, edit `src/api/axios.js`:
```javascript
baseURL: 'http://your-backend-url/api'
```

## Available Routes

### Public Routes
- `/` - Homepage
- `/about` - About page
- `/admissions` - Admissions form
- `/gallery` - Photo gallery
- `/contact` - Contact form

### Admin Routes
- `/admin/login` - Admin login
- `/admin/dashboard` - Dashboard
- `/admin/students` - Student management
- `/admin/staff` - Staff management
- `/admin/events` - Events management
- `/admin/gallery` - Gallery management

## Technologies

- React 18
- React Router DOM 6
- Tailwind CSS 3
- Axios
- Vite 5
