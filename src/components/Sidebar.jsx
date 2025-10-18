import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('خطا در خروج:', error);
    }
  };

  const menuItems = [
    { path: '/dashboard', label: ' داشبورد', icon: '📊' },
    { path: '/create-post', label: ' پست جدید', icon: '📝' },
    { path: '/profile', label: ' پروفایل', icon: '👤' },
    { path: '/my-posts', label: ' پست‌های من', icon: '📄' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="user-avatar">
          {currentUser?.email?.charAt(0).toUpperCase()}
        </div>
        <div className="user-info">
          <h3>کاربر عزیز</h3>
          <p>{currentUser?.email}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
        
        <button 
          onClick={handleLogout}
          className="sidebar-item"
          style={{ 
            background: 'transparent', 
            border: 'none', 
            width: '100%',
            color: 'inherit',
            cursor: 'pointer'
          }}
        >
          <span>🚪</span>
          خروج
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;