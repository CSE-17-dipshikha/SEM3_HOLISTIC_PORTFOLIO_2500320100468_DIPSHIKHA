import { useEffect, useState } from 'react';
import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaBuilding,
  FaChartLine
} from 'react-icons/fa';

import { getEmployees } from '../services/employeeService';

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (emp) => emp.status === 'Active'
  ).length;

  const inactiveEmployees = employees.filter(
    (emp) => emp.status === 'Inactive'
  ).length;

  const activePercentage = totalEmployees
    ? Math.round((activeEmployees / totalEmployees) * 100)
    : 0;

  const inactivePercentage = totalEmployees
    ? Math.round((inactiveEmployees / totalEmployees) * 100)
    : 0;

  const departments = new Set(
    employees.map((emp) => emp.department).filter(Boolean)
  ).size;

  const cards = [
    {
      title: 'Total Employees',
      count: totalEmployees,
      icon: <FaUsers />,
      className: 'blue'
    },
    {
      title: 'Active Employees',
      count: activeEmployees,
      icon: <FaUserCheck />,
      className: 'green'
    },
    {
      title: 'Inactive Employees',
      count: inactiveEmployees,
      icon: <FaUserTimes />,
      className: 'red'
    },
    {
      title: 'Departments',
      count: departments,
      icon: <FaBuilding />,
      className: 'purple'
    }
  ];

  return (
    <div className="page dashboard-page">

      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to HRMS Dashboard</p>
        </div>

        <button
          className="primary-btn"
          onClick={loadDashboard}
          type="button"
        >
          <FaChartLine /> Refresh
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          <div className="dashboard-cards">

            {cards.map((card, index) => (
              <div
                className={`dashboard-card ${card.className}`}
                key={index}
              >
                <div className="card-info">
                  <p>{card.title}</p>
                  <h2>{card.count}</h2>
                </div>

                <div className="card-icon">
                  {card.icon}
                </div>
              </div>
            ))}

          </div>

          {/* Employee Status Progress */}
          <div className="dashboard-section">
            <h2>Employee Status Overview</h2>

            <div className="status-progress-info">
              <span>Active Employees</span>
              <strong>{activePercentage}%</strong>
            </div>

            <div className="status-progress-track">
              <div
                className="status-progress-active"
                style={{ width: `${activePercentage}%` }}
              ></div>
            </div>

            <div className="status-progress-info">
              <span>Inactive Employees</span>
              <strong>{inactivePercentage}%</strong>
            </div>

            <div className="status-progress-track">
              <div
                className="status-progress-inactive"
                style={{ width: `${inactivePercentage}%` }}
              ></div>
            </div>
          </div>

          {/* Recent Employees */}
          <div className="dashboard-section">
            <h2>Recent Employees</h2>

            {employees.length === 0 ? (
              <p>No employees added yet.</p>
            ) : (
              <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Designation</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {employees.slice(0, 5).map((emp) => (
                      <tr key={emp._id}>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.department}</td>
                        <td>{emp.designation}</td>
                        <td>{emp.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

    </div>
  );
}

export default Dashboard;