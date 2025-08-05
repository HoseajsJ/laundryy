# Laundry App Backend

Backend API untuk aplikasi laundry dengan Node.js, Express.js, dan MongoDB.

## 🚀 Fitur

- **Authentication & Authorization** - JWT-based auth dengan role-based access
- **User Management** - Register, login, profile management
- **Order Management** - Create, read, update orders dengan status tracking
- **Service Management** - CRUD operations untuk layanan laundry
- **Payment Integration** - Ready untuk integrasi payment gateway
- **Admin Panel** - Dashboard untuk admin dengan full control

## 📋 Prerequisites

- Node.js (v14 atau lebih baru)
- MongoDB (local atau cloud)
- npm atau yarn

## 🛠️ Installation

1. **Clone repository**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp config.env .env
# Edit .env file sesuai konfigurasi Anda
```

4. **Setup MongoDB**
- Install MongoDB local atau gunakan MongoDB Atlas
- Update `MONGODB_URI` di file `.env`

5. **Seed initial data**
```bash
node scripts/seedData.js
```

6. **Run development server**
```bash
npm run dev
```

## 🔧 Environment Variables

Buat file `.env` dengan konfigurasi berikut:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/laundry-app

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Email Configuration (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Payment Gateway (for future integration)
MIDTRANS_SERVER_KEY=your-midtrans-server-key
MIDTRANS_CLIENT_KEY=your-midtrans-client-key
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (admin)
- `PUT /api/orders/:id/payment` - Update payment status
- `GET /api/orders/admin/all` - Get all orders (admin)

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get single service
- `POST /api/services` - Create service (admin)
- `PUT /api/services/:id` - Update service (admin)
- `DELETE /api/services/:id` - Delete service (admin)

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - Get all users (admin)
- `GET /api/users/:id` - Get single user (admin)
- `PUT /api/users/:id` - Update user (admin)
- `DELETE /api/users/:id` - Delete user (admin)

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  phone: String (unique),
  password: String (hashed),
  address: String,
  role: String (customer/admin),
  isActive: Boolean
}
```

### Order Model
```javascript
{
  orderNumber: String (auto-generated),
  user: ObjectId (ref: User),
  service: String,
  price: Number,
  quantity: Number,
  totalAmount: Number,
  customerInfo: {
    name: String,
    phone: String,
    address: String,
    notes: String
  },
  status: String,
  paymentStatus: String,
  paymentMethod: String,
  estimatedDuration: String
}
```

### Service Model
```javascript
{
  name: String,
  description: String,
  price: Number,
  unit: String,
  duration: String,
  features: [String],
  isActive: Boolean,
  image: String
}
```

## 🔐 Authentication

API menggunakan JWT (JSON Web Tokens) untuk authentication:

1. **Register/Login** - Dapatkan token
2. **Protected Routes** - Include token di header:
   ```
   Authorization: Bearer <your-token>
   ```

## 👥 Roles & Permissions

### Customer Role
- Create orders
- View own orders
- Update profile
- Update payment status

### Admin Role
- Full access ke semua endpoints
- Manage services
- Manage users
- Update order status
- View all orders

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## 📝 Scripts

- `npm start` - Run production server
- `npm run dev` - Run development server dengan nodemon
- `node scripts/seedData.js` - Seed initial data

## 🔧 Testing

Untuk testing API, gunakan tools seperti:
- Postman
- Insomnia
- Thunder Client (VS Code)

## 📱 Integration dengan Frontend

Backend ini siap diintegrasikan dengan React Native frontend. Pastikan untuk:

1. Update API base URL di frontend
2. Handle authentication tokens
3. Implement error handling
4. Add loading states

## 🎯 Next Steps

- [ ] Integrasi payment gateway (Midtrans/Xendit)
- [ ] Email notifications
- [ ] Push notifications
- [ ] File upload untuk bukti pembayaran
- [ ] Dashboard analytics
- [ ] Unit tests
- [ ] API documentation (Swagger)

## 📞 Support

Untuk pertanyaan atau bantuan, silakan buat issue di repository ini. 