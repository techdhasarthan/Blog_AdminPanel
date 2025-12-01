'use client';

import { useEffect, useState } from 'react';
import api from '@/services/api';
import { Trash, Check, X } from 'lucide-react';

/**
 * Page component for managing blog comments.
 *
 * @remarks
 * Displays a list of comments and provides actions to approve, reject, or delete them.
 * It fetches the comments from the API on mount and after any action.
 *
 * @returns The rendered Comments management page.
 */
export default function CommentsPage() {
    const [comments, setComments] = useState([]);

    useEffect(() => {
        fetchComments();
    }, []);

    /**
     * Fetches the list of comments from the API.
     */
    const fetchComments = async () => {
        try {
            const { data } = await api.get('/comments');
            setComments(data);
        } catch (error) {
            console.error('Error fetching comments', error);
        }
    };

    /**
     * Updates the status of a comment (e.g., to 'approved' or 'rejected').
     *
     * @param id - The ID of the comment to update.
     * @param status - The new status to apply.
     */
    const handleStatusUpdate = async (id: string, status: string) => {
        try {
            await api.put(`/comments/${id}`, { status });
            fetchComments();
        } catch (error) {
            console.error('Error updating comment status', error);
        }
    };

    /**
     * Deletes a comment after user confirmation.
     *
     * @param id - The ID of the comment to delete.
     */
    const handleDelete = async (id: string) => {
        if (confirm('Are you sure?')) {
            try {
                await api.delete(`/comments/${id}`);
                fetchComments();
            } catch (error) {
                console.error('Error deleting comment', error);
            }
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Comments</h1>
            
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Comment</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Post</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {comments.map((comment: any) => (
                            <tr key={comment._id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{comment.user?.name || comment.guestName}</div>
                                    <div className="text-sm text-gray-500">{comment.user?.email || comment.guestEmail}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-gray-900 max-w-xs truncate">{comment.content}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{comment.post?.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                        comment.status === 'approved' ? 'bg-green-100 text-green-800' :
                                        comment.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {comment.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    {comment.status !== 'approved' && (
                                        <button onClick={() => handleStatusUpdate(comment._id, 'approved')} className="text-green-600 hover:text-green-900 mr-4">
                                            <Check className="w-5 h-5" />
                                        </button>
                                    )}
                                    {comment.status !== 'rejected' && (
                                        <button onClick={() => handleStatusUpdate(comment._id, 'rejected')} className="text-red-600 hover:text-red-900 mr-4">
                                            <X className="w-5 h-5" />
                                        </button>
                                    )}
                                    <button onClick={() => handleDelete(comment._id)} className="text-gray-600 hover:text-gray-900">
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
