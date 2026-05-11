import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api/axios';

function AdmissionsManagement() {
    const [admissions, setAdmissions] = useState([]);
    const [selectedAdmission, setSelectedAdmission] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchAdmissions();
    }, []);

    const fetchAdmissions = async () => {
        try {
            const response = await api.get('/admin/admissions');
            setAdmissions(response.data);
        } catch (error) {
            if (error.response?.status === 401) navigate('/admin/login');
        }
    };

    // Filter admissions based on search
    const filteredAdmissions = admissions.filter(admission =>
        `${admission.student_first_name} ${admission.student_last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        admission.class.toLowerCase().includes(searchQuery.toLowerCase()) ||
        admission.parent_first_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        admission.phone.includes(searchQuery) ||
        admission.email.toLowerCase().includes(searchQuery)
    );

    const totalItems = filteredAdmissions.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedAdmissions = filteredAdmissions.slice(startIndex, startIndex + itemsPerPage);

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
                    <i className="fas fa-file-signature me-2"></i> Admissions
                </h2>

                <div className="card shadow-sm">
                    <div className="card-header bg-brown text-white">
                        <h5 className="mb-0">
                            <i className="fas fa-list me-2"></i>
                            Admission Applications ({admissions.length})
                        </h5>
                    </div>
                    <div className="card-body">
                        {/* Search Bar */}
                        <div className="mb-3">
                            <div className="input-group" style={{ maxWidth: '400px' }}>
                                <span className="input-group-text">
                                    <i className="fas fa-search"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search applications..."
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
                        <div className="table-responsive">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Student Name</th>
                                        <th>Class</th>
                                        <th>School</th>
                                        <th>Parent Name</th>
                                        <th>Phone</th>
                                        <th>Email</th>
                                        <th>Date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginatedAdmissions.length > 0 ? (
                                        paginatedAdmissions.map((admission) => (
                                            <tr key={admission.id}>
                                                <td>{admission.student_first_name} {admission.student_last_name}</td>
                                                <td><span className="badge bg-brown">{admission.class}</span></td>
                                                <td>{admission.school}</td>
                                                <td>{admission.parent_first_name} {admission.parent_last_name}</td>
                                                <td>{admission.phone}</td>
                                                <td>{admission.email}</td>
                                                <td>{new Date(admission.created_at).toLocaleDateString()}</td>
                                                <td>
                                                    <button
                                                        onClick={() => setSelectedAdmission(admission)}
                                                        className="btn btn-sm btn-primary"
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#admissionModal"
                                                    >
                                                        <i className="fas fa-eye"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="8" className="text-center text-muted py-4">
                                                No admission applications yet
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
                                    Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} applications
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
                                        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                                            let pageNum;
                                            if (totalPages <= 5) {
                                                pageNum = i + 1;
                                            } else if (currentPage <= 3) {
                                                pageNum = i + 1;
                                            } else if (currentPage >= totalPages - 2) {
                                                pageNum = totalPages - 4 + i;
                                            } else {
                                                pageNum = currentPage - 2 + i;
                                            }
                                            return (
                                                <li key={pageNum} className={`page-item ${currentPage === pageNum ? 'active' : ''}`}>
                                                    <button className="page-link" onClick={() => handlePageChange(pageNum)}>
                                                        {pageNum}
                                                    </button>
                                                </li>
                                            );
                                        })}
                                        <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                                            <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                                                Next
                                            </button>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                        )}
                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                                <div className="text-muted small">
                                    Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} applications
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

                {/* Modal for viewing admission details */}
                {selectedAdmission && (
                    <div className="modal fade" id="admissionModal" tabIndex="-1">
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">
                                <div className="modal-header bg-brown text-white">
                                    <h5 className="modal-title">Admission Details</h5>
                                    <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                                </div>
                                <div className="modal-body">
                                    <h6 className="text-brown">Student Information</h6>
                                    <div className="row mb-3">
                                        <div className="col-md-6">
                                            <strong>Name:</strong> {selectedAdmission.student_first_name} {selectedAdmission.student_last_name}
                                        </div>
                                        <div className="col-md-6">
                                            <strong>DOB:</strong> {selectedAdmission.dob}
                                        </div>
                                        <div className="col-md-6">
                                            <strong>Gender:</strong> {selectedAdmission.gender}
                                        </div>
                                        <div className="col-md-6">
                                            <strong>Religion:</strong> {selectedAdmission.religion}
                                        </div>
                                        <div className="col-md-6">
                                            <strong>Class:</strong> {selectedAdmission.class}
                                        </div>
                                        <div className="col-md-6">
                                            <strong>School:</strong> {selectedAdmission.school}
                                        </div>
                                    </div>

                                    <h6 className="text-brown mt-4">Parent Information</h6>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <strong>Name:</strong> {selectedAdmission.parent_first_name} {selectedAdmission.parent_last_name}
                                        </div>
                                        <div className="col-md-6">
                                            <strong>Phone:</strong> {selectedAdmission.phone}
                                        </div>
                                        <div className="col-md-6">
                                            <strong>Email:</strong> {selectedAdmission.email}
                                        </div>
                                        <div className="col-md-6">
                                            <strong>NIN:</strong> {selectedAdmission.nin}
                                        </div>
                                        <div className="col-12">
                                            <strong>Address:</strong> {selectedAdmission.address}
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}

export default AdmissionsManagement;
