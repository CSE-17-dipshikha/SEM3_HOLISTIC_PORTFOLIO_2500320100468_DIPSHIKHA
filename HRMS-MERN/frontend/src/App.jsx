
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import {
  FaHome, FaUsers, FaBuilding, FaCalendarCheck,
  FaCalendarAlt, FaMoneyBillWave, FaChartBar,
  FaCog, FaBell, FaSearch, FaArrowUp,
  FaUserPlus, FaClock, FaBars
} from 'react-icons/fa';

import Employees from './pages/Employees.jsx';

function Sidebar() {
  const menu = [
    { name: 'Dashboard', path: '/', icon: <FaHome /> },
    { name: 'Employees', path: '/employees', icon: <FaUsers /> },
    { name: 'Departments', path: '/departments', icon: <FaBuilding /> },
    { name: 'Attendance', path: '/attendance', icon: <FaCalendarCheck /> },
    { name: 'Leave Management', path: '/leaves', icon: <FaCalendarAlt /> },
    { name: 'Payroll', path: '/payroll', icon: <FaMoneyBillWave /> },
    { name: 'Reports', path: '/reports', icon: <FaChartBar /> },
    { name: 'Settings', path: '/settings', icon: <FaCog /> }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">H</div>
        <div>
          <h2>HR<span>Connect</span></h2>
          <small>MANAGEMENT SYSTEM</small>
        </div>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav>
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-icon">?</div>
          <h4>Need Help?</h4>
          <p>Contact your HR administrator.</p>
        </div>
        <p className="sidebar-footer">© 2026 HRConnect</p>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <button className="mobile-menu"><FaBars /></button>
        <div>
          <h3>HR Management</h3>
          <p>Welcome back! Here's what's happening today.</p>
        </div>
      </div>

      <div className="topbar-right">
        <div className="search-box">
          <FaSearch />
          <input placeholder="Search anything..." />
        </div>
        <button className="notification-btn">
          <FaBell />
          <span></span>
        </button>
        <div className="admin-profile">
          <div className="profile-avatar">A</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </header>
  );
}

function Dashboard() {
  const stats = [
    { title: 'Total Employees', value: '248', change: '+12%', icon: <FaUsers />, color: 'blue', note: 'Compared to last month' },
    { title: 'Departments', value: '12', change: '+2', icon: <FaBuilding />, color: 'purple', note: 'Across the organization' },
    { title: 'Present Today', value: '218', change: '87.9%', icon: <FaCalendarCheck />, color: 'green', note: 'Attendance rate today' },
    { title: 'Pending Leaves', value: '08', change: 'Needs action', icon: <FaCalendarAlt />, color: 'orange', note: 'Waiting for approval' }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Here's your organization's overview for today.</p>
        </div>
        <div className="date-badge">📅 December 19, 2026</div>
      </div>

      <div className="stats-grid">
        {stats.map((item) => (
          <div className={`stat-card ${item.color}`} key={item.title}>
            <div className="stat-top">
              <div className="stat-icon">{item.icon}</div>
              <span className="stat-change"><FaArrowUp /> {item.change}</span>
            </div>
            <p>{item.title}</p>
            <h2>{item.value}</h2>
            <small>{item.note}</small>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="content-card attendance-card">
          <div className="card-heading">
            <div>
              <h3>Attendance Overview</h3>
              <p>Today's employee attendance</p>
            </div>
            <span className="live-badge">● Live Overview</span>
          </div>

          <div className="attendance-content">
            <div className="attendance-circle">
              <div className="circle-inner">
                <h2>87.9%</h2>
                <span>Present</span>
              </div>
            </div>

            <div className="attendance-legend">
              <div><span className="dot present"></span><div><strong>218</strong><small>Present</small></div></div>
              <div><span className="dot absent"></span><div><strong>22</strong><small>Absent</small></div></div>
              <div><span className="dot leave"></span><div><strong>08</strong><small>On Leave</small></div></div>
            </div>
          </div>
        </section>

        <section className="content-card quick-card">
          <div className="card-heading">
            <div>
              <h3>Quick Overview</h3>
              <p>Important HR activities</p>
            </div>
          </div>

          <div className="quick-item">
            <div className="quick-icon purple-bg"><FaUserPlus /></div>
            <div><strong>New Employees</strong><small>12 joined this month</small></div>
            <span className="quick-number">12</span>
          </div>
          <div className="quick-item">
            <div className="quick-icon green-bg"><FaClock /></div>
            <div><strong>On Time Today</strong><small>Employees checked in</small></div>
            <span className="quick-number">198</span>
          </div>
          <div className="quick-item">
            <div className="quick-icon orange-bg"><FaCalendarAlt /></div>
            <div><strong>Leave Requests</strong><small>Awaiting approval</small></div>
            <span className="quick-number">08</span>
          </div>
        </section>
      </div>

      <section className="content-card recent-card">
        <div className="card-heading">
          <div>
            <h3>Recent Employees</h3>
            <p>Latest employee records</p>
          </div>
          <NavLink to="/employees" className="view-all">View All →</NavLink>
        </div>

        <div className="table-responsive">
          <table className="table employee-table">
            <thead>
              <tr><th>EMPLOYEE</th><th>DESIGNATION</th><th>DEPARTMENT</th><th>STATUS</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Aarav Sharma</strong></td><td>Software Developer</td><td>IT</td><td><span className="status-active">Active</span></td></tr>
              <tr><td><strong>Priya Verma</strong></td><td>UI/UX Designer</td><td>Design</td><td><span className="status-active">Active</span></td></tr>
              <tr><td><strong>Rahul Singh</strong></td><td>HR Executive</td><td>HR</td><td><span className="status-leave">On Leave</span></td></tr>
              <tr><td><strong>Ananya Gupta</strong></td><td>Marketing Manager</td><td>Marketing</td><td><span className="status-active">Active</span></td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div className="content-card placeholder-card">
      <h2>{title}</h2>
      <p>This module will be developed in the next steps.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <main className="main-area">
          <Topbar />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/departments" element={<Placeholder title="Department Management" />} />
              <Route path="/attendance" element={<Placeholder title="Attendance Management" />} />
              <Route path="/leaves" element={<Placeholder title="Leave Management" />} />
              <Route path="/payroll" element={<Placeholder title="Payroll Management" />} />
              <Route path="/reports" element={<Placeholder title="Reports & Analytics" />} />
              <Route path="/settings" element={<Placeholder title="Settings" />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
