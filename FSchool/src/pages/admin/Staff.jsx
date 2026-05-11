import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api/axios';
import { useToast } from '../../contexts/ToastContext';

function Staff() {
    const [staff, setStaff] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', position: '', department: '', bio: '', date_joined: '', photo: null
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchQuery, setSearchQuery] = useState('');
    const [photoPreview, setPhotoPreview] = useState(null);
    const navigate = useNavigate();
    const { addToast } = useToast();

    useEffect(() => {
        fetchStaff();
    }, []);

    const fetchStaff = async () => {
        try {
            const response = await api.get('/admin/staff');
            setStaff(response.data);
        } catch (error) {
            if (error.response?.status === 401) navigate('/admin/login');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key]) data.append(key, formData[key]);
        });

        try {
            if (editingId) {
                await api.put(`/admin/staff/${editingId}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/admin/staff', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            fetchStaff();
            resetForm();
            addToast(`Staff ${editingId ? 'updated' : 'added'} successfully`, 'success');
        } catch (error) {
            addToast(error.response?.data?.message || 'Operation failed', 'error');
        }
    };

    const handleEdit = (member) => {
        setEditingId(member.id);
        setPhotoPreview(null);
        setFormData({
            name: member.name,
            email: member.email,
            phone: member.phone,
            position: member.position,
            department: member.department,
            bio: member.bio || '',
            date_joined: member.date_joined,
            photo: null
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this staff member?')) {
            try {
                await api.delete(`/admin/staff/${id}`);
                fetchStaff();
                addToast('Staff member deleted successfully', 'success');
            } catch (error) {
                addToast('Delete failed', 'error');
            }
        }
    };

    const resetForm = () => {
        setFormData({ name: '', email: '', phone: '', position: '', department: '', bio: '', date_joined: '', photo: null });
        setPhotoPreview(null);
        setEditingId(null);
        setShowForm(false);
    };

    // Pagination with search
    const filteredStaff = staff.filter(member =>
        member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.phone.includes(searchQuery)
    );

    const totalItems = filteredStaff.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedStaff = filteredStaff.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    return (
        <AdminLayout>
            <div className="container-fluid px-4">
                <h2 className="my-4 d-flex align-items-center">
                    <i className="fas fa-chalkboard-teacher me-2"></i> Staff Management
                </h2>

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <button 
                        onClick={() => setShowForm(!showForm)} 
                        className="btn btn-success"
                    >
                        <i className={`fas fa-${showForm ? 'times' : 'plus'} me-2`}></i>
                        {showForm ? 'Cancel' : 'Add Staff'}
                    </button>

                    <div className="input-group" style={{ width: '300px' }}>
                        <span className="input-group-text">
                            <i className="fas fa-search"></i>
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search staff..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                        {searchQuery && (
                            <button
                                className="btn btn-outline-secondary"
                                type="button"
                                onClick={() => {
                                    setSearchQuery('');
                                    setCurrentPage(1);
                                }}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        )}
                    </div>
                </div>

                {showForm && (
                    <div className="card shadow-sm mb-4">
                        <div className="card-header bg-brown text-white">
                            <h5 className="mb-0">
                                <i className="fas fa-user-plus me-2"></i>
                                {editingId ? 'Edit' : 'Add'} Staff Member
                            </h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Full Name *</label>
                                        <input 
                                            name="name" 
                                            placeholder="Full Name" 
                                            value={formData.name} 
                                            onChange={(e) => setFormData({...formData, name: e.target.value})} 
                                            required 
                                            className="form-control" 
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Email *</label>
                                        <input 
                                            type="email" 
                                            name="email" 
                                            placeholder="Email" 
                                            value={formData.email} 
                                            onChange={(e) => setFormData({...formData, email: e.target.value})} 
                                            required 
                                            className="form-control" 
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Phone *</label>
                                        <input 
                                            name="phone" 
                                            placeholder="Phone" 
                                            value={formData.phone} 
                                            onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                                            required 
                                            className="form-control" 
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Position *</label>
                                        <input 
                                            name="position" 
                                            placeholder="Position" 
                                            value={formData.position} 
                                            onChange={(e) => setFormData({...formData, position: e.target.value})} 
                                            required 
                                            className="form-control" 
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Department *</label>
                                        <input 
                                            name="department" 
                                            placeholder="Department" 
                                            value={formData.department} 
                                            onChange={(e) => setFormData({...formData, department: e.target.value})} 
                                            required 
                                            className="form-control" 
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Date Joined *</label>
                                        <input 
                                            type="date" 
                                            name="date_joined" 
                                            value={formData.date_joined} 
                                            onChange={(e) => setFormData({...formData, date_joined: e.target.value})} 
                                            required 
                                            className="form-control" 
                                        />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Bio</label>
                                        <textarea 
                                            name="bio" 
                                            placeholder="Bio" 
                                            value={formData.bio} 
                                            onChange={(e) => setFormData({...formData, bio: e.target.value})} 
                                            className="form-control" 
                                            rows="3"
                                        ></textarea>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Photo</label>
                                        <input 
                                            type="file" 
                                            name="photo" 
                                            onChange={(e) => {
                                                const file = e.target.files[0];
                                                setFormData({...formData, photo: file});
                                                if (file) {
                                                    const reader = new FileReader();
                                                    reader.onloadend = () => {
                                                        setPhotoPreview(reader.result);
                                                    };
                                                    reader.readAsDataURL(file);
                                                } else {
                                                    setPhotoPreview(null);
                                                }
                                            }} 
                                            accept="image/*" 
                                            className="form-control" 
                                        />
                                        {photoPreview && (
                                            <div className="mt-2">
                                                <img 
                                                    src={photoPreview} 
                                                    alt="Preview" 
                                                    className="img-thumbnail preview-img"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary mt-3">
                                    <i className="fas fa-save me-2"></i>
                                    {editingId ? 'Update' : 'Add'} Staff
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                <div className="card shadow-sm">
                    <div className="card-header bg-brown text-white">
                        <h5 className="mb-0">
                            <i className="fas fa-list me-2"></i>
                            Staff List
                        </h5>
                    </div>
                    <div className="card-body">
                        <div className="table-responsive">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Position</th>
                                        <th>Department</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedStaff.length > 0 ? (
                                        paginatedStaff.map((member) => (
                                            <tr key={member.id}>
                                                <td>{member.name}</td>
                                                <td>{member.position}</td>
                                                <td>{member.department}</td>
                                                <td>{member.email}</td>
                                                <td>{member.phone}</td>
                                                <td>
                                                    <button 
                                                        onClick={() => handleEdit(member)} 
                                                        className="btn btn-sm btn-warning me-2"
                                                    >
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button 
                                                        onClick={() => handleDelete(member.id)} 
                                                        className="btn btn-sm btn-danger"
                                                    >
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="text-center text-muted py-4">
                                                No staff members found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                                <div className="text-muted small">
                                    Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} staff members
                                </div>
                                <div className="d-flex align-items-center gap-2">
                                    <label className="small mb-0">Items per page:</label>
                                    <select
                                        value={itemsPerPage}
                                        onChange={handleItemsPerPageChange}
                                        className="form-select form-select-sm"
                                        style={{ width: '70px' }}
                                    >
                                        <option value={5}>5</option>
                                        <option value={10}>10</option>
                                        <option value={25}>25</option>
                                        <option value={50}>50</option>
                                    </select>
                                </div>
                                <nav>
                                    <ul className="pagination pagination-sm mb-0">
                                        <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                                            <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                                                Previous
                                            </button>
                                        </li>
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                            <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                                                <button className="page-link" onClick={() => handlePageChange(page)}>
                                                    {page}
                                                </button>
                                            </li>
                                        ))}
                                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                            <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                                                Next
                                            </button>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default Staff;
