# MediSphere – Smart Healthcare Appointment System

MediSphere is a full-stack healthcare appointment booking platform developed using the MERN stack. The application helps patients easily book appointments with doctors, while doctors and admins can efficiently manage schedules, appointments, and user information through dedicated dashboards.

The system provides separate login access for Patients, Doctors, and Admins with role-based functionalities and a responsive modern user interface.

---

# 🚀 Features

## 👤 Patient Features
- User registration and login authentication
- Browse doctors by specialization
- Book doctor appointments
- View and manage appointments
- Update profile information
- Responsive and user-friendly interface

## 🩺 Doctor Features
- Doctor login dashboard
- Manage appointment schedules
- View patient appointment details
- Update doctor profile and availability
- Track appointment status

## 🛠️ Admin Features
- Admin authentication
- Add and manage doctors
- View all appointments
- Monitor doctors and patients
- Dashboard analytics and management system

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Tailwind CSS
- JavaScript

## Backend
- Node.js
- Express.js

## Database
- MongoDB

## Authentication
- JSON Web Token (JWT)

## Additional Tools
- Axios
- React Router DOM
- React Toastify

---

# 📁 Project Structure

```plaintext
MediSphere/
│
├── frontend/        # Patient Frontend
├── admin/           # Admin & Doctor Dashboard
├── backend/         # Backend API Server
└── README.md
```

---

# 📸 Main Modules

## 🏠 Home Page
- Responsive landing page
- Doctor categories and specialties
- Featured/top doctors section
- Testimonials section
- Appointment booking banner

## 📅 Appointment System
- Select doctor
- Choose appointment slot
- Appointment confirmation
- Appointment management

## 👨‍⚕️ Doctor Dashboard
- View appointments
- Manage patient bookings
- Update doctor profile
- Appointment status handling

## 🛡️ Admin Dashboard
- Add doctors
- Manage appointments
- View all users
- Dashboard statistics

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/Aruna-l/MediSphere.git
```

## 2️⃣ Open Project Folder

```bash
cd MediSphere
```

## 3️⃣ Install Dependencies

### Frontend

```bash
cd frontend
npm install
```

### Admin Panel

```bash
cd ../admin
npm install
```

### Backend

```bash
cd ../backend
npm install
```

---

# ▶️ Run the Project

## Frontend

```bash
npm run dev
```

## Admin

```bash
npm run dev
```

## Backend

```bash
npm run server
```

---

# 🌐 Environment Variables

Create a `.env` file inside the backend folder and add:

```env
MONGODB_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

## 🤝 Contributing

We welcome contributions! Please feel free to submit issues, fork the repository, and open pull requests.


## 🌟 Acknowledgements

- Thanks to the developers and contributors of MongoDB, Express.js, React.js, Node.js, Stripe, and Razorpay for their fantastic tools and libraries.

---
