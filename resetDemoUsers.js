require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('./models/User');

const resetAndSeed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📦 Connected to MongoDB\n');

    // Delete existing demo users
    const deleteResult = await User.deleteMany({
      email: { $in: ['admin@example.com', 'customer@example.com'] }
    });
    console.log(`🗑️  Deleted ${deleteResult.deletedCount} existing demo user(s)\n`);

    // Create new users with plain passwords (model will hash them)
    const demoUsers = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123',
        phone: '+919876543210',
        role: 'admin'
      },
      {
        name: 'Customer User',
        email: 'customer@example.com',
        password: 'password123',
        phone: '+919876543211',
        role: 'customer'
      }
    ];

    for (const userData of demoUsers) {
      await User.create(userData);
      console.log(`✅ Created ${userData.role}: ${userData.email}`);
    }

    console.log('\n🔐 Demo User Credentials:');
    console.log('   Admin:');
    console.log('   - Email: admin@example.com');
    console.log('   - Password: admin123');
    console.log('');
    console.log('   Customer:');
    console.log('   - Email: customer@example.com');
    console.log('   - Password: password123');

    console.log('\n✅ Demo users reset successfully!');
    await mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

resetAndSeed();

// Made with Bob
