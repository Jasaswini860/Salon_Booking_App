require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📦 Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@salon.com' });
    
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists with email: admin@salon.com');
      console.log('ℹ️  Use these credentials to login:');
      console.log('   Email: admin@salon.com');
      console.log('   Password: Admin@123');
      await mongoose.connection.close();
      process.exit(0);
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Admin@123', salt);

    // Create admin user
    const adminUser = await User.create({
      name: 'Salon Admin',
      email: 'admin@salon.com',
      password: hashedPassword,
      phone: '+919876543210',
      role: 'admin'
    });

    console.log('✅ Admin user created successfully!');
    console.log('');
    console.log('📧 Admin Login Credentials:');
    console.log('   Email: admin@salon.com');
    console.log('   Password: Admin@123');
    console.log('');
    console.log('🔐 Please change the password after first login for security.');

    // Close database connection
    await mongoose.connection.close();
    console.log('');
    console.log('✅ Database connection closed');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding admin user:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

// Run the seed function
seedAdmin();

// Made with Bob