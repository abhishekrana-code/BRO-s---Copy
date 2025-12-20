const axios = require('axios');

const API_URL = 'https://bro-s-college.onrender.com/api';

// Test Data
const adminCredentials = {
  username: 'admin',
  password: 'admin',
  role: 'admin'
};

async function runTests() {
  console.log('🚀 Starting Backend Verification Tests...\n');
  let adminToken = '';

  // 1. Test Root Endpoint (Health Check) - Note: Root is outside /api
  try {
    const res = await axios.get('https://bro-s-college.onrender.com/');
    console.log(`✅ Root Health Check: ${res.status} ${res.statusText}`);
  } catch (err) {
    console.error(`❌ Root Health Check Failed: ${err.message}`);
  }

  // 2. Test Admin Login
  try {
    console.log('\nTesting Admin Login...');
    const res = await axios.post(`${API_URL}/auth/login`, adminCredentials);
    if (res.status === 200 && res.data.token) {
      adminToken = res.data.token;
      console.log('✅ Admin Login Successful');
      console.log(`   Token received (first 10 chars): ${adminToken.substring(0, 10)}...`);
    } else {
      console.error('❌ Admin Login Failed: No token received');
      return; // Cannot proceed without token
    }
  } catch (err) {
    console.error(`❌ Admin Login Error: ${err.response ? err.response.data.message : err.message}`);
    return;
  }

  // 3. Test Admin Dashboard (Protected Route)
  if (adminToken) {
    try {
      console.log('\nTesting Admin Dashboard Access...');
      const res = await axios.get(`${API_URL}/admin/dashboard`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      console.log(`✅ Admin Dashboard: ${res.status} OK`);
      console.log('   Stats:', res.data);
    } catch (err) {
      console.error(`❌ Admin Dashboard Error: ${err.response ? err.response.status : err.message}`);
    }
  }

  // 4. Test Fetching Students (Protected Route)
  if (adminToken) {
    try {
      console.log('\nTesting Fetch Students List...');
      const res = await axios.get(`${API_URL}/admin/students`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      console.log(`✅ Fetch Students: ${res.status} OK`);
      console.log(`   Count: ${Array.isArray(res.data) ? res.data.length : 'Unknown'}`);
    } catch (err) {
      console.error(`❌ Fetch Students Error: ${err.response ? err.response.status : err.message}`);
    }
  }
  
    // 5. Test Fetching Faculty (Protected Route)
  if (adminToken) {
    try {
      console.log('\nTesting Fetch Faculty List...');
      const res = await axios.get(`${API_URL}/admin/faculty`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      console.log(`✅ Fetch Faculty: ${res.status} OK`);
      console.log(`   Count: ${Array.isArray(res.data) ? res.data.length : 'Unknown'}`);
    } catch (err) {
      console.error(`❌ Fetch Faculty Error: ${err.response ? err.response.status : err.message}`);
    }
  }

  // 6. Test Public Notice Board
  try {
    console.log('\nTesting Public Notices...');
    const res = await axios.get(`${API_URL}/notices`);
    console.log(`✅ Fetch Notices: ${res.status} OK`);
  } catch (err) {
    console.error(`❌ Fetch Notices Error: ${err.response ? err.response.status : err.message}`);
  }

  console.log('\n🏁 Tests Completed.');
}

runTests();
