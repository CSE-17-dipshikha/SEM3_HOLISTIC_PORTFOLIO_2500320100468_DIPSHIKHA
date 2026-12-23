import { useEffect, useState } from 'react';
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaSync,
  FaDownload,
  FaEye,
  FaTimes,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';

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
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    salary: '',
    status: 'Active'
  });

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

  const formatSalary = (salary) => {
    return Number(salary || 0).toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    });
  };

  const departments = [
    ...new Set(employees.map((emp) => emp.department).filter(Boolean))
  ].sort();

  const totalCount = employees.length;
  const activeCount = employees.filter((emp) => emp.status === 'Active').length;
  const inactiveCount = employees.filter((emp) => emp.status === 'Inactive').length;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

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
      setCurrentPage(1);
      resetForm();
    } catch (err) {
      setError(err.message || 'Unable to save employee');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (emp) => {
    setForm({
      name: emp.name || '',
      email: emp.email || '',
      phone: emp.phone || '',
      department: emp.department || '',
      designation: emp.designation || '',
      salary: emp.salary ?? '',
      status: emp.status || 'Active'
    });

    setEditId(emp._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        setDeletingId(id);
        setError('');
        await deleteEmployee(id);
        await loadEmployees();
        setSelectedEmployee(null);
      } catch (err) {
        setError(err.message || 'Unable to delete employee');
      } finally {
        setDeletingId(null);
      }
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      `${emp.name} ${emp.email} ${emp.department} ${emp.designation}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesDepartment =
      selectedDepartment === 'All' || emp.department === selectedDepartment;

    const matchesStatus =
      selectedStatus === 'All' || emp.status === selectedStatus;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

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

  const totalPages = Math.ceil(sortedEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, sortedEmployees.length);

  const currentEmployees = sortedEmployees.slice(startIndex, endIndex);

  const changePage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages || 1)));
  };

  const handleExportCSV = () => {
    if (sortedEmployees.length === 0) {
      alert('No employees available to export!');
      return;
    }

    const headers = [
      'Name', 'Email', 'Phone', 'Department',
      'Designation', 'Salary', 'Status'
    ];

    const rows = sortedEmployees.map((emp) => [
      emp.name,
      emp.email,
      emp.phone,
      emp.department,
      emp.designation,
      emp.salary,
      emp.status
    ]);

    const escapeCSV = (value) => {
      const text = String(value ?? '');
      return `"${text.replace(/"/g, '""')}"`;
    };

    const csvContent = [
      headers.map(escapeCSV).join(','),
      ...rows.map((row) => row.map(escapeCSV).join(','))
    ].join('\n');

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `employees_${new Date().toISOString().slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleDepartmentFilter = (value) => {
    setSelectedDepartment(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (value) => {
    setSelectedStatus(value);
    setCurrentPage(1);
  };

  const handleSort = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const handleItemsPerPage = (value) => {
    setItemsPerPage(Number(value));
    setCurrentPage(1);
  };

  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    } else if (totalPages === 0 && currentPage !== 1) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  // Status Badge
  const StatusBadge = ({ status }) => (
    <span className={`employee-status-badge ${status === 'Active' ? 'active' : 'inactive'}`}>
      <span className="status-dot"></span>
      {status || 'Inactive'}
    </span>
  );

  // Department Badge
  const DepartmentBadge = ({ department }) => {
    const departmentName = (department || 'Other').trim();
    const normalized = departmentName.toLowerCase();

    const departmentColors = {
      hr: 'hr',
      it: 'it',
      finance: 'finance',
      marketing: 'marketing',
      sales: 'sales',
      development: 'development',
      engineering: 'engineering',
      operations: 'operations'
    };

    const badgeClass = departmentColors[normalized] || 'other';

    return (
      <span className={`department-badge ${badgeClass}`}>
        {departmentName}
      </span>
    );
  };

  return (
    <div className="page employees-page">

      <div className="page-header">
        <h1>Employees</h1>

        <div className="d-flex gap-2 flex-wrap">
          <button
            type="button"
            className="secondary-btn"
            onClick={handleExportCSV}
          >
            <FaDownload /> Export CSV
          </button>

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
      </div>

      {error && (
        <div className="alert alert-error">{error}</div>
      )}

      {/* Summary Cards */}
      <div className="employee-summary">
        <div className="summary-box">
          <h3>{totalCount}</h3>
          <p>Total Employees</p>
        </div>

        <div className="summary-box active">
          <h3>{activeCount}</h3>
          <p>Active Employees</p>
        </div>

        <div className="summary-box inactive">
          <h3>{inactiveCount}</h3>
          <p>Inactive Employees</p>
        </div>
      </div>

      {/* Employee Form */}
      {showForm && (
        <form className="employee-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" required />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required />
            <input name="department" value={form.department} onChange={handleChange} placeholder="Department" required />
            <input name="designation" value={form.designation} onChange={handleChange} placeholder="Designation" required />
            <input name="salary" type="number" min="0" value={form.salary} onChange={handleChange} placeholder="Salary" required />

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

      {/* Search and Filters */}
      <div className="table-toolbar">
        <div className="search-box">
          <FaSearch />
          <input
            type="search"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search employees"
          />
        </div>

        <select
          value={selectedDepartment}
          onChange={(e) => handleDepartmentFilter(e.target.value)}
        >
          <option value="All">All Departments</option>
          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => handleStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        <select value={sortBy} onChange={(e) => handleSort(e.target.value)}>
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="salary-low">Salary (Low-High)</option>
          <option value="salary-high">Salary (High-Low)</option>
        </select>

        <button
          type="button"
          className="icon-btn"
          onClick={loadEmployees}
          title="Refresh"
        >
          <FaSync />
        </button>
      </div>

      {/* Employee Table */}
      {loading ? (
        <p>Loading employees...</p>
      ) : (
        <>
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>S.No.</th>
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
                {currentEmployees.map((emp, index) => (
                  <tr key={emp._id}>
                    <td>{startIndex + index + 1}</td>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>

                    <td>
                      <DepartmentBadge department={emp.department} />
                    </td>

                    <td>{emp.designation}</td>
                    <td>{formatSalary(emp.salary)}</td>

                    <td>
                      <StatusBadge status={emp.status} />
                    </td>

                    <td>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => setSelectedEmployee(emp)}
                        title="View Profile"
                      >
                        <FaEye />
                      </button>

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

          {/* Pagination */}
          {sortedEmployees.length > 0 && (
            <div className="pagination-container">

              <div className="pagination-info">
                Showing <strong>{startIndex + 1}</strong> to{' '}
                <strong>{endIndex}</strong> of{' '}
                <strong>{sortedEmployees.length}</strong> employees
              </div>

              <div className="pagination-size">
                <label htmlFor="itemsPerPage">Rows per page:</label>

                <select
                  id="itemsPerPage"
                  value={itemsPerPage}
                  onChange={(e) => handleItemsPerPage(e.target.value)}
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="20">20</option>
                </select>
              </div>

              <div className="pagination-buttons">
                <button
                  type="button"
                  className="pagination-btn"
                  onClick={() => changePage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <FaChevronLeft /> Previous
                </button>

                <span className="page-number">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  className="pagination-btn"
                  onClick={() => changePage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next <FaChevronRight />
                </button>
              </div>

            </div>
          )}
        </>
      )}

      {/* Employee Profile Modal */}
      {selectedEmployee && (
        <div
          className="employee-modal-overlay"
          onClick={() => setSelectedEmployee(null)}
        >
          <div
            className="employee-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="employee-modal-header">
              <h2>Employee Profile</h2>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedEmployee(null)}
                title="Close"
              >
                <FaTimes />
              </button>
            </div>

            <div className="employee-profile-content">
              <div className="employee-avatar">
                {selectedEmployee.name?.charAt(0).toUpperCase()}
              </div>

              <h3>{selectedEmployee.name}</h3>
              <p>{selectedEmployee.designation}</p>

              <StatusBadge status={selectedEmployee.status} />

              <div className="profile-details">
                <div>
                  <span>Email</span>
                  <strong>{selectedEmployee.email || 'N/A'}</strong>
                </div>

                <div>
                  <span>Phone</span>
                  <strong>{selectedEmployee.phone || 'N/A'}</strong>
                </div>

                <div>
                  <span>Department</span>
                  <strong>
                    <DepartmentBadge department={selectedEmployee.department} />
                  </strong>
                </div>

                <div>
                  <span>Designation</span>
                  <strong>{selectedEmployee.designation || 'N/A'}</strong>
                </div>

                <div>
                  <span>Salary</span>
                  <strong>{formatSalary(selectedEmployee.salary)}</strong>
                </div>
              </div>
            </div>

            <div className="employee-modal-footer">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setSelectedEmployee(null)}
              >
                Close
              </button>

              <button
                type="button"
                className="primary-btn"
                onClick={() => {
                  handleEdit(selectedEmployee);
                  setSelectedEmployee(null);
                }}
              >
                <FaEdit /> Edit Profile
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Employees;