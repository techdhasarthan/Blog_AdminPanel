'use client';

import { useEffect, useState } from 'react';
import api from '@/services/api';
import { Edit, Trash } from 'lucide-react';

/**
 * Page component for managing blog tags.
 *
 * @remarks
 * Allows administrators to list, create, edit, and delete tags.
 * It maintains a list of tags and a form state for adding/updating entries.
 *
 * @returns The rendered Tags management page.
 */
export default function TagsPage() {
    const [tags, setTags] = useState([]);
    const [name, setName] = useState('');
    const [slug, setSlug] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);

    useEffect(() => {
        fetchTags();
    }, []);

    /**
     * Fetches the list of tags from the API.
     */
    const fetchTags = async () => {
        try {
            const { data } = await api.get('/tags');
            setTags(data);
        } catch (error) {
            console.error('Error fetching tags', error);
        }
    };

    /**
     * Handles the form submission to create or update a tag.
     *
     * @param e - The form submission event.
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/tags/${editingId}`, { name, slug });
            } else {
                await api.post('/tags', { name, slug });
            }
            setName('');
            setSlug('');
            setEditingId(null);
            fetchTags();
        } catch (error) {
            console.error('Error saving tag', error);
        }
    };

    /**
     * Prepares the form for editing a specific tag.
     *
     * @param tag - The tag object to be edited.
     */
    const handleEdit = (tag: any) => {
        setName(tag.name);
        setSlug(tag.slug);
        setEditingId(tag._id);
    };

    /**
     * Deletes a tag after user confirmation.
     *
     * @param id - The ID of the tag to delete.
     */
    const handleDelete = async (id: string) => {
        if (confirm('Are you sure?')) {
            try {
                await api.delete(`/tags/${id}`);
                fetchTags();
            } catch (error) {
                console.error('Error deleting tag', error);
            }
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Tags</h1>
            
            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
                <h2 className="text-xl font-bold mb-4">{editingId ? 'Edit Tag' : 'Add Tag'}</h2>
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
                        {tags.map((tag: any) => (
                            <tr key={tag._id}>
                                <td className="px-6 py-4 whitespace-nowrap">{tag.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{tag.slug}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button onClick={() => handleEdit(tag)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                                        <Edit className="w-5 h-5" />
                                    </button>
                                    <button onClick={() => handleDelete(tag._id)} className="text-red-600 hover:text-red-900">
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
