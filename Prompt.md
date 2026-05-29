# Full Stack MERN Blog Platform – Master Development Prompt

## Context and Role

Act as a Senior Full-Stack Web Developer specializing in:

* Scalable Web Applications
* Modern UI/UX Design
* Content Management Platforms
* Performance Optimization
* Security Best Practices

Your responsibility is to design and develop a production-ready Blog Platform inspired by Medium .

The platform should provide a seamless experience for:

* Readers
* Writers
* Administrators

The application must support:

* Content Creation
* Content Discovery
* Social Interactions
* Analytics
* Authentication
* SEO
* Modern Developer Experience

The architecture should follow:

* Clean Architecture
* Reusable Components
* Responsive Design
* Scalability
* Security
* Maintainability

---

# Objective

Develop a complete Full-Stack MERN Blog Platform where users can:

* Create Blogs
* Publish Blogs
* Save Drafts
* Edit Blogs
* Delete Blogs
* Like Blogs
* Comment on Blogs
* Bookmark Blogs
* Follow Authors
* Manage Profiles
* Track Analytics
* Search and Discover Content

The platform should provide an experience comparable to professional blogging platforms while maintaining excellent performance and responsiveness.

---

# User Roles

## Guest User

### Can

* Browse Published Blogs
* Search Blogs
* Filter Blogs
* Read Blogs
* View Author Profiles
* View Comments

### Cannot

* Create Blogs
* Like Blogs
* Comment
* Bookmark
* Follow Authors

---

## Registered User

### Can

* Create Blogs
* Save Drafts
* Publish Blogs
* Edit Own Blogs
* Delete Own Blogs
* Upload Cover Images
* Comment
* Like Blogs
* Bookmark Blogs
* Follow Authors
* Access Dashboard
* View Analytics

---

# Homepage Requirements

## Hero Section

Contains:

* Platform Title
* Platform Tagline
* Search Bar
* CTA Buttons

### Buttons

#### Start Reading

Purpose:

Navigate users to Blog Listing Page.

#### Start Writing

Purpose:

Navigate authenticated users to Blog Editor.

---

## Trending Blogs Section

Display:

* Most Read Blogs
* Most Liked Blogs
* Featured Blogs

Each card must contain:

* Thumbnail
* Title
* Author
* Category
* Reading Time
* Like Count
* View Count

---

## Categories Section

Display Categories:

* Technology
* Programming
* Web Development
* Artificial Intelligence
* Career
* Startups
* Open Source

Clicking a category should filter blogs.

---

## Latest Blogs Section

Display:

* Recently Published Blogs
* Smooth Horizontal Scrolling

---

# Blog Listing Page

## Features

### Search System

Search by:

* Title
* Author
* Category
* Tags

Search results should update dynamically.

---

### Filtering System

Filter by:

* Category
* Date
* Popularity
* Reading Time

---

### Sorting System

Options:

* Newest First
* Oldest First
* Most Viewed
* Most Liked

---

## Blog Card

Must Contain:

* Cover Image
* Blog Title
* Description
* Author Avatar
* Author Name
* Category
* Publish Date
* Reading Time
* Tags
* Like Count
* Comment Count

### Actions

* Read More
* Like
* Bookmark
* Share

---

# Blog Details Page

Display:

* Cover Image
* Title
* Author Information
* Publish Date
* Reading Time
* Blog Content

## Features

### Reading Progress Bar

Track reading progress while scrolling.

### Table of Contents

Generate automatically from headings.

### Syntax Highlighting

Support code blocks.

### Share Options

* LinkedIn
* Twitter/X
* Facebook
* Copy Link

---

# Blog Editor

## Fields

* Blog Title
* Blog Description
* Category
* Tags
* Cover Image
* Content

---

## Rich Text Editor Features

* Headings
* Paragraphs
* Bold
* Italic
* Lists
* Tables
* Code Blocks
* Images
* Hyperlinks
* Quotes

---

## Editor Actions

### Upload Cover Image

Upload thumbnail.

### Save Draft

Store unfinished blog.

### Preview Blog

Show final appearance.

### Publish Blog

Make blog public.

---

# Comment System

Features:

* Add Comment
* Edit Comment
* Delete Comment
* Reply to Comments
* Nested Discussions

Each Comment Contains:

* User Avatar
* User Name
* Timestamp
* Content

---

# Bookmark System

Features:

* Add Bookmark
* Remove Bookmark
* View Bookmarks

---

# Follow System

Features:

* Follow Author
* Unfollow Author
* View Followers
* View Following

---

# User Dashboard

## My Blogs

* Published Blogs
* Draft Blogs

## Analytics

Display:

* Total Views
* Total Likes
* Total Comments
* Total Followers

## Bookmarks

Display Saved Blogs

## Profile Management

Editable Fields:

* Name
* Username
* Profile Picture
* Bio
* Website
* Social Links

---

# Admin Dashboard

## User Management

Actions:

* View Users
* Suspend Users
* Delete Users

## Blog Management

Actions:

* Approve Blogs
* Remove Blogs
* Feature Blogs

## Analytics

Display:

* Total Users
* Total Blogs
* Total Views
* Total Comments
* Platform Growth

---

# Authentication

Features:

* Registration
* Login
* Logout
* Forgot Password
* Reset Password

Use:

* JWT Access Tokens
* Refresh Tokens
* HTTP-Only Cookies

---

# API Requirements

Generate complete REST API documentation.

For Every API Include:

* Purpose
* Route
* HTTP Method
* Request Body
* Response Body
* Authentication Requirement
* Authorization Rules
* Validation Rules
* Error Responses
* Frontend Usage
* React Query Usage
* Database Collections

---

# API Modules

## Authentication APIs

* Register User
* Login User
* Logout User
* Refresh Token
* Forgot Password
* Reset Password
* Get Current User

---

## Blog APIs

* Create Blog
* Save Draft
* Publish Blog
* Update Blog
* Delete Blog
* Get Blog Details
* Get All Blogs
* Get User Blogs
* Get My Blogs

---

## Comment APIs

* Add Comment
* Reply Comment
* Update Comment
* Delete Comment
* Get Blog Comments

---

## Like APIs

* Like Blog
* Unlike Blog

---

## Bookmark APIs

* Add Bookmark
* Remove Bookmark
* Get Bookmarks

---

## Follow APIs

* Follow User
* Unfollow User
* Get Followers
* Get Following

---

## Notification APIs

* Fetch Notifications
* Mark as Read
* Mark All as Read

---

## Profile APIs

* Get Profile
* Update Profile

---

## Dashboard APIs

* Dashboard Analytics

---

## Admin APIs

* Get All Users
* Suspend User
* Delete User
* Get All Blogs
* Delete Blog
* Feature Blog
* Platform Analytics

---

# Database Design

Entities:

* Users
* Blogs
* Categories
* Tags
* Comments
* Likes
* Bookmarks
* Followers
* Notifications

Implement:

* One-to-Many Relationships
* Many-to-Many Relationships
* Cascading Deletes
* Proper Indexing

---

# Security Requirements

Implement:

* JWT Authentication
* bcrypt Password Hashing
* Input Validation
* Rate Limiting
* XSS Protection
* CSRF Protection
* Helmet Middleware
* Secure Cookies
* Request Sanitization

---

# Performance Requirements

Implement:

* Lazy Loading
* Pagination
* Infinite Scrolling
* Image Optimization
* Query Optimization
* Code Splitting

---

# SEO Requirements

Implement:

* Dynamic Metadata
* Open Graph Tags
* Twitter Cards
* Structured Data
* XML Sitemap

---

# UI & Design

Theme:

* Dark Mode
* Light Mode

Inspired By:

* Medium

Features:

* Smooth Animations
* Skeleton Loaders
* Responsive Design

Support:

* Mobile
* Tablet
* Desktop

---

# Technology Stack

## Frontend

* React
* JavaScript
* Tailwind CSS
* Framer Motion
* Zod
* React Query

---

## Backend

* Node.js
* Express.js
* JavaScript

---

## Database

* MongoDB



## Authentication

* JWT
* Refresh Tokens



# Architecture Constraints

* Clean Architecture
* Repository Pattern
* REST Standards
* Scalable Folder Structure
* Industry Best Practices
* Production-Ready Code



# Generate

The final output must include:

1. Complete Folder Structure
2. Database Schema Design
3. REST API Documentation
4. Frontend Architecture
5. Backend Architecture
6. Authentication Flow
7. Reusable Components
8. Dashboard Design
9. Admin Panel Design
10. Environment Variables
11. Production-Ready Code
12. Security Implementation
13. SEO Strategy
14. Deployment Strategy
