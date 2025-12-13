import Link from 'next/link';
import { useAuth } from '../utils/auth';

export default function Layout({ children }) {
  const { user, logout } = useAuth() || {};
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-lg font-semibold">Dev Task</h1>
          <nav className="space-x-4">
            <Link href="/">Home</Link>
            {user ? (
              <>
                <Link href="/dashboard">Dashboard</Link>
                <button onClick={logout} className="ml-2 text-sm text-red-600">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login">Login</Link>
                <Link href="/register">Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-4xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
