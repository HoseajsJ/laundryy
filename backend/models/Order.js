const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    required: true,
    unique: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  service: {
    type: String,
    required: [true, 'Service type is required'],
    enum: ['Kiloan', 'Satuan', 'VIP', 'Karpet', 'Setrika Saja', 'Ekspres']
  },
  price: {
    type: Number,
    required: [true, 'Price is required']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [1, 'Quantity must be at least 1']
  },
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required']
  },
  customerInfo: {
    name: {
      type: String,
      required: [true, 'Customer name is required']
    },
    phone: {
      type: String,
      required: [true, 'Customer phone is required']
    },
    address: {
      type: String,
      required: [true, 'Customer address is required']
    },
    notes: {
      type: String,
      default: ''
    }
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'processing', 'ready', 'delivered', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['transfer', 'cash', 'midtrans'],
    default: 'transfer'
  },
  paymentDetails: {
    method: String,
    transactionId: String,
    paidAt: Date
  },
  estimatedDuration: {
    type: String,
    required: [true, 'Estimated duration is required']
  },
  actualDuration: {
    type: String
  },
  pickupDate: {
    type: Date
  },
  deliveryDate: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Generate order number before saving
orderSchema.pre('save', async function(next) {
  if (this.isNew) {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    // Get count of orders today
    const todayOrders = await this.constructor.countDocuments({
      createdAt: {
        $gte: new Date(year, date.getMonth(), date.getDate()),
        $lt: new Date(year, date.getMonth(), date.getDate() + 1)
      }
    });
    
    const orderCount = String(todayOrders + 1).padStart(4, '0');
    this.orderNumber = `LAU${year}${month}${day}${orderCount}`;
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema); 