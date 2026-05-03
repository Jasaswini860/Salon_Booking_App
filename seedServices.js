const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Service = require('./models/Service');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '..', '.env') });

// Connect to database
connectDB();

// Pre-populated services data
const services = [
  // Hair Services
  {
    name: 'Haircut',
    category: 'Hair',
    description: 'Professional haircut with styling consultation',
    price: 500,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
  },
  {
    name: 'Hair Styling',
    category: 'Hair',
    description: 'Expert hair styling for any occasion',
    price: 800,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop',
  },
  {
    name: 'Keratin Treatment',
    category: 'Hair',
    description: 'Professional keratin treatment for smooth, shiny, and frizz-free hair',
    price: 3500,
    duration: 120,
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&h=300&fit=crop',
  },
  {
    name: 'Botox Hair Treatment',
    category: 'Hair',
    description: 'Deep conditioning treatment to repair and rejuvenate damaged hair',
    price: 4000,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=400&h=300&fit=crop',
  },
  {
    name: 'Nanoplastia',
    category: 'Hair',
    description: 'Advanced hair smoothing technique for long-lasting silky results',
    price: 5000,
    duration: 150,
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&h=300&fit=crop',
  },

  // Nail Services
  {
    name: 'Manicure',
    category: 'Nails',
    description: 'Complete manicure with nail shaping, cuticle care, and polish',
    price: 600,
    duration: 45,
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=300&fit=crop',
  },
  {
    name: 'Pedicure',
    category: 'Nails',
    description: 'Relaxing pedicure with foot massage and nail care',
    price: 700,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=400&h=300&fit=crop',
  },
  {
    name: 'Nail Extensions',
    category: 'Nails',
    description: 'Beautiful nail extensions with gel or acrylic',
    price: 1500,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=300&fit=crop',
  },
  {
    name: 'Nail Art & Designs',
    category: 'Nails',
    description: 'Creative nail art and custom designs',
    price: 1000,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&h=300&fit=crop',
  },

  // Facial Services
  {
    name: 'Basic Facial',
    category: 'Facial',
    description: 'Cleansing facial with basic skincare treatment',
    price: 1200,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop',
  },
  {
    name: 'Hydrating Facial',
    category: 'Facial',
    description: 'Deep hydration facial for dry and dehydrated skin',
    price: 1800,
    duration: 75,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=300&fit=crop',
  },
  {
    name: 'Gold Facial',
    category: 'Facial',
    description: 'Luxurious gold facial for radiant and glowing skin',
    price: 3000,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&h=300&fit=crop',
  },

  // Additional Hair Services
  {
    name: 'Hair Coloring',
    category: 'Hair',
    description: 'Professional hair coloring with premium products',
    price: 2500,
    duration: 120,
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=300&fit=crop',
  },
  {
    name: 'Hair Spa Treatment',
    category: 'Hair',
    description: 'Relaxing hair spa with deep conditioning and massage',
    price: 1500,
    duration: 75,
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400&h=300&fit=crop',
  },
  {
    name: 'Highlights & Streaks',
    category: 'Hair',
    description: 'Add dimension with professional highlights and streaks',
    price: 3000,
    duration: 150,
    image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400&h=300&fit=crop',
  },

  // Additional Facial Services
  {
    name: 'Anti-Aging Facial',
    category: 'Facial',
    description: 'Advanced anti-aging treatment to reduce fine lines and wrinkles',
    price: 2500,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=400&h=300&fit=crop',
  },
  {
    name: 'Acne Treatment Facial',
    category: 'Facial',
    description: 'Specialized facial treatment for acne-prone skin',
    price: 2000,
    duration: 75,
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&h=300&fit=crop',
  },
  {
    name: 'Brightening Facial',
    category: 'Facial',
    description: 'Vitamin C facial for brighter, more radiant skin',
    price: 2200,
    duration: 80,
    image: 'https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?w=400&h=300&fit=crop',
  },

  // Spa & Massage Services
  {
    name: 'Full Body Massage',
    category: 'Other',
    description: 'Relaxing full body massage with aromatherapy oils',
    price: 2500,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop',
  },
  {
    name: 'Head & Shoulder Massage',
    category: 'Other',
    description: 'Stress-relieving massage for head, neck, and shoulders',
    price: 800,
    duration: 30,
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400&h=300&fit=crop',
  },
  {
    name: 'Body Scrub & Polish',
    category: 'Other',
    description: 'Exfoliating body scrub for smooth, glowing skin',
    price: 1800,
    duration: 60,
    image: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=400&h=300&fit=crop',
  },

  // Makeup & Beauty Services
  {
    name: 'Bridal Makeup',
    category: 'Other',
    description: 'Complete bridal makeup with hairstyling',
    price: 8000,
    duration: 180,
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop',
  },
  {
    name: 'Party Makeup',
    category: 'Other',
    description: 'Glamorous makeup for parties and special occasions',
    price: 3500,
    duration: 90,
    image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=300&fit=crop',
  },
  {
    name: 'Eyebrow Threading & Shaping',
    category: 'Other',
    description: 'Professional eyebrow threading and shaping',
    price: 300,
    duration: 20,
    image: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=400&h=300&fit=crop',
  },
];

// Seed function
const seedServices = async () => {
  try {
    // Clear existing services
    await Service.deleteMany({});
    console.log('Existing services cleared');

    // Insert new services
    const createdServices = await Service.insertMany(services);
    console.log(`${createdServices.length} services added successfully`);

    // Display created services
    console.log('\nCreated Services:');
    createdServices.forEach((service, index) => {
      console.log(`${index + 1}. ${service.name} (${service.category}) - ₹${service.price} - ${service.duration} mins`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding services:', error);
    process.exit(1);
  }
};

// Run seed function
seedServices();

// Made with Bob
