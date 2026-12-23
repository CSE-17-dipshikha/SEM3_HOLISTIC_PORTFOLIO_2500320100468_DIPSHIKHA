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
  const [sortBy, setSortBy] = useState('name-asc');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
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

  // Load employees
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

  // Unique departments
  const departments = [
    ...new Set(
      employees.map((emp) => emp.department).filter(Boolean)
    )
  ].sort();

  // Handle form changes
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

  // Search and filters
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      `${emp.name} ${emp.email} ${emp.department} ${emp.designation}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesDepartment =
      selectedDepartment === 'All' ||
      emp.department === selectedDepartment;

    const matchesStatus =
      selectedStatus === 'All' ||
      emp.status === selectedStatus;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  // Sort employees
  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    switch (sortBy) {
      case 'name-desc':
        return b.name.localeCompare(a.name);

      case 'salary-low':
        return Number(a.salary) - Number(b.salary);

      case 'salary-high':
        return Number(b.salary) - Number(a.salary);

      default:
        return a.name.localeCompare(b.name);
    }
  });

  return (
    <div className="page employees-page">

      <div className="page-header">
        <h1>Employees</h1>

        <button
          type="button"
          className="primary-btn"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <FaPlus /> Add Employee
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {showForm && (
        <form className="employee-form" onSubmit={handleSubmit}>
          <div className="form-grid">

            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />

            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required />

            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />

            <input name="department" value={form.department} onChange={handleChange} placeholder="Department" required />

            <input name="designation" value={form.designation} onChange={handleChange} placeholder="Designation" required />

            <input name="salary" type="number" value={form.salary} onChange={handleChange} placeholder="Salary" required />

            <select name="status" value={form.status} onChange={handleChange}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn" disabled={saving}>
              {saving ? 'Saving...' : editId !== null ? 'Update Employee' : 'Add Employee'}
            </button>

            <button type="button" className="secondary-btn" onClick={resetForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Search, Department, Status Filter and Sorting */}
      <div className="table-toolbar">

        <div className="search-box">
          <FaSearch />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employees"
          />
        </div>

        {/* Department Filter */}
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
        >
          <option value="All">All Departments</option>

          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>

        {/* Status Filter */}
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        {/* Sorting */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="salary-low">Salary (Low-High)</option>
          <option value="salary-high">Salary (High-Low)</option>
        </select>

        {/* Refresh */}
        <button
          type="button"
          className="icon-btn"
          onClick={loadEmployees}
          title="Refresh"
        >
          <FaSync />
        </button>

      </div>

      {loading ? (
        <p>Loading employees...</p>
      ) : (
        <div className="table-responsive">

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Designation</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sortedEmployees.map((emp) => (
                <tr key={emp._id}>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.department}</td>
                  <td>{emp.designation}</td>
                  <td>{emp.salary}</td>
                  <td>{emp.status}</td>

                  <td>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => handleEdit(emp)}
                      title="Edit"
                    >
                      <FaEdit />
                    </button>

                    <button
                      type="button"
                      className="icon-btn danger"
                      onClick={() => handleDelete(emp._id)}
                      disabled={deletingId === emp._id}
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {sortedEmployees.length === 0 && (
            <p>No employees found.</p>
          )}

        </div>
      )}

    </div>
  );
}

export default Employees;