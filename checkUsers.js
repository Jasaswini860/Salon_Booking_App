require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    const users = await User.find({}, { email: 1, name: 1, role: 1 });
    console.log('\n📋 Users in database:');
    users.forEach(u => {
      console.log(`  - ${u.email} (${u.role}) - ${u.name}`);
    });
    console.log(`\n✅ Total users: ${users.length}\n`);
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });

// Made with Bob
