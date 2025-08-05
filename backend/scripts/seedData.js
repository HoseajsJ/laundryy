const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Service = require('../models/Service');
const User = require('../models/User');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/laundry-app', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const services = [
  {
    name: 'Kiloan',
    description: 'Layanan cuci berdasarkan berat pakaian dalam satuan kilogram. Cocok untuk pakaian sehari-hari dalam jumlah banyak.',
    price: 8000,
    unit: 'kg',
    duration: '2-3 hari',
    features: [
      'Cuci bersih dengan detergen berkualitas',
      'Setrika rapi',
      'Pengeringan optimal',
      'Selesai dalam 2-3 hari'
    ],
    image: 'kiloan.png'
  },
  {
    name: 'Satuan',
    description: 'Layanan cuci per item pakaian. Cocok untuk pakaian khusus atau dalam jumlah sedikit yang membutuhkan perhatian khusus.',
    price: 5000,
    unit: 'item',
    duration: '1-2 hari',
    features: [
      'Perawatan khusus per item',
      'Detergen sesuai jenis kain',
      'Setrika dengan teliti',
      'Pengemasan rapi'
    ],
    image: 'satuan.png'
  },
  {
    name: 'VIP',
    description: 'Layanan premium dengan perawatan khusus untuk pakaian mahal dan pakaian yang membutuhkan penanganan ekstra hati-hati.',
    price: 15000,
    unit: 'item',
    duration: 'Same Day',
    features: [
      'Detergen premium khusus',
      'Pencucian manual untuk item sensitif',
      'Setrika dengan uap khusus',
      'Pengemasan premium dengan hanger',
      'Pick-up & delivery gratis'
    ],
    image: 'VIP.png'
  },
  {
    name: 'Karpet',
    description: 'Layanan khusus untuk membersihkan karpet dengan teknologi deep cleaning yang menghilangkan noda dan bau.',
    price: 25000,
    unit: 'm²',
    duration: '3-5 hari',
    features: [
      'Deep cleaning dengan mesin khusus',
      'Penghilangan noda membandel',
      'Anti bakteri dan anti jamur',
      'Pengeringan optimal',
      'Pick-up & delivery gratis'
    ],
    image: 'logo-laundry.png'
  },
  {
    name: 'Setrika Saja',
    description: 'Layanan setrika untuk pakaian yang sudah bersih. Cocok untuk pakaian yang sudah dicuci sendiri tapi perlu disetrika rapi.',
    price: 3000,
    unit: 'item',
    duration: 'Same Day',
    features: [
      'Setrika dengan uap berkualitas',
      'Perawatan khusus sesuai jenis kain',
      'Hasil setrika rapi dan tidak kusut',
      'Pengemasan rapi dengan hanger'
    ],
    image: 'setrika.png'
  },
  {
    name: 'Ekspres',
    description: 'Layanan cuci cepat untuk kebutuhan mendesak. Pakaian akan dicuci, dikeringkan, dan disetrika dalam waktu singkat.',
    price: 12000,
    unit: 'item',
    duration: '3-6 jam',
    features: [
      'Proses cuci cepat dengan mesin modern',
      'Pengeringan dengan suhu optimal',
      'Setrika cepat dengan hasil maksimal',
      'Pengemasan rapi',
      'Pick-up & delivery gratis'
    ],
    image: 'logo-laundry.png'
  }
];

const adminUser = {
  name: 'Admin Laundry',
  email: 'admin@laundry.com',
  phone: '081234567890',
  password: 'admin123',
  address: 'Jl. Admin No. 1, Jakarta',
  role: 'admin'
};

const seedData = async () => {
  try {
    console.log('🌱 Starting to seed data...');

    // Clear existing data
    await Service.deleteMany({});
    console.log('✅ Cleared existing services');

    // Insert services
    await Service.insertMany(services);
    console.log('✅ Services seeded successfully');

    // Check if admin exists
    const existingAdmin = await User.findOne({ email: adminUser.email });
    if (!existingAdmin) {
      await User.create(adminUser);
      console.log('✅ Admin user created successfully');
    } else {
      console.log('ℹ️ Admin user already exists');
    }

    console.log('🎉 Data seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

// Run the seed function
seedData(); 