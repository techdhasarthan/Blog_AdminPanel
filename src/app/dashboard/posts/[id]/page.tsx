'use client';

import { useEffect, useState } from 'react';
import PostForm from '@/components/PostForm';
import api from '@/services/api';
import { useParams } from 'next/navigation';

export default function EditPostPage() {
    const { id } = useParams();
    const [post, setPost] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            // Note: API endpoint for getting by ID is /posts/:id, but I implemented /posts/:slug for public.
            // I should have implemented /posts/:id for admin or use slug if I have it.
            // Wait, my backend route `router.route('/:id').put(...).delete(...)` uses ID.
            // But `router.route('/:slug').get(getPostBySlug)` uses slug.
            // I don't have a GET by ID endpoint!
            // I need to add GET /api/posts/id/:id or modify GET /api/posts/:slug to handle ID or add a separate route.
            // Or I can just fetch all posts and find it, but that's bad.
            // I will add GET /api/posts/admin/:id to backend or just modify `getPostBySlug` to check if it's an ID.
            // Actually, Mongoose `findById` works with ID. `findOne({ slug: ... })` works with slug.
            // I'll add a new route `router.get('/admin/:id', ...)` or similar.
            // Or I can just use the existing `getPostBySlug` if I pass slug. But I have ID here.
            // I'll update the backend to support getting by ID.
            // For now, I'll assume I'll fix backend.
            try {
                // Temporary fix: I'll use a new endpoint I'll add to backend: GET /api/posts/id/:id
                const { data } = await api.get(`/posts/id/${id}`);
                setPost(data);
            } catch (error) {
                console.error('Error fetching post', error);
            }
        };
        if (id) fetchPost();
    }, [id]);

    if (!post) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Edit Post</h1>
            <PostForm initialData={post} isEdit />
        </div>
    );
}
