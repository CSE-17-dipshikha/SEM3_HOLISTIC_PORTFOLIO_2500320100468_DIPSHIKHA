import { useEffect, useState } from 'react';
import { FaPlus, FaSearch, FaEdit, FaTrash, FaSync } from 'react-icons/fa';

import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from '../services/employeeService';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    salary: '',
    status: 'Active'
  });

  // Load employees from MongoDB
  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err.message || 'Unable to load employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      department: '',
      designation: '',
      salary: '',
      status: 'Active'
    });

    setEditId(null);
    setShowForm(false);
  };

  // Add or update employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    try {
      setSaving(true);
      setError('');

      const employeeData = {
        ...form,
        salary: Number(form.salary)
      };

      if (editId !== null) {
        await updateEmployee(editId, employeeData);
      } else {
        await createEmployee(employeeData);
      }

      await loadEmployees();
      resetForm();

    } catch (err) {
      setError(err.message || 'Unable to save employee');
    } finally {
      setSaving(false);
    }
  };

  // Edit employee
  const handleEdit = (emp) => {
    setForm({
      name: emp.name,
      email: emp.email,
      phone: emp.phone,
      department: emp.department,
      designation: emp.designation,
      salary: emp.salary,
      status: emp.status
    });

    setEditId(emp._id);
    setShowForm(true);
  };

  // Delete employee
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        setDeletingId(id);
        setError('');

        await deleteEmployee(id);
        await loadEmployees();

      } catch (err) {
        setError(err.message || 'Unable to delete employee');
      } finally {
        setDeletingId(null);
      }
    }
  };

  // Search employees
  const filteredEmployees = employees.filter((emp) =>
    `${emp.name} ${emp.email} ${emp.department} ${emp.designation}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="welcome-section">
        <div>
          <h2>Employee Management</h2>
          <p>Manage your organization's employees.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          type="button"
        >
          <FaPlus /> Add Employee
        </button>
      </div>

      <div className="content-card">

        <div className="employee-toolbar">
          <h5>All Employees ({employees.length})</h5>

          <div className="search-box">
            <FaSearch />

            <input
              type="text"
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            className="primary-btn"
            onClick={loadEmployees}
            disabled={loading}
            type="button"
          >
            <FaSync /> {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        {showForm && (
          <form onSubmit={handleSubmit} className="employee-form">

            <h5>
              {editId !== null ? 'Edit Employee' : 'Add New Employee'}
            </h5>

            <div className="form-grid">

              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                required
              />

              <input
                name="department"
                placeholder="Department"
                value={form.department}
                onChange={handleChange}
                required
              />

              <input
                name="designation"
                placeholder="Designation"
                value={form.designation}
                onChange={handleChange}
                required
              />

              <input
                name="salary"
                type="number"
                min="0"
                placeholder="Monthly Salary"
                value={form.salary}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>

            </div>

            <div className="form-actions">

              <button
                type="submit"
                className="primary-btn"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editId !== null
                    ? 'Update Employee'
                    : 'Save Employee'}
              </button>

              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel
              </button>

            </div>
          </form>
        )}

        <div className="table-responsive">

          <table className="table employee-table">

            <thead>
              <tr>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>PHONE</th>
                <th>DEPARTMENT</th>
                <th>DESIGNATION</th>
                <th>SALARY</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (
                <tr>
                  <td colSpan="8" className="text-center py-4">
                    Loading employees...
                  </td>
                </tr>
              ) : (
                <>
                  {filteredEmployees.map((emp) => (
                    <tr key={emp._id}>

                      <td><strong>{emp.name}</strong></td>
                      <td>{emp.email}</td>
                      <td>{emp.phone}</td>
                      <td>{emp.department}</td>
                      <td>{emp.designation}</td>

                      <td>
                        ₹{Number(emp.salary).toLocaleString('en-IN')}
                      </td>

                      <td>
                        <span className={
                          emp.status === 'Active'
                            ? 'status-active'
                            : 'status-leave'
                        }>
                          {emp.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="action-btn edit-btn"
                          onClick={() => handleEdit(emp)}
                          type="button"
                        >
                          <FaEdit />
                        </button>

                        <button
                          className="action-btn delete-btn"
                          onClick={() => handleDelete(emp._id)}
                          disabled={deletingId === emp._id}
                          type="button"
                        >
                          {deletingId === emp._id ? '...' : <FaTrash />}
                        </button>
                      </td>

                    </tr>
                  ))}

                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td colSpan="8" className="text-center py-4">
                        No employees found. Click Add Employee to create one.
                      </td>
                    </tr>
                  )}
                </>
              )}

            </tbody>
          </table>

        </div>
      </div>
    </div>
  );
}

export default Employees;