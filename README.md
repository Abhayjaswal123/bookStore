## Project Description

This project is a **full-stack MERN BookStore web application** with a React frontend and an Express + MongoDB backend.  
Users can explore books, view curated course/book sections, and access additional pages like About and Contact, with a protected courses page available only to authenticated users.

The codebase is split into two folders:
- `Frontend` – React app built with Vite, Tailwind CSS, and DaisyUI.
- `Backend` – Node.js/Express REST API connected to MongoDB.

## Tech Stack

- **Frontend**
  - React Router DOM 7 (routing)
  - Axios (HTTP requests)
  - React Hook Form (forms)
  - React Hot Toast (notifications)
  - React Slick + Slick Carousel (carousels/sliders)
  - Tailwind CSS 4 + DaisyUI (styling & UI components)

- **Backend**
  - Node.js + Express 5 (REST API)
  - MongoDB + Mongoose 9 (database & ODM)
  - bcryptjs (password hashing)
  - dotenv (environment variables)
  - cors (CORS handling)

## Features

- **Book/Course Showcase**: Home page with banners, cards, and a list of books/courses (from `list.json`).
- **Authentication**:
  - Login and logout via the `AuthProvider` context.
  - Protected routes (e.g. `/course`) that require the user to be authenticated.
- **Routing & Pages**:
  - `/` – Home page.
  - `/course` – Protected courses/books page.
  - `/about` – About page.
  - `/contact` – Contact page.
  - `/login` – Login page/modal.
- **Backend API**:
  - `/book` routes for book-related operations.
  - `/user` routes for user/auth-related operations.
- **Responsive UI**: Modern responsive design using Tailwind CSS and DaisyUI.

## Project Structure

- `Frontend/` – React + Vite client
  - `src/home`, `src/courses`, `src/contact`, `src/about us` – main pages
  - `src/components` – reusable components (Navbar, Banner, Cards, FreeBook, etc.)
  - `src/context/AuthProvider.jsx` – authentication context
  - `src/data/list.json` – sample book/course data
- `Backend/` – Express API
  - `index.js` – main server entry
  - `route/` – routes for books and users
  - `controller/` – controller logic
  - `model/` – Mongoose models

## Setup Steps

### 1. Clone the repository

```bash
git clone https://github.com/Abhayjaswal123/bookStore.git
cd "BookStore App"
```

### 2. Backend setup (`Backend` folder)

```bash
cd Backend
npm install
npm start
```

The backend will run by default on `http://localhost:3000`.

### 3. Frontend setup (`Frontend` folder)

In a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

The frontend will usually run on `http://localhost:5173` .

## Conclusion

This project demonstrates a complete MERN stack application with proper backend and frontend integration. It is fully functional and can be run locally by following the setup instructions above.