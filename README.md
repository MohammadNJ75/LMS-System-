# LMS System - Learning Management System

A modern Learning Management System built with Node.js, Express.js, EJS, and MongoDB. This application provides a complete platform for managing courses, students, instructors, and learning materials.

## 🚀 Features

- **User Management**: User registration, login, and authentication
- **Course Management**: Create, update, and manage courses
- **Student Enrollment**: Students can browse and enroll in courses
- **Course Content**: Upload and organize course materials and lessons
- **Assignment Management**: Create and submit assignments
- **Grading System**: Instructors can grade assignments and provide feedback
- **Dashboard**: Personalized dashboard for students and instructors
- **Progress Tracking**: Monitor student progress and course completion
- **Responsive Design**: Mobile-friendly interface

## 🛠️ Tech Stack

- **Backend**: Node.js with Express.js
- **Frontend Template Engine**: EJS (Embedded JavaScript Templating)
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: CSS3 / Bootstrap (optional)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (v4.0 or higher)
- Git

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/username/lms-system.git
   cd lms-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment variables file**
   ```bash
   cp .env.example .env
   ```

4. **Configure your .env file**
   ```
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/lms
   JWT_SECRET=your_secret_key_here
   NODE_ENV=development
   ```

5. **Start MongoDB service**
   ```bash
   # On Windows
   mongod

   # On macOS (if installed with Homebrew)
   brew services start mongodb-community
   ```

6. **Run the application**
   ```bash
   npm start
   ```

   For development with auto-reload:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
lms-system/
├── config/
│   └── database.js
├── controllers/
│   ├── courseController.js
│   ├── userController.js
│   ├── assignmentController.js
│   └── ...
├── models/
│   ├── User.js
│   ├── Course.js
│   ├── Assignment.js
│   └── ...
├── routes/
│   ├── courseRoutes.js
│   ├── userRoutes.js
│   ├── assignmentRoutes.js
│   └── ...
├── views/
│   ├── index.ejs
│   ├── dashboard.ejs
│   ├── courses/
│   ├── admin/
│   └── ...
├── public/
│   ├── css/
│   ├── js/
│   └── images/
├── middleware/
│   ├── auth.js
│   └── ...
├── .env.example
├── app.js
├── server.js
└── package.json
```

## 🔐 Authentication

The system uses JWT for authentication. Users can:
- Register a new account
- Login with email and password
- Logout and invalidate tokens
- Reset password via email

## 👥 User Roles

- **Admin**: Full system access, manage users and courses
- **Instructor**: Create and manage courses, grade assignments
- **Student**: Enroll in courses, submit assignments, track progress

## 📚 API Endpoints (Examples)

### User Routes
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Course Routes
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create new course (Instructor)
- `GET /api/courses/:id` - Get course details
- `PUT /api/courses/:id` - Update course (Instructor)
- `DELETE /api/courses/:id` - Delete course (Instructor)

### Assignment Routes
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments` - Create assignment (Instructor)
- `POST /api/assignments/:id/submit` - Submit assignment (Student)

## 🚀 Deployment

### Deploy to Heroku

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create a new Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set JWT_SECRET=your_secret_key
heroku config:set MONGODB_URI=your_mongodb_connection_string

# Deploy
git push heroku main
```

### Deploy to Other Platforms

Refer to the specific platform's documentation for deployment steps.

## 🧪 Testing

Run tests with:
```bash
npm test
```

## 📝 Environment Variables

Create a `.env` file in the root directory with the following variables:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/lms
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🐛 Bug Reports

If you find a bug, please create an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Your environment details

## 📞 Support

For questions or support, please create an issue or contact the maintainers.

## 🙏 Acknowledgments

- Express.js documentation
- MongoDB documentation
- EJS templating engine
- All contributors and users

---

**Last Updated**: June 2026
