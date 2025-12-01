'use client';

import { useEffect, useState } from 'react';
import PostForm from '@/components/PostForm';
import api from '@/services/api';
import { useParams } from 'next/navigation';

/**
 * Page component for editing an existing blog post.
 *
 * @remarks
 * Fetches the post data based on the ID from the URL parameters and renders
 * the `PostForm` component in edit mode with the fetched data.
 *
 * @returns The rendered Edit Post page.
 */
export default function EditPostPage() {
    const { id } = useParams();
    const [post, setPost] = useState(null);

    useEffect(() => {
        /**
         * Fetches the post details by ID.
         *
         * @remarks
         * Assumes the backend provides an endpoint to fetch a post by its ID.
         */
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
