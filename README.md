# Blogify – Full Stack Blog Application ✍️

Blogify is a modern full-stack blog application where users can write, publish, and read blogs.  
It is built using the MERN-style stack with a clean dark-themed UI and secure authentication.

---

## 🚀 Live Demo

Frontend (Vercel):  
https://blogify-fullstack-gamma.vercel.app

Backend API (Render):  
https://blogify-fullstack-th80.onrender.com
- Note: Backend is hosted on Render free tier, so first request may take a few seconds due to cold start.
---

##  Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB
- Authentication: JWT
- Deployment: Vercel (Frontend), Render (Backend)


---
## How to Run Locally

### 1️⃣ Clone the Repository
- git clone https://github.com/msirisha129/blogify-fullstack.git
- cd blogify-fullstack
### 2️⃣ Backend Setup
- cd backend
- npm install
- Create a .env file inside backend folder:
- PORT=5000
- MONGO_URI=your_mongodb_connection_string
- JWT_SECRET=your_secret_key
- Run Backend: npm start
- Backend will run on: http://localhost:5000

---


### 3️⃣ Frontend Setup
- cd frontend
- Update API URLs in frontend files: http://localhost:5000
- Open index.html in browser
---
## Authentication Flow
- Users must login to publish blogs
- Visitors can read blogs without login
- JWT is used for secure authentication
---
##  Features

- User authentication (Login & Logout)
- Create, read, update, and delete blogs
- Protected routes using JWT
- Responsive dark mode UI
- RESTful API architecture
- Separate frontend & backend deployments

---

## 📂 Project Structure
blogify-fullstack/
│
├── backend/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── server.js
│
├── frontend/
│ ├── css/
│ ├── js/
│ ├── index.html
│ ├── create.html
│ ├── view.html
│ ├── login.html
│
└── README.md

---

##  Learning Outcomes

- Built a real-world full-stack application
- Understood frontend-backend integration
- Implemented JWT authentication
- Learned deployment using Render & Vercel
- Improved debugging and problem-solving skills

---
## Future Enhancements
- Comments on blogs
- Like system
- Admin dashboard
---

## 👩‍💻 Author

**M Shirisha**  
IT Student | Aspiring Full-Stack Developer  
📧 msirisha454@gmail.com

---

⭐ If you like this project, give it a star!
