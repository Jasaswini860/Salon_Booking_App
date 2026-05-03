require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const User = require('./models/User');

// Demo users data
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

const seedDemoUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('📦 Connected to MongoDB');

    let createdCount = 0;
    let skippedCount = 0;

    // Process each demo user
    for (const userData of demoUsers) {
      // Check if user already exists
      const existingUser = await User.findOne({ email: userData.email });
      
      if (existingUser) {
        console.log(`⚠️  User already exists: ${userData.email} (${userData.role})`);
        skippedCount++;
        continue;
      }

      // Create new user (password will be hashed by pre-save hook)
      await User.create({
        name: userData.name,
        email: userData.email,
        password: userData.password, // Plain password - model will hash it
        phone: userData.phone,
        role: userData.role
      });

      console.log(`✅ Created ${userData.role}: ${userData.email}`);
      createdCount++;
    }

    // Summary
    console.log('\n📊 Seeding Summary:');
    console.log(`   ✅ Created: ${createdCount} user(s)`);
    console.log(`   ⚠️  Skipped: ${skippedCount} user(s) (already exist)`);
    
    if (createdCount > 0) {
      console.log('\n🔐 Demo User Credentials:');
      console.log('   Admin:');
      console.log('   - Email: admin@example.com');
      console.log('   - Password: admin123');
      console.log('');
      console.log('   Customer:');
      console.log('   - Email: customer@example.com');
      console.log('   - Password: password123');
    }

    console.log('\n✅ Demo users seeded successfully!');

    // Close database connection
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding demo users:', error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

// Run the seed function
seedDemoUsers();

// Made with Bob