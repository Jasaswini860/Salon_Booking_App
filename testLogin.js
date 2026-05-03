require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('./models/User');

const testEmail = 'admin@example.com';
const testPassword = 'admin123';

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB\n');
    
    // Find user with password field
    const user = await User.findOne({ email: testEmail }).select('+password');
    
    if (!user) {
      console.log(`❌ User not found: ${testEmail}`);
      process.exit(1);
    }
    
    console.log(`✅ User found: ${user.email}`);
    console.log(`   Name: ${user.name}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Password hash: ${user.password.substring(0, 20)}...`);
    
    // Test password match
    const isMatch = await user.matchPassword(testPassword);
    
    console.log(`\n🔐 Testing password: "${testPassword}"`);
    console.log(`   Result: ${isMatch ? '✅ MATCH' : '❌ NO MATCH'}`);
    
    if (!isMatch) {
      console.log('\n⚠️  Password does not match!');
      console.log('   This means the password was not hashed correctly during seeding.');
    }
    
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });

// Made with Bob
