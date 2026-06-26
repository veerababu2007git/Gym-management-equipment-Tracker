import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FiHome, FiUsers, FiBox, FiCalendar, FiCheckCircle, FiLogOut, FiX } from 'react-icons/fi';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    navigate('/login');
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'show' : ''}`} onClick={closeSidebar}></div>
      <div className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          Gym Tracker
          <button className="mobile-close-btn" onClick={closeSidebar}>
            <FiX />
          </button>
        </div>
        <ul className="sidebar-nav">
          <li><NavLink to="/" end onClick={closeSidebar}><FiHome style={{ marginRight: '10px' }} /> Dashboard</NavLink></li>
          <li><NavLink to="/members" onClick={closeSidebar}><FiUsers style={{ marginRight: '10px' }} /> Members</NavLink></li>
          <li><NavLink to="/equipment" onClick={closeSidebar}><FiBox style={{ marginRight: '10px' }} /> Equipment</NavLink></li>
          <li><NavLink to="/classes" onClick={closeSidebar}><FiCalendar style={{ marginRight: '10px' }} /> Classes</NavLink></li>
          <li><NavLink to="/attendance" onClick={closeSidebar}><FiCheckCircle style={{ marginRight: '10px' }} /> Attendance</NavLink></li>
        </ul>
        <div className="sidebar-footer">
          <button className="btn btn-danger" onClick={handleLogout} style={{width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
            <FiLogOut /> Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
