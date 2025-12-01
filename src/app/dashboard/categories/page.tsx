'use client';

import { useEffect, useState } from 'react';
import api from '@/services/api';
import { Edit, Trash, Plus } from 'lucide-react';

/**
 * Page component for managing blog categories.
 *
 * @remarks
 * Allows administrators to list, create, edit, and delete categories.
 * It maintains a list of categories and a form state for adding/updating entries.
 *
 * @returns The rendered Categories management page.
 */
export default function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [name, setName] = useState('');
    const [slug, setSlug] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    /**
     * Fetches the list of categories from the API.
     */
    const fetchCategories = async () => {
        try {
            const { data } = await api.get('/categories');
            setCategories(data);
        } catch (error) {
            console.error('Error fetching categories', error);
        }
    };

    /**
     * Handles the form submission to create or update a category.
     *
     * @param e - The form submission event.
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/categories/${editingId}`, { name, slug });
            } else {
                await api.post('/categories', { name, slug });
            }
            setName('');
            setSlug('');
            setEditingId(null);
            fetchCategories();
        } catch (error) {
            console.error('Error saving category', error);
        }
    };

    /**
     * Prepares the form for editing a specific category.
     *
     * @param category - The category object to be edited.
     */
    const handleEdit = (category: any) => {
        setName(category.name);
        setSlug(category.slug);
        setEditingId(category._id);
    };

    /**
     * Deletes a category after user confirmation.
     *
     * @param id - The ID of the category to delete.
     */
    const handleDelete = async (id: string) => {
        if (confirm('Are you sure?')) {
            try {
                await api.delete(`/categories/${id}`);
                fetchCategories();
            } catch (error) {
                console.error('Error deleting category', error);
            }
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Categories</h1>
            
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Category' : 'Add Category'}</h2>
                <form onSubmit={handleSubmit} className="flex gap-4">
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => {
                            setName(e.target.value);
                            if (!editingId) setSlug(e.target.value.toLowerCase().replace(/ /g, '-'));
                        }}
                        className="flex-1 p-2 border rounded"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Slug"
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        className="flex-1 p-2 border rounded"
                        required
                    />
                    <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
                        {editingId ? 'Update' : 'Add'}
                    </button>
                    {editingId && (
                        <button
                            type="button"
                            onClick={() => {
                                setName('');
                                setSlug('');
                                setEditingId(null);
                            }}
                            className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600"
                        >
                            Cancel
                        </button>
                    )}
                </form>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slug</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {categories.map((category: any) => (
                            <tr key={category._id}>
                                <td className="px-6 py-4 whitespace-nowrap">{category.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{category.slug}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button onClick={() => handleEdit(category)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                                        <Edit className="w-5 h-5" />
                                    </button>
                                    <button onClick={() => handleDelete(category._id)} className="text-red-600 hover:text-red-900">
                                        <Trash className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
