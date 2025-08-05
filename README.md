# 🧺 Laundry App

Aplikasi laundry modern dengan React Native frontend dan Node.js backend.

## 📱 Screenshots

![Home Screen](screenshots/home.png)
![Service Detail](screenshots/service.png)
![Checkout](screenshots/checkout.png)

## 🚀 Features

### Frontend (React Native)
- ✅ **Modern UI/UX** - Design hitam-putih-abu-kuning yang elegan
- ✅ **Service Pages** - 6 halaman layanan dengan detail lengkap
- ✅ **Navigation** - Smooth navigation antar halaman
- ✅ **Checkout System** - Form checkout dengan validasi
- ✅ **Payment Integration** - Ready untuk payment gateway
- ✅ **Responsive Design** - Works on all screen sizes

### Backend (Node.js + Express + MongoDB)
- ✅ **Authentication** - JWT-based auth dengan role management
- ✅ **Order Management** - Full CRUD dengan status tracking
- ✅ **Service Management** - Admin panel untuk manage layanan
- ✅ **User Management** - Customer dan admin profiles
- ✅ **Payment Ready** - Structure untuk payment gateway
- ✅ **API Documentation** - Complete REST API

## 🛠️ Tech Stack

### Frontend
- **React Native** - Cross-platform mobile development
- **Expo Router** - File-based routing
- **TypeScript** - Type safety
- **React Native Elements** - UI components

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📁 Project Structure

```
laundryy/
├── app/                    # React Native app (Expo Router)
│   ├── (tabs)/            # Tab navigation
│   ├── service/           # Service pages
│   ├── checkout/          # Checkout pages
│   └── _layout.tsx        # Root layout
├── backend/               # Node.js backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   └── scripts/           # Utility scripts
├── assets/                # Images, fonts, etc.
├── components/            # Reusable components
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm atau yarn
- MongoDB (local atau Atlas)
- Expo CLI

### Frontend Setup

1. **Install dependencies**
```bash
npm install
```

2. **Start development server**
```bash
npx expo start
```

3. **Run on device/simulator**
- Scan QR code dengan Expo Go app
- Atau tekan `i` untuk iOS simulator
- Atau tekan `a` untuk Android emulator

### Backend Setup

1. **Navigate to backend**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment**
```bash
cp config.env .env
# Edit .env file dengan konfigurasi Anda
```

4. **Setup MongoDB**
- Install MongoDB local atau gunakan MongoDB Atlas
- Update `MONGODB_URI` di file `.env`

5. **Seed initial data**
```bash
node scripts/seedData.js
```

6. **Start server**
```bash
npm run dev
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
```bash
# Register
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "081234567890",
  "password": "password123",
  "address": "Jl. Example No. 1"
}

# Login
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Orders
```bash
# Create order
POST /api/orders
Authorization: Bearer <token>
{
  "service": "Kiloan",
  "price": 8000,
  "quantity": 3,
  "customerInfo": {
    "name": "John Doe",
    "phone": "081234567890",
    "address": "Jl. Example No. 1",
    "notes": "Please handle with care"
  },
  "estimatedDuration": "2-3 hari"
}

# Get user orders
GET /api/orders
Authorization: Bearer <token>
```

### Services
```bash
# Get all services
GET /api/services

# Get single service
GET /api/services/:id
```

## 🎨 UI/UX Features

### Color Scheme
- **Primary:** Black (#000)
- **Secondary:** White (#fff)
- **Accent:** Yellow (#FFD700)
- **Gray:** Light gray (#f5f5f5)

### Design Principles
- **Minimalist** - Clean dan simple design
- **Consistent** - Uniform spacing dan typography
- **Accessible** - High contrast dan readable text
- **Responsive** - Works on semua screen sizes

## 🔐 Security Features

### Frontend
- ✅ Input validation
- ✅ Secure storage untuk tokens
- ✅ Error handling

### Backend
- ✅ JWT authentication
- ✅ Password hashing (bcrypt)
- ✅ Role-based access control
- ✅ Input sanitization
- ✅ CORS protection

## 📱 App Features

### Customer Features
- ✅ Browse layanan laundry
- ✅ View service details
- ✅ Place orders
- ✅ Track order status
- ✅ Payment integration
- ✅ Profile management

### Admin Features
- ✅ Manage services
- ✅ View all orders
- ✅ Update order status
- ✅ Manage users
- ✅ Analytics dashboard

## 🚀 Deployment

### Frontend (Expo)
```bash
# Build for production
npx expo build:android
npx expo build:ios

# Publish to Expo
npx expo publish
```

### Backend
```bash
# Production
npm start

# With PM2
pm2 start server.js
```

## 🔧 Environment Variables

### Frontend (.env)
```env
EXPO_PUBLIC_API_URL=http://localhost:5000/api
```

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/laundry-app
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
```

## 📝 Scripts

### Frontend
```bash
npm start          # Start Expo development server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web
```

### Backend
```bash
npm start          # Production server
npm run dev        # Development server
node scripts/seedData.js  # Seed initial data
```

## 🧪 Testing

### Frontend Testing
```bash
npm test
```

### Backend Testing
```bash
# Manual testing dengan Postman/Insomnia
# API endpoints documented above
```

## 📞 Support

Untuk pertanyaan atau bantuan:
- Buat issue di repository ini
- Email: support@laundryapp.com
- WhatsApp: +62 812-3456-7890

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Expo team untuk framework yang luar biasa
- React Native community
- MongoDB team
- Express.js team

---

**Made with ❤️ by Your Name**
