import Link from 'next/link';
import Layout from '../components/Layout';

export default function Home() {
  return (
    <Layout>
      <div className="prose">
        <h2>Welcome</h2>
        <p>This is a small demo app with authentication and a tasks dashboard.</p>
        <p>
          <Link href="/login" className="text-blue-600">Sign in</Link> or <Link href="/register" className="text-blue-600">register</Link> to continue.
        </p>
      </div>
    </Layout>
  );
}
