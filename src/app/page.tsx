import { redirect } from 'next/navigation';

/**
 * The home page component.
 *
 * @remarks
 * This component immediately redirects the user to the `/dashboard` route.
 * It serves as the entry point that delegates to the main application area.
 *
 * @returns This component does not render UI as it triggers a redirect.
 */
export default function Home() {
  redirect('/dashboard');
}
