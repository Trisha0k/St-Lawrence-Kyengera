import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api/axios';
import { useToast } from '../../contexts/ToastContext';

function Messages() {
    const [messages, setMessages] = useState([]);
    const [selectedMessage, setSelectedMessage] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const { addToast } = useToast();

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await api.get('/admin/messages');
            setMessages(response.data);
        } catch (error) {
            if (error.response?.status === 401) navigate('/admin/login');
        }
    };

    // Filter messages based on search
    const filteredMessages = messages.filter(message =>
        message.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        message.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        message.user_message.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalItems = filteredMessages.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedMessages = filteredMessages.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this message?')) {
            try {
                await api.delete(`/admin/messages/${id}`);
                fetchMessages();
                setSelectedMessage(null);
                addToast('Message deleted successfully', 'success');
            } catch (error) {
                addToast('Delete failed', 'error');
            }
        }
    };

    return (
        <AdminLayout>
            <div className="container-fluid px-4">
                <h2 className="my-4 d-flex align-items-center">
                    <i className="fas fa-envelope me-2"></i> Messages
                </h2>

                <div className="row">
                    <div className="col-lg-4">
                        <div className="card shadow-sm">
                            <div className="card-header bg-brown text-white">
                                <h5 className="mb-0">
                                    <i className="fas fa-inbox me-2"></i>
                                    Inbox ({messages.length})
                                </h5>
                            </div>
                            {/* Search Bar */}
                            <div className="p-2 border-bottom">
                                <div className="input-group input-group-sm">
                                    <span className="input-group-text">
                                        <i className="fas fa-search"></i>
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Search messages..."
                                        value={searchQuery}
                                        onChange={(e) => {
                                            setSearchQuery(e.target.value);
                                            setCurrentPage(1);
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="card-body p-0">
                                <div className="list-group list-group-flush">
                                    {paginatedMessages.length > 0 ? (
                                        paginatedMessages.map((message) => (
                                            <button
                                                key={message.id}
                                                className={`list-group-item list-group-item-action ${selectedMessage?.id === message.id ? 'active' : ''}`}
                                                onClick={() => setSelectedMessage(message)}
                                            >
                                                <div className="d-flex w-100 justify-content-between">
                                                    <h6 className="mb-1">{message.full_name}</h6>
                                                    <small>{new Date(message.created_at).toLocaleDateString()}</small>
                                                </div>
                                                <p className="mb-1 text-truncate">{message.user_message}</p>
                                                <small>{message.email}</small>
                                            </button>
                                        ))
                                    ) : (
                                        <div className="p-4 text-center text-muted">
                                            No messages yet
                                        </div>
                                    )}
                                </div>
                                </div>
                            </div>
                            {/* Pagination Controls */}
                            {totalPages > 1 && (
                                <div className="p-3 border-top">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="text-muted small">
                                            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} messages
                                        </div>
                                        <div className="d-flex align-items-center gap-2">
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
                                                        Prev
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
                                </div>
                            )}
                        </div>

                    <div className="col-lg-8">
                        {selectedMessage ? (
                            <div className="card shadow-sm">
                                <div className="card-header bg-brown text-white d-flex justify-content-between align-items-center">
                                    <h5 className="mb-0">
                                        <i className="fas fa-envelope-open me-2"></i>
                                        Message Details
                                    </h5>
                                    <button
                                        onClick={() => handleDelete(selectedMessage.id)}
                                        className="btn btn-sm btn-danger"
                                    >
                                        <i className="fas fa-trash me-1"></i> Delete
                                    </button>
                                </div>
                                <div className="card-body">
                                    <div className="mb-3">
                                        <strong>From:</strong> {selectedMessage.full_name}
                                    </div>
                                    <div className="mb-3">
                                        <strong>Email:</strong> {selectedMessage.email}
                                    </div>
                                    <div className="mb-3">
                                        <strong>Phone:</strong> {selectedMessage.phone_number}
                                    </div>
                                    <div className="mb-3">
                                        <strong>Date:</strong> {new Date(selectedMessage.created_at).toLocaleString()}
                                    </div>
                                    <hr />
                                    <div>
                                        <strong>Message:</strong>
                                        <p className="mt-2">{selectedMessage.user_message}</p>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="card shadow-sm">
                                <div className="card-body text-center py-5">
                                    <i className="fas fa-envelope fa-3x text-muted mb-3"></i>
                                    <p className="text-muted">Select a message to view details</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default Messages;
