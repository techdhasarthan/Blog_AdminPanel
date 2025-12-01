'use client';

import { useEffect, useState } from 'react';
import api from '@/services/api';
import Link from 'next/link';
import { Edit, Trash, Plus } from 'lucide-react';

/**
 * Page component for managing blog posts.
 *
 * @remarks
 * Displays a list of posts with their details (title, author, category, status).
 * Provides options to create a new post, edit an existing one, or delete a post.
 *
 * @returns The rendered Posts management page.
 */
export default function PostsPage() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetchPosts();
    }, []);

    /**
     * Fetches the list of posts from the API.
     */
    const fetchPosts = async () => {
        try {
            const { data } = await api.get('/posts');
            setPosts(data.posts);
        } catch (error) {
            console.error('Error fetching posts', error);
        }
    };

    /**
     * Deletes a post after user confirmation.
     *
     * @param id - The ID of the post to delete.
     */
    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this post?')) {
            try {
                await api.delete(`/posts/${id}`);
                fetchPosts();
            } catch (error) {
                console.error('Error deleting post', error);
            }
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Posts</h1>
                <Link
                    href="/dashboard/posts/create"
                    className="bg-blue-600 text-white px-4 py-2 rounded flex items-center hover:bg-blue-700"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Post
                </Link>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Author</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {posts.map((post: any) => (
                            <tr key={post._id}>
                                <td className="px-6 py-4 whitespace-nowrap">{post.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{post.author?.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{post.category?.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                        post.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {post.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <Link href={`/dashboard/posts/${post._id}`} className="text-indigo-600 hover:text-indigo-900 mr-4">
                                        <Edit className="w-5 h-5" />
                                    </Link>
                                    <button onClick={() => handleDelete(post._id)} className="text-red-600 hover:text-red-900">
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
