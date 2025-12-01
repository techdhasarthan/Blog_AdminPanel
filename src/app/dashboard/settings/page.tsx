'use client';

import { useEffect, useState } from 'react';
import api from '@/services/api';

/**
 * Page component for managing global application settings.
 *
 * @remarks
 * Allows administrators to configure site-wide settings such as site name, logos,
 * social links, hero banner content, and SEO defaults.
 *
 * @returns The rendered Settings management page.
 */
export default function SettingsPage() {
    const [settings, setSettings] = useState({
        siteName: '',
        logo: '',
        favicon: '',
        footerText: '',
        socialLinks: {
            facebook: '',
            twitter: '',
            instagram: '',
            linkedin: ''
        },
        heroBanner: {
            title: '',
            subtitle: '',
            image: ''
        },
        seoDefaults: {
            metaTitle: '',
            metaDescription: '',
            keywords: ''
        }
    });

    useEffect(() => {
        fetchSettings();
    }, []);

    /**
     * Fetches the current settings from the API.
     *
     * @remarks
     * Populates the state with fetched data, ensuring all nested objects exist to prevent errors.
     */
    const fetchSettings = async () => {
        try {
            const { data } = await api.get('/settings');
            // Ensure nested objects exist
            setSettings({
                ...data,
                socialLinks: data.socialLinks || { facebook: '', twitter: '', instagram: '', linkedin: '' },
                heroBanner: data.heroBanner || { title: '', subtitle: '', image: '' },
                seoDefaults: data.seoDefaults || { metaTitle: '', metaDescription: '', keywords: '' }
            });
        } catch (error) {
            console.error('Error fetching settings', error);
        }
    };

    /**
     * Handles the form submission to save settings.
     *
     * @param e - The form submission event.
     */
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.put('/settings', settings);
            alert('Settings saved successfully');
        } catch (error) {
            console.error('Error saving settings', error);
            alert('Failed to save settings');
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Settings</h1>
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
                
                <h2 className="text-xl font-bold mb-4 border-b pb-2">General</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Site Name</label>
                        <input
                            type="text"
                            value={settings.siteName}
                            onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Footer Text</label>
                        <input
                            type="text"
                            value={settings.footerText}
                            onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Logo URL</label>
                        <input
                            type="text"
                            value={settings.logo}
                            onChange={(e) => setSettings({ ...settings, logo: e.target.value })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Favicon URL</label>
                        <input
                            type="text"
                            value={settings.favicon}
                            onChange={(e) => setSettings({ ...settings, favicon: e.target.value })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                </div>

                <h2 className="text-xl font-bold mb-4 border-b pb-2">Hero Banner</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Title</label>
                        <input
                            type="text"
                            value={settings.heroBanner.title}
                            onChange={(e) => setSettings({ ...settings, heroBanner: { ...settings.heroBanner, title: e.target.value } })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Subtitle</label>
                        <input
                            type="text"
                            value={settings.heroBanner.subtitle}
                            onChange={(e) => setSettings({ ...settings, heroBanner: { ...settings.heroBanner, subtitle: e.target.value } })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-gray-700 font-bold mb-2">Image URL</label>
                        <input
                            type="text"
                            value={settings.heroBanner.image}
                            onChange={(e) => setSettings({ ...settings, heroBanner: { ...settings.heroBanner, image: e.target.value } })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                </div>

                <h2 className="text-xl font-bold mb-4 border-b pb-2">Social Links</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Facebook</label>
                        <input
                            type="text"
                            value={settings.socialLinks.facebook}
                            onChange={(e) => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, facebook: e.target.value } })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Twitter</label>
                        <input
                            type="text"
                            value={settings.socialLinks.twitter}
                            onChange={(e) => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, twitter: e.target.value } })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Instagram</label>
                        <input
                            type="text"
                            value={settings.socialLinks.instagram}
                            onChange={(e) => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, instagram: e.target.value } })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">LinkedIn</label>
                        <input
                            type="text"
                            value={settings.socialLinks.linkedin}
                            onChange={(e) => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, linkedin: e.target.value } })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                </div>

                <h2 className="text-xl font-bold mb-4 border-b pb-2">SEO Defaults</h2>
                <div className="grid grid-cols-1 gap-6 mb-6">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Meta Title</label>
                        <input
                            type="text"
                            value={settings.seoDefaults.metaTitle}
                            onChange={(e) => setSettings({ ...settings, seoDefaults: { ...settings.seoDefaults, metaTitle: e.target.value } })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Meta Description</label>
                        <textarea
                            value={settings.seoDefaults.metaDescription}
                            onChange={(e) => setSettings({ ...settings, seoDefaults: { ...settings.seoDefaults, metaDescription: e.target.value } })}
                            className="w-full p-2 border rounded h-24"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Keywords</label>
                        <input
                            type="text"
                            value={settings.seoDefaults.keywords}
                            onChange={(e) => setSettings({ ...settings, seoDefaults: { ...settings.seoDefaults, keywords: e.target.value } })}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                >
                    Save Settings
                </button>
            </form>
        </div>
    );
}
