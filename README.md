# DevFolio Builder

A full-stack web application for creating and managing personal portfolio websites. Built with Next.js, Express, MongoDB, and TypeScript.

## Features

- User authentication (signup/login)
- Dashboard for managing portfolio content
- Multiple portfolio templates (Minimal, Dark, Gradient)
- CRUD operations for profile, skills, projects, education, and social links
- Public portfolio pages
- Responsive design with Tailwind CSS

## Tech Stack

### Frontend
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Axios for API calls
- Framer Motion for animations
- React Hot Toast for notifications

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS for cross-origin requests

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance like MongoDB Atlas)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio_generater
```

2. Install backend dependencies:
```bash
cd backend
npm install
```

3. Install frontend dependencies:
```bash
cd ../frontend
npm install
```

4. Set up environment variables:

Create a `.env` file in the `backend` directory with the following variables:
```
MONGO_URI=mongodb://localhost:27017/devfolio-builder
JWT_SECRET=your-secret-key-here
PORT=5000
```

### Running the Application

1. Start the backend server:
```bash
cd backend
npm run dev
```
The backend will run on http://localhost:5000

2. Start the frontend development server:
```bash
cd frontend
npm run dev
```
The frontend will run on http://localhost:3000

3. Open your browser and navigate to http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `GET /api/user/projects` - Get user projects
- `POST /api/user/projects` - Add new project
- `PUT /api/user/projects/:id` - Update project
- `DELETE /api/user/projects/:id` - Delete project
- `GET /api/user/education` - Get user education
- `POST /api/user/education` - Add education
- `PUT /api/user/education/:id` - Update education
- `DELETE /api/user/education/:id` - Delete education
- `GET /api/user/template` - Get user template preference
- `PUT /api/user/template` - Update template preference

### Portfolio
- `GET /api/portfolio/:username` - Get public portfolio

## Project Structure

```
portfolio_generater/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Portfolio.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── user.js
│   │   └── portfolio.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── app/
│   │   ├── api/
│   │   ├── dashboard/
│   │   ├── portfolio/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── templates/
│   │   └── ...
│   ├── package.json
│   └── tailwind.config.js
├── TODO.md
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
