# Blog Admin Panel

This is the administrative dashboard for managing a blog application. It is built with [Next.js](https://nextjs.org/) and provides a user-friendly interface for managing posts, categories, tags, comments, users, and site settings.

## Features

*   **Authentication**: Secure login system with role-based access control (Admin, Editor).
*   **Post Management**: Create, edit, delete, and list blog posts. Includes a rich text editor.
*   **Category & Tag Management**: Organize content with categories and tags.
*   **Comment Moderation**: Approve, reject, or delete comments on posts.
*   **User Management**: Manage user accounts and roles.
*   **Settings**: Configure global site settings like site name, logo, social links, and SEO defaults.
*   **Dashboard**: Overview of site statistics (posts, comments, users, views).

## Tech Stack

*   **Framework**: Next.js 14 (App Router)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS
*   **Icons**: Lucide React
*   **State Management**: React Context (AuthContext)
*   **HTTP Client**: Axios
*   **Rich Text Editor**: React Quill

## Prerequisites

*   Node.js (v18 or higher)
*   npm or yarn
*   A running backend API (expected to be running on `http://localhost:5000` by default)

## Setup and Installation

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd admin
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Environment Configuration:**

    Create a `.env.local` file in the root directory and add the following variable:

    ```env
    NEXT_PUBLIC_ADMIN_API_URL=http://localhost:5000/api
    ```

    Replace `http://localhost:5000/api` with your actual backend API URL if different.

4.  **Run the development server:**

    ```bash
    npm run dev
    # or
    yarn dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

### Login
Navigate to `/login` to access the dashboard. You need valid credentials with an 'admin' or 'editor' role.

### Dashboard
The main dashboard gives a quick overview of your blog's performance.

### Managing Content
Use the sidebar navigation to access different sections:
*   **Posts**: View all posts, filter by status, or create new ones using the rich text editor.
*   **Categories**: Add or edit categories for your posts.
*   **Tags**: Manage tags to label your content.
*   **Comments**: Moderate incoming comments from readers.

### Settings
Go to the **Settings** page to update global configurations for your blog site.

## Project Structure

*   `src/app`: Contains the application routes and pages (App Router).
*   `src/components`: Reusable UI components (Header, Sidebar, PostForm, etc.).
*   `src/context`: React Context providers (AuthContext).
*   `src/services`: API service configuration (Axios instance).

## Contributing

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/your-feature`).
3.  Commit your changes (`git commit -m 'Add some feature'`).
4.  Push to the branch (`git push origin feature/your-feature`).
5.  Open a Pull Request.

## License

[MIT](LICENSE)
