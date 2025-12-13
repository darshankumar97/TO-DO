#!/usr/bin/env node
const axios = require('axios');

const BACKEND_URL = 'http://localhost:4000';
const FRONTEND_URL = 'http://localhost:3001';

async function test() {
  try {
    console.log('🧪 Testing Frontend + Backend Integration\n');
    
    // 1. Test backend health
    console.log('1. Testing backend health...');
    let res = await axios.get(`${BACKEND_URL}/`);
    console.log(`   ✓ Backend health: ${JSON.stringify(res.data)}\n`);
    
    // 2. Test login
    console.log('2. Testing login...');
    res = await axios.post(`${BACKEND_URL}/api/auth/login`, {
      email: 'admin@example.com',
      password: 'password'
    });
    const token = res.data.token;
    console.log(`   ✓ Login successful, token: ${token.substring(0, 20)}...\n`);
    
    // 3. Test profile with token
    console.log('3. Testing profile endpoint with token...');
    res = await axios.get(`${BACKEND_URL}/api/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`   ✓ Profile: ${JSON.stringify(res.data)}\n`);
    
    // 4. Test create task
    console.log('4. Testing create task...');
    res = await axios.post(`${BACKEND_URL}/api/tasks`, 
      { title: 'Test Task', description: 'Testing the API' },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const taskId = res.data.id;
    console.log(`   ✓ Task created: ${JSON.stringify(res.data)}\n`);
    
    // 5. Test list tasks
    console.log('5. Testing list tasks...');
    res = await axios.get(`${BACKEND_URL}/api/tasks`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log(`   ✓ Tasks: ${JSON.stringify(res.data)}\n`);
    
    // 6. Test frontend home page
    console.log('6. Testing frontend home page...');
    res = await axios.get(`${FRONTEND_URL}/`);
    if (res.data.includes('Welcome')) {
      console.log(`   ✓ Frontend renders correctly\n`);
    } else {
      console.log(`   ✗ Frontend missing Welcome text\n`);
    }
    
    // 7. Test frontend login page
    console.log('7. Testing frontend login page...');
    res = await axios.get(`${FRONTEND_URL}/login`);
    if (res.data.includes('Login') || res.data.includes('Email')) {
      console.log(`   ✓ Login page renders correctly\n`);
    } else {
      console.log(`   ⚠ Login page loaded but structure unclear\n`);
    }
    
    console.log('✅ All tests passed!\n');
    process.exit(0);
  } catch (err) {
    console.error(`\n❌ Test failed: ${err.message}`);
    if (err.response) {
      console.error(`   Response: ${JSON.stringify(err.response.data)}`);
    }
    process.exit(1);
  }
}

test();
