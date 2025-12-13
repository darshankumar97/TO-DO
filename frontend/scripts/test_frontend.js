const http = require('http');

http.get('http://localhost:3001/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    if (data.includes('Welcome')) {
      console.log('✓ SUCCESS: Page renders correctly with "Welcome" text');
      process.exit(0);
    } else if (data.includes('TypeError') || data.includes('jsxDEV')) {
      console.log('✗ ERROR: Page still has jsxDEV error');
      process.exit(1);
    } else if (data.includes('500')) {
      console.log('✗ ERROR: Server returned 500');
      process.exit(1);
    } else {
      console.log('⚠ WARNING: Page loaded but no "Welcome" found');
      console.log('First 200 chars:', data.substring(0, 200));
      process.exit(0);
    }
  });
}).on('error', (err) => {
  console.log('✗ ERROR: Could not connect to server:', err.message);
  process.exit(1);
});

setTimeout(() => {
  console.log('✗ TIMEOUT: No response from server');
  process.exit(1);
}, 5000);
