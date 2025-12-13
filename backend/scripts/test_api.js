const axios = require('axios');

async function run() {
  try {
    const login = await axios.post('http://localhost:4000/api/auth/login', { email: 'admin@example.com', password: 'password' });
    console.log('Login response:', { token: login.data.token ? 'OK' : null, user: login.data.user });
    const token = login.data.token;
    const profile = await axios.get('http://localhost:4000/api/profile', { headers: { Authorization: `Bearer ${token}` } });
    console.log('Profile:', profile.data);
  } catch (err) {
    console.error('Error:', err.response ? err.response.data : err.message);
    process.exit(1);
  }
}

run();
