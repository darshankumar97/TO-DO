import { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import { useAuth } from '../utils/auth';

export default function Login() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('password');
  const [err, setErr] = useState(null);
  const { login } = useAuth();
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (e) {
      setErr(e.response?.data || e.message);
    }
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl mb-4">Login</h2>
        {err && <div className="p-2 bg-red-100 text-red-800">{JSON.stringify(err)}</div>}
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm">Email</label>
            <input className="w-full border p-2" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm">Password</label>
            <input type="password" className="w-full border p-2" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Sign in</button>
        </form>
      </div>
    </Layout>
  );
}

