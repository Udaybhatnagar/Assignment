# 🚀 MERN Blog Platform

A production-ready, full-stack blogging platform inspired by Medium, built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). This platform enables users to create, publish, manage, and interact with blog content while providing secure authentication, role-based access control, modern UI/UX, and scalable architecture.

---

## 📖 Overview

The MERN Blog Platform is designed to provide a complete content publishing ecosystem where writers can create and manage blogs, readers can discover and engage with content, and administrators can oversee platform activities.

The project follows modern software engineering practices including:

* Domain-driven architecture
* RESTful API design
* Secure authentication and authorization
* Responsive frontend design
* Optimized database modeling
* Scalable folder structure
* Production-grade security middleware

---

# ✨ Features

## 👤 Authentication & Authorization

* User Registration
* User Login
* Secure Logout
* JWT Authentication
* Refresh Token Management
* Password Reset
* Protected Routes
* Role-Based Access Control (RBAC)
* Account Suspension Support

### User Roles

* Reader
* Writer
* Admin

---

## 📝 Blog Management

### Writers Can

* Create Blog Posts
* Edit Existing Blogs
* Delete Blogs
* Save Drafts
* Publish Blogs
* Upload Cover Images
* Add Categories
* Add Tags
* View Blog Analytics

### Readers Can

* Browse Blogs
* Search Blogs
* Filter by Category
* Filter by Tags
* Read Full Articles
* Save Bookmarks
* Like Posts
* Comment on Posts

---

## 💬 Comment System

* Add Comments
* Edit Comments
* Delete Comments
* Nested Replies
* Comment Moderation

---

## 🔖 Bookmark System

* Save Blogs
* Remove Saved Blogs
* View Bookmarked Articles

---

## 👥 Social Features

* Follow Writers
* Unfollow Writers
* Personalized Feed
* User Profiles

---

## 🔔 Notification System

* New Followers
* New Comments
* Blog Interactions
* System Notifications

---

## 📊 Admin Dashboard

* Manage Users
* Suspend Users
* Delete Content
* View Analytics
* Manage Featured Blogs

---

# 🏗️ Architecture

```text
mern-blog-platform/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── ui/
│       │   └── shared/
│       ├── features/
│       │   ├── auth/
│       │   ├── blogs/
│       │   ├── comments/
│       │   └── dashboard/
│       ├── hooks/
│       ├── services/
│       ├── store/
│       ├── routes/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── constants/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── server.js
│
└── package.json
```

---

# 🛠️ Tech Stack

## Frontend

* React.js
* React Router DOM
* React Query / TanStack Query
* Axios
* Tailwind CSS
* Framer Motion
* Zustand / Redux Toolkit

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

## Authentication

* JWT Access Token
* JWT Refresh Token
* HTTP Only Cookies
* BcryptJS

## Cloud Services

* Cloudinary
* MongoDB Atlas

## Security

* Helmet
* Express Rate Limit
* Express Mongo Sanitize
* CORS
* Cookie Parser

---

# 🗄️ Database Design

## User

```javascript
{
  name,
  username,
  email,
  password,
  avatar,
  bio,
  socialLinks,
  role,
  isSuspended
}
```

## Blog

```javascript
{
  title,
  slug,
  description,
  content,
  coverImage,
  author,
  category,
  tags,
  status,
  readingTime,
  likesCount,
  commentsCount,
  viewsCount
}
```

## Comment

```javascript
{
  blog,
  user,
  content,
  parentComment
}
```

## Bookmark

```javascript
{
  user,
  blog
}
```

## Follow

```javascript
{
  follower,
  following
}
```

## Notification

```javascript
{
  recipient,
  type,
  message,
  isRead
}
```

---

# 🔐 Security Features

## Authentication Security

* JWT Authentication
* Refresh Token Rotation
* Password Hashing with Bcrypt
* Secure Cookies
* Protected Routes

## API Security

* Helmet Security Headers
* Rate Limiting
* NoSQL Injection Protection
* Input Validation
* Request Sanitization

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint                  | Description     |
| ------ | ------------------------- | --------------- |
| POST   | /api/auth/register        | Register User   |
| POST   | /api/auth/login           | Login User      |
| POST   | /api/auth/logout          | Logout User     |
| POST   | /api/auth/forgot-password | Forgot Password |
| POST   | /api/auth/reset-password  | Reset Password  |

---

## Blogs

| Method | Endpoint               |
| ------ | ---------------------- |
| POST   | /api/blogs             |
| GET    | /api/blogs             |
| GET    | /api/blogs/:slug       |
| PUT    | /api/blogs/:id         |
| DELETE | /api/blogs/:id         |
| PATCH  | /api/blogs/publish/:id |

---

## Comments

| Method | Endpoint          |
| ------ | ----------------- |
| POST   | /api/comments     |
| PUT    | /api/comments/:id |
| DELETE | /api/comments/:id |

---

## Bookmarks

| Method | Endpoint           |
| ------ | ------------------ |
| POST   | /api/bookmarks     |
| DELETE | /api/bookmarks/:id |
| GET    | /api/bookmarks     |

---

## Followers

| Method | Endpoint              |
| ------ | --------------------- |
| POST   | /api/follow/:userId   |
| DELETE | /api/unfollow/:userId |

---

## Notifications

| Method | Endpoint                    |
| ------ | --------------------------- |
| GET    | /api/notifications          |
| PATCH  | /api/notifications/read/:id |

---

# 🌍 Environment Variables

Create a `.env` file inside the server directory.

```env
NODE_ENV=development
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d

COOKIE_DOMAIN=localhost

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/mern-blog-platform.git
```

## Install Backend Dependencies

```bash
cd server
npm install
```

## Install Frontend Dependencies

```bash
cd client
npm install
```

## Start Backend

```bash
npm run dev
```

## Start Frontend

```bash
npm run dev
```

---

# 📈 Future Enhancements

* AI-Powered Blog Recommendations
* Rich Text Editor (TipTap)
* Real-Time Notifications
* Reading History
* Dark Mode
* Blog Series
* Newsletter Subscription
* SEO Optimization
* PWA Support
* Multi-Language Support

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push your branch
5. Create a Pull Request



