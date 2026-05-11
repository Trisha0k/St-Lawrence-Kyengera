import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api/axios';
import { useToast } from '../../contexts/ToastContext';

function Students() {
    const [students, setStudents] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '', student_id: '', class: '', section: '', date_of_birth: '', gender: '',
        parent_name: '', parent_phone: '', parent_email: '', address: '', admission_date: '', photo: null
    });
    const [photoPreview, setPhotoPreview] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const { addToast } = useToast();

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await api.get('/admin/students');
            setStudents(response.data);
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
                await api.put(`/admin/students/${editingId}`, data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            } else {
                await api.post('/admin/students', data, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
            }
            fetchStudents();
            resetForm();
            addToast(`Student ${editingId ? 'updated' : 'added'} successfully`, 'success');
        } catch (error) {
            addToast(error.response?.data?.message || 'Operation failed', 'error');
        }
    };

    const handleEdit = (student) => {
        setEditingId(student.id);
        setPhotoPreview(null);
        setFormData({
            name: student.name,
            student_id: student.student_id,
            class: student.class,
            section: student.section || '',
            date_of_birth: student.date_of_birth,
            gender: student.gender,
            parent_name: student.parent_name,
            parent_phone: student.parent_phone,
            parent_email: student.parent_email || '',
            address: student.address,
            admission_date: student.admission_date,
            photo: null
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this student?')) {
            try {
                await api.delete(`/admin/students/${id}`);
                fetchStudents();
                addToast('Student deleted successfully', 'success');
            } catch (error) {
                addToast('Delete failed', 'error');
            }
        }
    };

    const resetForm = () => {
        setFormData({
            name: '', student_id: '', class: '', section: '', date_of_birth: '', gender: '',
            parent_name: '', parent_phone: '', parent_email: '', address: '', admission_date: '', photo: null
        });
        setPhotoPreview(null);
        setEditingId(null);
        setShowForm(false);
    };

    // Pagination calculations
    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.student_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.class.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.parent_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.parent_phone.includes(searchQuery)
    );

    const totalItems = filteredStudents.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedStudents = filteredStudents.slice(startIndex, startIndex + itemsPerPage);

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
                    <i className="fas fa-user-graduate me-2"></i> Student Management
                </h2>

                <div className="d-flex justify-content-between align-items-center mb-4">
                    <button 
                        onClick={() => setShowForm(!showForm)} 
                        className="btn btn-success"
                    >
                        <i className={`fas fa-${showForm ? 'times' : 'plus'} me-2`}></i>
                        {showForm ? 'Cancel' : 'Add Student'}
                    </button>

                    <div className="input-group" style={{ width: '300px' }}>
                        <span className="input-group-text">
                            <i className="fas fa-search"></i>
                        </span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search students..."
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
                                {editingId ? 'Edit' : 'Add'} Student
                            </h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Full Name *</label>
                                        <input name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="form-control" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Student ID *</label>
                                        <input name="student_id" value={formData.student_id} onChange={(e) => setFormData({...formData, student_id: e.target.value})} required className="form-control" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Class *</label>
                                        <input name="class" value={formData.class} onChange={(e) => setFormData({...formData, class: e.target.value})} required className="form-control" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Section</label>
                                        <input name="section" value={formData.section} onChange={(e) => setFormData({...formData, section: e.target.value})} className="form-control" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Date of Birth *</label>
                                        <input type="date" name="date_of_birth" value={formData.date_of_birth} onChange={(e) => setFormData({...formData, date_of_birth: e.target.value})} required className="form-control" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Gender *</label>
                                        <select name="gender" value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value})} required className="form-select">
                                            <option value="">Select Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Parent Name *</label>
                                        <input name="parent_name" value={formData.parent_name} onChange={(e) => setFormData({...formData, parent_name: e.target.value})} required className="form-control" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Parent Phone *</label>
                                        <input name="parent_phone" value={formData.parent_phone} onChange={(e) => setFormData({...formData, parent_phone: e.target.value})} required className="form-control" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Parent Email</label>
                                        <input type="email" name="parent_email" value={formData.parent_email} onChange={(e) => setFormData({...formData, parent_email: e.target.value})} className="form-control" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Admission Date *</label>
                                        <input type="date" name="admission_date" value={formData.admission_date} onChange={(e) => setFormData({...formData, admission_date: e.target.value})} required className="form-control" />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Address *</label>
                                        <textarea name="address" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} required className="form-control" rows="2"></textarea>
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
                                    {editingId ? 'Update' : 'Add'} Student
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                <div className="card shadow-sm">
                    <div className="card-header bg-brown text-white">
                        <h5 className="mb-0">
                            <i className="fas fa-list me-2"></i>
                            Students List
                        </h5>
                    </div>
                    <div className="card-body">
                        <div className="table-responsive">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Student ID</th>
                                        <th>Name</th>
                                        <th>Class</th>
                                        <th>Parent</th>
                                        <th>Phone</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedStudents.length > 0 ? (
                                        paginatedStudents.map((student) => (
                                            <tr key={student.id}>
                                                <td>{student.student_id}</td>
                                                <td>{student.name}</td>
                                                <td>{student.class}</td>
                                                <td>{student.parent_name}</td>
                                                <td>{student.parent_phone}</td>
                                                <td>
                                                    <button onClick={() => handleEdit(student)} className="btn btn-sm btn-warning me-2">
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button onClick={() => handleDelete(student.id)} className="btn btn-sm btn-danger">
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="text-center text-muted py-4">
                                                No students found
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
                                    Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} students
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

export default Students;
