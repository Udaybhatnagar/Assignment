import React from "react";
import { BrowserRouter as Router, Route, Routes, Link, useParams } from "react-router-dom";
import { posts } from "./data/posts";
import { FaHome, FaBlog, FaInfoCircle, FaTwitter, FaGithub, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import { FaCode, FaChartLine, FaClock } from "react-icons/fa";

import { useState } from "react";
import BlogsPage from './pages/BlogsPage';
import BlogDetailsPage from './pages/BlogDetailsPage';
import EditorPage from './pages/EditorPage';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './hooks/useAuth';
import ProfileEdit from './pages/ProfileEdit';
import MyBlogs from './pages/MyBlogs';
import AdminUsers from './pages/Admin/Users';
import AdminBlogs from './pages/Admin/Blogs';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 font-montserrat">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-extrabold tracking-tight text-blue-800">
            The Thought <span className="text-blue-500">Nest</span>
          </Link>
          <div className="hidden md:flex space-x-6 text-gray-700 text-lg">
            <Link to="/" className="hover:text-blue-600 transition flex items-center gap-1">
              <FaHome className="text-blue-400" /> Home
            </Link>
            <Link to="/blogs" className="hover:text-blue-600 transition flex items-center gap-1">
              <FaBlog className="text-blue-400" /> Blogs
            </Link>
              <Link to="/editor" className="hover:text-blue-600 transition flex items-center gap-1">
                <FaBlog className="text-blue-400" /> Write
              </Link>
              {!user && (
                <>
                  <Link to="/login" className="hover:text-blue-600 transition flex items-center gap-1">
                    <FaInfoCircle className="text-blue-400" /> Login
                  </Link>
                  <Link to="/register" className="hover:text-blue-600 transition flex items-center gap-1">
                    <FaInfoCircle className="text-blue-400" /> Register
                  </Link>
                </>
              )}
              {user && (
                <>
                  <Link to="/my-blogs" className="hover:text-blue-600 transition flex items-center gap-1">My Blogs</Link>
                  <Link to="/profile" className="hover:text-blue-600 transition flex items-center gap-1">
                    <FaInfoCircle className="text-blue-400" /> {user.name}
                  </Link>
                  <Link to="/profile/edit" className="hover:text-blue-600 transition flex items-center gap-1">Edit</Link>
                  {user.role === 'admin' && (
                    <Link to="/admin/users" className="hover:text-blue-600 transition flex items-center gap-1">Admin</Link>
                  )}
                  <button onClick={logout} className="text-blue-600 hover:text-blue-800">Logout</button>
                </>
              )}
            <Link to="/about" className="hover:text-blue-600 transition flex items-center gap-1">
              <FaInfoCircle className="text-blue-400" /> About
            </Link>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl text-blue-700 focus:outline-none"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        {isOpen && (
            <div className="md:hidden pb-4 space-y-4 text-gray-700 text-lg">
            <Link to="/" onClick={() => setIsOpen(false)} className="block hover:text-blue-600">
              Home
            </Link>
            <Link to="/blogs" onClick={() => setIsOpen(false)} className="block hover:text-blue-600">
              Blogs
            </Link>
            {!user && (
              <>
                <Link to="/login" onClick={() => setIsOpen(false)} className="block hover:text-blue-600">Login</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="block hover:text-blue-600">Register</Link>
              </>
            )}
            {user && (
              <>
                <Link to="/profile" onClick={() => setIsOpen(false)} className="block hover:text-blue-600">Profile</Link>
                <button onClick={() => { logout(); setIsOpen(false); }} className="block text-left w-full text-blue-600">Logout</button>
              </>
            )}
            <Link to="/about" onClick={() => setIsOpen(false)} className="block hover:text-blue-600">
              About
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

const FeatureCard = ({ icon, title, color, desc }) => (
  <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300">
    <div className={`text-4xl mb-4 mx-auto w-fit ${color}`}>{icon}</div>
    <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">{desc}</p>
  </div>
);

const Home = () => (
  <div className="min-h-screen bg-gray-50 font-raleway">
    <section className="px-6 md:px-12 pt-28 pb-24 text-center">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
          Welcome to <span className="text-blue-600">The Thought Nest</span>
        </h1>
        <p className="text-2xl text-blue-700 font-semibold mb-4">
          <Typewriter
            words={["Learn.", "Build.", "Grow."]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={60}
            delaySpeed={1500}
          />
        </p>
        <p className="text-lg md:text-xl text-gray-700 mb-8">
          Dive into insightful articles on <span className="font-semibold text-blue-500">technology, productivity, and lifestyle</span> to elevate your knowledge and career.
        </p>
        <Link
          to="/blogs"
          className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-full text-lg shadow-md transition duration-300"
        >
          Explore Blogs
        </Link>
      </div>
    </section>
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-12">What You’ll Discover Here</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <FeatureCard icon={<FaCode />} title="Tech & Programming" color="text-blue-600" desc="Deep dive into modern web technologies, frameworks, and clean code practices that shape the digital world." />
          <FeatureCard icon={<FaClock />} title="Lifestyle & Productivity" color="text-green-600" desc="Explore routines, time management techniques, and mental models to elevate both personal and professional life." />
          <FeatureCard icon={<FaChartLine />} title="Career & Growth" color="text-purple-600" desc="Career roadmaps, interview strategies, and tips to upskill, grow your network, and land your dream opportunity." />
        </div>
      </div>
    </section>
    <section className="py-16 text-center">
      <h2 className="text-3xl font-bold text-blue-800 mb-4">Start exploring now!</h2>
      <p className="text-gray-700 text-lg mb-6">Browse tutorials, thoughts, and stories curated for curious minds like yours.</p>
      <Link to="/blogs" className="inline-block bg-blue-700 text-white px-6 py-3 rounded-full text-lg shadow hover:bg-blue-800 transition duration-300">
        Read Blogs
      </Link>
    </section>
  </div>
);

// Replaced by dynamic blogs page (src/pages/BlogsPage.jsx)

// Dynamic blog details handled in src/pages/BlogDetailsPage.jsx

const About = () => (
  <div className="px-6 py-16 font-raleway max-w-5xl mx-auto text-center">
    <h2 className="text-4xl font-extrabold text-blue-800 mb-6">About The Thought Nest</h2>
    <p className="text-lg text-gray-700 leading-relaxed">
      Welcome to <strong>The Thought Nest</strong> — a space where ideas take flight. 
      <br /><br />
      We bring you <strong>insightful articles on technology, productivity, and lifestyle</strong>, crafted to help you stay ahead in your career and everyday life.
      <br /><br />
      Whether you’re a tech enthusiast, a student building your future, or a professional looking to sharpen your skills, our blogs are designed to 
      <strong> inform, inspire, and elevate your knowledge</strong>.
      <br /><br />
      At The Thought Nest, we believe learning is a journey — and every article is a step toward growth.
      <br /><br />
      ✨ <em>Explore. Learn. Transform.</em>
    </p>
    <div className="mt-8">
      <a
        href="/blogs"
        className="inline-block bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition"
      >
        Explore Blogs
      </a>
    </div>
  </div>
);


const Footer = () => (
  <footer className="bg-gray-900 text-white py-8 mt-20">
    <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center md:text-left">
      <div>
        <h4 className="text-xl font-bold mb-2">The Thought Nest</h4>
        <p className="text-gray-400 text-sm">Thoughtful content on web dev, tech, productivity, and more.</p>
      </div>
      <div>
        <h4 className="text-xl font-bold mb-2">Navigation</h4>
        <ul className="space-y-2 text-gray-400">
          <li><Link to="/" className="hover:text-white">Home</Link></li>
          <li><Link to="/blogs" className="hover:text-white">Blogs</Link></li>
          <li><Link to="/about" className="hover:text-white">About</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-xl font-bold mb-2">Follow Me</h4>
        <div className="flex justify-center md:justify-start space-x-4">
          <a href="#" className="hover:text-blue-400"><FaTwitter /></a>
          <a href="#" className="hover:text-gray-300"><FaGithub /></a>
          <a href="#" className="hover:text-red-400"><FaEnvelope /></a>
        </div>
      </div>
    </div>
    <div className="text-center text-gray-500 text-sm mt-8">© 2025 The Thought Nest. All rights reserved.</div>
  </footer>
);

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailsPage />} />
        <Route path="/editor" element={<EditorPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/profile/edit" element={<ProtectedRoute><ProfileEdit /></ProtectedRoute>} />
        <Route path="/my-blogs" element={<ProtectedRoute><MyBlogs /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute><AdminUsers /></ProtectedRoute>} />
        <Route path="/admin/blogs" element={<ProtectedRoute><AdminBlogs /></ProtectedRoute>} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;

