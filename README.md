# Employee Management System

A modern, professional Employee Management System built with React that allows administrators to manage tasks and employees to track their work progress.

## 🌟 Features

### 🔐 Authentication System
- Secure login with role-based access (Admin/Employee)
- Professional login page with beautiful animations
- Session management with logout functionality

### 👥 Employee Dashboard
- **Task Management**: View assigned tasks with completion tracking
- **Progress Tracking**: Visual progress bars showing overall completion
- **Statistics**: Real-time stats for total, completed, and pending tasks
- **Task Filtering**: Filter tasks by status (All, Pending, Completed)
- **Interactive Checkboxes**: Mark tasks as complete with visual feedback
- **Motivational Section**: Daily motivational quotes for employee engagement

### ⚙️ Admin Dashboard
- **Task Creation**: Create and assign tasks to specific employees
- **Team Overview**: Monitor all employees' task progress
- **Employee Statistics**: Track individual employee performance
- **Task Management**: Set priorities, due dates, and categories
- **Recent Tasks**: View and manage recently created tasks
- **Real-time Updates**: Live progress tracking across the team

## 🎨 Design Features

- **Professional UI**: Clean, modern interface with subtle gradients
- **Responsive Design**: Fully responsive for desktop, tablet, and mobile
- **Smooth Animations**: Elegant transitions and micro-interactions
- **Glassmorphic Elements**: Modern design with backdrop blur effects
- **Color-coded Status**: Visual indicators for task priorities and statuses
- **Accessible**: Semantic HTML and ARIA-friendly components

## 🛠️ Technology Stack

- **Frontend**: React 18 with functional components and hooks
- **Styling**: CSS3 with modern features (Grid, Flexbox, Animations)
- **State Management**: React Context API for authentication
- **Icons**: Unicode emojis for lightweight iconography
- **Build Tool**: Vite for fast development and building

## 📱 Screenshots

### Login Page
![Login Page](screenshots/login-page.png)

### Employee Dashboard
![Employee Dashboard 1](screenshots/employee-dashboard-1.png)
![Employee Dashboard 2](screenshots/employee-dashboard-2.png)

### Admin Dashboard  
![Admin Dashboard 1](screenshots/admin-dashboard-1.png)
![Admin Dashboard 2](screenshots/admin-dashboard-2.png)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/employee-management-system.git
cd employee-management-system
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Demo Accounts

**Admin Account:**
- Email: admin123@gmail.com
- Password: admin123

**Employee Account:**
- Email: emp1@gmail.com  
- Password: emp123

## 📁 Project Structure

```
employee-management-system/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   └── Login.css
│   ├── context/
│   │   ├── AuthProvider.jsx
│   │   └── useAuth.js
│   ├── data/
│   │   └── users.js
│   ├── pages/
│   │   ├── Admin.jsx
│   │   ├── Admin.css
│   │   ├── Employee.jsx
│   │   └── Employee.css
│   ├── utils/
│   │   └── localStorage.js
│   ├── App.jsx
│   └── main.jsx
├── screenshots/
│   ├── login-page.png
│   ├── employee-dashboard.png
│   ├── admin-dashboard.png
│   └── task-management.png
├── package.json
├── README.md
└── .gitignore
```

## 🔧 Customization

### Adding New Users
Edit `src/data/users.js` to add new employees or admins:

```javascript
{
  id: "new-user",
  name: "John Doe",
  email: "john@company.com",
  password: "password123",
  role: "employee"
}
```

### Customizing Colors
Modify the CSS variables in the component files to match your brand colors.



## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)






**Built with ❤️ using React**
