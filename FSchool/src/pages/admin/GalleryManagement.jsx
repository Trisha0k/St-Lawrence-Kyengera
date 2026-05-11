import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api/axios';
import { useToast } from '../../contexts/ToastContext';

function GalleryManagement() {
    const [images, setImages] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ caption: '', category: '', image: null });
    const [imagePreview, setImagePreview] = useState(null);
    const navigate = useNavigate();
    const { addToast } = useToast();

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const response = await api.get('/gallery');
            setImages(response.data);
        } catch (error) {
            console.error('Failed to fetch images', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('caption', formData.caption);
        data.append('category', formData.category);
        data.append('image', formData.image);

        try {
            await api.post('/admin/gallery', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            fetchImages();
            resetForm();
            addToast('Image uploaded successfully', 'success');
        } catch (error) {
            addToast(error.response?.data?.message || 'Upload failed', 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this image?')) {
            try {
                await api.delete(`/admin/gallery/${id}`);
                fetchImages();
                addToast('Image deleted successfully', 'success');
            } catch (error) {
                addToast('Delete failed', 'error');
            }
        }
    };

    const resetForm = () => {
        setFormData({ caption: '', category: '', image: null });
        setImagePreview(null);
        setShowForm(false);
    };

    return (
        <AdminLayout>
            <div className="container-fluid px-4">
                <h2 className="my-4 d-flex align-items-center">
                    <i className="fas fa-images me-2"></i> Gallery Management
                </h2>

                <button 
                    onClick={() => setShowForm(!showForm)} 
                    className="btn btn-success mb-4"
                >
                    <i className={`fas fa-${showForm ? 'times' : 'plus'} me-2`}></i>
                    {showForm ? 'Cancel' : 'Upload Image'}
                </button>

                {showForm && (
                    <div className="card shadow-sm mb-4">
                        <div className="card-header bg-brown text-white">
                            <h5 className="mb-0">
                                <i className="fas fa-upload me-2"></i>
                                Upload Image
                            </h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Caption</label>
                                        <input 
                                            name="caption" 
                                            placeholder="Caption (optional)" 
                                            value={formData.caption} 
                                            onChange={(e) => setFormData({...formData, caption: e.target.value})} 
                                            className="form-control" 
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Category</label>
                                        <select 
                                            name="category" 
                                            value={formData.category} 
                                            onChange={(e) => setFormData({...formData, category: e.target.value})} 
                                            className="form-select"
                                        >
                                            <option value="">Select Category</option>
                                            <option value="co_curricular">Co-Curricular</option>
                                            <option value="nursery">Nursery</option>
                                            <option value="primary">Primary</option>
                                            <option value="school-events">School Events</option>
                                        </select>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Image *</label>
                                        <input 
                                            type="file" 
                                            name="image" 
                                            onChange={(e) => {
                                                const file = e.target.files[0];
                                                setFormData({...formData, image: file});
                                                if (file) {
                                                    const reader = new FileReader();
                                                    reader.onloadend = () => {
                                                        setImagePreview(reader.result);
                                                    };
                                                    reader.readAsDataURL(file);
                                                } else {
                                                    setImagePreview(null);
                                                }
                                            }} 
                                            accept="image/*" 
                                            required 
                                            className="form-control" 
                                        />
                                        {imagePreview && (
                                            <div className="mt-2">
                                                <img 
                                                    src={imagePreview} 
                                                    alt="Preview" 
                                                    className="img-thumbnail preview-img"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary mt-3">
                                    <i className="fas fa-upload me-2"></i>
                                    Upload Image
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                <div className="card shadow-sm">
                    <div className="card-header bg-brown text-white">
                        <h5 className="mb-0">
                            <i className="fas fa-images me-2"></i>
                            Gallery Images ({images.length})
                        </h5>
                    </div>
                    <div className="card-body">
                        {images.length > 0 ? (
                            <div className="row g-3">
                                {images.map((image) => (
                                    <div key={image.id} className="col-md-3 col-sm-6">
                                        <div className="card h-100">
                                            <img 
                                                src={`/storage/${image.image_path}`} 
                                                alt={image.caption} 
                                                className="card-img-top gallery-img" 
                                            />
                                            <div className="card-body">
                                                {image.caption && <p className="card-text small">{image.caption}</p>}
                                                {image.category && <span className="badge bg-brown">{image.category}</span>}
                                            </div>
                                            <div className="card-footer">
                                                <button 
                                                    onClick={() => handleDelete(image.id)} 
                                                    className="btn btn-sm btn-danger w-100"
                                                >
                                                    <i className="fas fa-trash me-1"></i> Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-center text-muted py-4">No images uploaded yet</p>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default GalleryManagement;
