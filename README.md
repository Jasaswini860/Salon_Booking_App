# 💇‍♀️ Salon Booking Application

A full-stack MERN application for booking premium salon services including Keratin Treatment, Botox Hair Treatment, and Nanoplastia with integrated payment processing and automated notifications.

## 🌟 Features

### For Customers
- 🔐 **User Authentication** - Secure registration and login with JWT
- 💇 **Service Browsing** - View available salon services with detailed descriptions
- 📅 **Easy Booking** - Select services, choose date and time slots
- 💳 **Secure Payments** - UPI and card payments via Razorpay integration
- 📧 **Email Notifications** - Booking confirmations, reminders, and updates
- 📱 **SMS Alerts** - Critical updates sent via SMS
- ⏰ **Appointment Reminders** - Automated reminders 24 hours before appointment
- 👤 **Profile Management** - Update personal details and notification preferences

### For Administrators
- 📊 **Admin Dashboard** - Manage services, bookings, and customers
- ➕ **Service Management** - Add, edit, or remove salon services
- 📋 **Booking Overview** - View and manage all bookings
- 💰 **Payment Tracking** - Monitor payment status and history

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Lucide React** - Beautiful icon library
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Secure authentication
- **bcryptjs** - Password hashing

### Integrations
- **Razorpay** - Payment gateway (UPI, Cards, Net Banking)
- **Nodemailer** - Email service
- **Twilio** - SMS service

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **MongoDB** (local installation or MongoDB Atlas account)
- **npm** or **yarn** package manager

You'll also need accounts for:
- **Razorpay** - For payment processing
- **Gmail** or SMTP server - For email notifications
- **Twilio** - For SMS notifications

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Salon_Booking
```

### 2. Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/salon_booking

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Razorpay Payment Gateway
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Email Configuration (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password
EMAIL_FROM=Salon Booking <noreply@salonbooking.com>

# SMS Configuration (Twilio)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Seed the database with sample services
node seedServices.js

# Create admin user
node seedAdmin.js

# Start development server
npm run dev
```

The backend server will start on `http://localhost:5000`

**Admin Login Credentials:**
- Email: `admin@salon.com`
- Password: `Admin@123`

### 4. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend application will start on `http://localhost:5173`

## 📧 Email Configuration (Gmail)

1. Enable 2-Factor Authentication on your Gmail account
2. Generate an App-Specific Password:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password
3. Use this password in the `EMAIL_PASSWORD` environment variable

## 📱 SMS Configuration (Twilio)

1. Create a Twilio account at [twilio.com](https://www.twilio.com)
2. Get your Account SID and Auth Token from the dashboard
3. Purchase a phone number with SMS capabilities
4. Add credentials to your `.env` file

## 💳 Payment Configuration (Razorpay)

1. Create a Razorpay account at [razorpay.com](https://razorpay.com)
2. Navigate to Settings → API Keys
3. Generate API keys (Key ID and Key Secret)
4. Add credentials to your `.env` file
5. For testing, use Razorpay's test mode

## 📁 Project Structure

```
Salon_Booking/
├── backend/
│   ├── config/          # Database configuration
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth and error handling
│   ├── utils/           # Email and SMS services
│   └── server.js        # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── context/     # State management
│   │   ├── api/         # API integration
│   │   └── styles/      # CSS files
│   └── public/          # Static assets
│
├── .env                 # Environment variables
├── .gitignore          # Git ignore rules
└── README.md           # Project documentation
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service (admin only)
- `PUT /api/services/:id` - Update service (admin only)
- `DELETE /api/services/:id` - Delete service (admin only)

### Bookings
- `GET /api/bookings` - Get bookings
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

### Payments
- `POST /api/payments/create-order` - Create payment order
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/history` - Get payment history

## 🗄️ Database Seeding

### Seed Services
To populate the database with 12 pre-configured salon services:

```bash
cd backend
node seedServices.js
```

### Create Admin User
To create the default admin account:

```bash
cd backend
node seedAdmin.js
```

**Default Admin Credentials:**
- **Email**: admin@salon.com
- **Password**: Admin@123

⚠️ **Important**: Change the admin password after first login for security.

## 🧪 Testing

### Test Payment Credentials (Razorpay Test Mode)
- **Card Number**: 4111 1111 1111 1111
- **CVV**: Any 3 digits
- **Expiry**: Any future date

### Test UPI ID
- `success@razorpay`

## 📝 Available Services

The application supports booking for the following premium hair treatments:

1. **Keratin Treatment** - Smoothing and straightening treatment
2. **Botox Hair Treatment** - Deep conditioning and repair
3. **Nanoplastia** - Advanced hair smoothing technique

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected API routes
- CORS configuration
- Environment variable protection
- Secure payment processing

## 🎨 UI/UX Features

- Responsive design for all devices
- Modern and clean interface
- Intuitive booking flow
- Real-time form validation
- Loading states and error handling
- Toast notifications

## 📊 Database Models

### User
- Personal information
- Authentication credentials
- Notification preferences
- Role (user/admin)

### Service
- Service details
- Pricing and duration
- Images and descriptions
- Active status

### Booking
- User and service references
- Date and time slot
- Payment information
- Status tracking
- Notification logs

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Support

For support, email support@salonbooking.com or create an issue in the repository.

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the flexible database
- Razorpay for seamless payment integration
- Twilio for reliable SMS service
- All contributors and users of this application

---

**Built with ❤️ using the MERN Stack**