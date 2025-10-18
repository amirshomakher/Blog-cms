import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import panel from '../../assets/userpanel.svg';
import create from '../../assets/create.svg';
import home from '../../assets/home.svg';
import exit from '../../assets/exit.svg'
import Search from './Search';

const Header = () => {
  const { currentUser, logout } = useAuth();
  const [modal, setModal] = React.useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('خطا در خروج:', error);
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">BlogCMS</div>
        <nav className="nav">
          <Link to="/" className='navlink'>خانه <img src={home} alt="logo" /></Link>

          {currentUser ? (
            <>
              <Link to="/create-post" className='navlink'>پست جدید <img src={create} alt="logo" /></Link>
              <Link to="/dashboard" className='navlink'>پنل کاربری <img src={panel} alt="logo" /></Link>
              <button className='navlink bt'
                onClick={() => setModal(true)}
                style={{
                  background: 'none',
                  color: '#f55050ff',
                  cursor: 'pointer',
                  marginLeft: '2rem'
                }}
              >
                خروج <img src={exit} alt="" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className='navlink'>ورود</Link>
              <Link to="/register" className='navlink'>ثبت‌نام</Link>
            </>
          )}

          <Search/>
        </nav>
        {modal && (
          <div className="modal">
            <div className="modal-content">
              <p>آیا مطمئن هستید که می‌خواهید خارج شوید؟</p>
              <button onClick={handleLogout}>بله</button>
              <button onClick={() => setModal(false)}>خیر</button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;