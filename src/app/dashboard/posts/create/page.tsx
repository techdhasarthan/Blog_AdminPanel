'use client';

import PostForm from '@/components/PostForm';

/**
 * Page component for creating a new blog post.
 *
 * @remarks
 * Renders the `PostForm` component in creation mode.
 *
 * @returns The rendered Create Post page.
 */
export default function CreatePostPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Create Post</h1>
            <PostForm />
        </div>
    );
}
