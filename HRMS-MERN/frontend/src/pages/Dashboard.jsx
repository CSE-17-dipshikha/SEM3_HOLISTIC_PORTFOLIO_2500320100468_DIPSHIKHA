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
      setEmployees(Array.isArray(data) ? data : []);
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
    (emp) => emp.status?.toLowerCase() === 'active'
  ).length;

  const inactiveEmployees = employees.filter(
    (emp) => emp.status?.toLowerCase() === 'inactive'
  ).length;

  const activePercentage = totalEmployees
    ? Math.round((activeEmployees / totalEmployees) * 100)
    : 0;

  const inactivePercentage = totalEmployees
    ? Math.round((inactiveEmployees / totalEmployees) * 100)
    : 0;

  const departmentCounts = employees.reduce((acc, emp) => {
    const department = emp.department?.trim() || 'Other';
    acc[department] = (acc[department] || 0) + 1;
    return acc;
  }, {});

  const departmentList = Object.entries(departmentCounts)
    .sort((a, b) => b[1] - a[1]);

  const departments = departmentList.length;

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

  const departmentColors = [
    '#6366f1',
    '#10b981',
    '#f59e0b',
    '#ec4899',
    '#06b6d4',
    '#8b5cf6',
    '#ef4444'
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
          disabled={loading}
        >
          <FaChartLine /> {loading ? 'Loading...' : 'Refresh'}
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
          {/* Dashboard Summary Cards */}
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

          {/* Employee Status Overview */}
          <div className="dashboard-section">
            <h2>Employee Status Overview</h2>

            <div className="status-progress-info">
              <span>Active Employees</span>
              <strong>{activePercentage}% ({activeEmployees})</strong>
            </div>

            <div className="status-progress-track">
              <div
                className="status-progress-active"
                style={{ width: `${activePercentage}%` }}
              />
            </div>

            <div className="status-progress-info">
              <span>Inactive Employees</span>
              <strong>{inactivePercentage}% ({inactiveEmployees})</strong>
            </div>

            <div className="status-progress-track">
              <div
                className="status-progress-inactive"
                style={{ width: `${inactivePercentage}%` }}
              />
            </div>
          </div>

          {/* Department-wise Employee Count */}
          <div className="dashboard-section department-overview">
            <div className="section-heading">
              <div>
                <h2>Department-wise Employees</h2>
                <p>Employee distribution across departments</p>
              </div>
              <FaBuilding className="section-icon" />
            </div>

            {departmentList.length === 0 ? (
              <p>No department data available.</p>
            ) : (
              <div className="department-list">
                {departmentList.map(([department, count], index) => {
                  const percentage = totalEmployees
                    ? Math.round((count / totalEmployees) * 100)
                    : 0;

                  return (
                    <div className="department-item" key={department}>
                      <div className="department-info">
                        <strong>{department}</strong>
                        <span>
                          {count} {count === 1 ? 'Employee' : 'Employees'} ({percentage}%)
                        </span>
                      </div>

                      <div className="department-progress-track">
                        <div
                          className="department-progress-fill"
                          style={{
                            width: `${percentage}%`,
                            background: departmentColors[index % departmentColors.length]
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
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
                        <td>
                          <span className={
                            emp.status?.toLowerCase() === 'active'
                              ? 'employee-status-badge active'
                              : 'employee-status-badge inactive'
                          }>
                            <span className="status-dot" />
                            {emp.status || 'Unknown'}
                          </span>
                        </td>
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