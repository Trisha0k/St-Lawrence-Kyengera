import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';

function GalleryManagement() {
    const [images, setImages] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ caption: '', image: null });
    const navigate = useNavigate();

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
        data.append('image', formData.image);

        try {
            await api.post('/admin/gallery', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            fetchImages();
            resetForm();
        } catch (error) {
            alert(error.response?.data?.message || 'Upload failed');
        }
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this image?')) {
            try {
                await api.delete(`/admin/gallery/${id}`);
                fetchImages();
            } catch (error) {
                alert('Delete failed');
            }
        }
    };

    const resetForm = () => {
        setFormData({ caption: '', image: null });
        setShowForm(false);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-blue-600 text-white p-4">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Gallery Management</h1>
                    <button onClick={() => navigate('/admin/dashboard')} className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-800">
                        Back to Dashboard
                    </button>
                </div>
            </nav>

            <div className="container mx-auto p-6">
                <button onClick={() => setShowForm(!showForm)} className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 mb-6">
                    {showForm ? 'Cancel' : 'Upload Image'}
                </button>

                {showForm && (
                    <div className="bg-white p-6 rounded-lg shadow mb-6">
                        <h2 className="text-2xl font-bold mb-4">Upload Image</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input name="caption" placeholder="Caption (optional)" value={formData.caption} onChange={(e) => setFormData({...formData, caption: e.target.value})} className="border p-2 rounded w-full" />
                            <input type="file" name="image" onChange={(e) => setFormData({...formData, image: e.target.files[0]})} accept="image/*" required className="border p-2 rounded w-full" />
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                                Upload Image
                            </button>
                        </form>
                    </div>
                )}

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-2xl font-bold mb-4">Gallery Images</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {images.map((image) => (
                            <div key={image.id} className="relative group">
                                <img src={`/storage/${image.image_path}`} alt={image.caption} className="w-full h-48 object-cover rounded" />
                                {image.caption && <p className="text-sm text-center mt-1">{image.caption}</p>}
                                <button onClick={() => handleDelete(image.id)} className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GalleryManagement;
