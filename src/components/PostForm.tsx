'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import api from '@/services/api';
import { useRouter } from 'next/navigation';
import 'react-quill/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

/**
 * Props for the PostForm component.
 */
interface PostFormProps {
    /** The initial data for the post, used when editing an existing post. */
    initialData?: any;
    /** Flag indicating if the form is in edit mode. Defaults to false. */
    isEdit?: boolean;
}

/**
 * Form component for creating and editing blog posts.
 *
 * @remarks
 * This component handles the state for post title, slug, content (using ReactQuill), excerpt,
 * category, tags, status, and feature image. It fetches available categories and tags on mount.
 *
 * @param props - The component props.
 * @param props.initialData - Optional initial data to populate the form.
 * @param props.isEdit - Optional flag to indicate if this is an edit operation.
 * @returns The rendered PostForm component.
 */
const PostForm = ({ initialData, isEdit = false }: PostFormProps) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [slug, setSlug] = useState(initialData?.slug || '');
    const [content, setContent] = useState(initialData?.content || '');
    const [excerpt, setExcerpt] = useState(initialData?.excerpt || '');
    const [category, setCategory] = useState(initialData?.category?._id || '');
    const [tags, setTags] = useState<string[]>(initialData?.tags?.map((t: any) => t._id) || []);
    const [status, setStatus] = useState(initialData?.status || 'draft');
    const [image, setImage] = useState<File | null>(null);
    const [categories, setCategories] = useState([]);
    const [availableTags, setAvailableTags] = useState([]);
    const router = useRouter();

    useEffect(() => {
        /**
         * Fetches categories and tags from the API to populate the form options.
         */
        const fetchData = async () => {
            const [catRes, tagRes] = await Promise.all([
                api.get('/categories'),
                api.get('/tags')
            ]);
            setCategories(catRes.data);
            setAvailableTags(tagRes.data);
        };
        fetchData();
    }, []);

    /**
     * Handles the form submission.
     *
     * @remarks
     * Constructs a FormData object with the post details and sends it to the API.
     * Redirects to the posts dashboard on success.
     *
     * @param e - The form submission event.
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', title);
        formData.append('slug', slug);
        formData.append('content', content);
        formData.append('excerpt', excerpt);
        formData.append('category', category);
        formData.append('tags', JSON.stringify(tags));
        formData.append('status', status);
        if (image) {
            formData.append('featureImage', image);
        }

        try {
            if (isEdit) {
                await api.put(`/posts/${initialData._id}`, formData);
            } else {
                await api.post('/posts', formData);
            }
            router.push('/dashboard/posts');
        } catch (error) {
            console.error('Error saving post', error);
            alert('Failed to save post');
        }
    };

    /**
     * Auto-generates a slug from the title input.
     *
     * @param e - The input change event.
     */
    const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSlug(e.target.value.toLowerCase().replace(/ /g, '-'));
    };

    /**
     * Fills the form with sample data for demonstration or testing purposes.
     */
    const fillSampleData = () => {
        setTitle('The Future of Web Development: What to Expect in 2025');
        setSlug('future-of-web-development-2025');
        setContent(`<h2>Introduction</h2>
<p>The landscape of web development is shifting beneath our feet. As we move further into 2025, several key technologies are transitioning from experimental niches to industry standards.</p>

<h3>1. AI-Driven Development</h3>
<p>Artificial Intelligence is no longer just a buzzword; it's a pair programmer. Tools like GitHub Copilot and Gemini are helping developers write cleaner code faster, automating repetitive tasks and allowing us to focus on complex logic.</p>

<h3>2. The Rise of WebAssembly (Wasm)</h3>
<p>WebAssembly is unlocking high-performance capabilities in the browser. We are seeing more desktop-grade applications—like video editors and 3D rendering tools—running natively on the web without sacrificing speed.</p>

<h3>3. Server-First Frameworks</h3>
<p>Frameworks like Next.js are pushing the boundaries of what's possible with Server Components and Server Actions, blurring the line between frontend and backend to deliver faster, more SEO-friendly experiences.</p>

<blockquote>
  "The web is not done. It's just getting started."
</blockquote>

<p>Stay tuned for more deep dives into these technologies in our upcoming posts!</p>`);
        setExcerpt('Explore the transformative trends shaping the web, from AI-assisted coding to the widespread adoption of WebAssembly and edge computing.');
        // Select first category if available
        if (categories.length > 0) {
            setCategory((categories[0] as any)._id);
        }
        // Select first two tags if available
        if (availableTags.length > 0) {
            setTags(availableTags.slice(0, 2).map((t: any) => t._id));
        }
        setStatus('published');
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Slug</label>
                    <input
                        type="text"
                        value={slug}
                        onChange={handleSlugChange}
                        className="w-full p-2 border rounded"
                        required
                    />
                </div>
            </div>

            <div className="mt-4">
                <label className="block text-gray-700 font-bold mb-2">Content</label>
                <ReactQuill theme="snow" value={content} onChange={setContent} className="h-64 mb-12" />
            </div>

            <div className="mt-4">
                <label className="block text-gray-700 font-bold mb-2">Excerpt</label>
                <textarea
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    className="w-full p-2 border rounded h-24"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Category</label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full p-2 border rounded"
                        required
                    >
                        <option value="">Select Category</option>
                        {categories.map((cat: any) => (
                            <option key={cat._id} value={cat._id}>{cat.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Tags</label>
                    <select
                        multiple
                        value={tags}
                        onChange={(e) => setTags(Array.from(e.target.selectedOptions, option => option.value))}
                        className="w-full p-2 border rounded h-32"
                    >
                        {availableTags.map((tag: any) => (
                            <option key={tag._id} value={tag._id}>{tag.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Status</label>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full p-2 border rounded"
                    >
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                    </select>
                </div>
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Feature Image</label>
                    <input
                        type="file"
                        onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
                        className="w-full p-2 border rounded"
                    />
                </div>
            </div>

            <div className="flex gap-4 mt-6">
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                >
                    {isEdit ? 'Update Post' : 'Create Post'}
                </button>
                {!isEdit && (
                    <button
                        type="button"
                        onClick={fillSampleData}
                        className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600"
                    >
                        Fill Sample Data
                    </button>
                )}
            </div>
        </form>
    );
};

export default PostForm;
