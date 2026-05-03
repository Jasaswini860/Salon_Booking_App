# 📋 Full-Stack Salon Booking Application - Implementation Plan

## Project Overview
A comprehensive MERN stack salon booking application for premium hair services (Keratin, Botox, Nanoplastia) with integrated payment processing, email notifications, and SMS alerts.

---

## 🏗️ Enhanced Architecture Design

### System Architecture with Notifications

```mermaid
graph TB
    subgraph Frontend
        A[React + Vite]
        B[React Router]
        C[Context API]
        D[Axios]
        E[Tailwind CSS]
    end
    
    subgraph Backend
        F[Express Server]
        G[JWT Auth]
        H[Controllers]
        I[Routes]
        J[Notification Utils]
    end
    
    subgraph Database
        K[MongoDB]
        L[Mongoose Models]
    end
    
    subgraph External Services
        M[Razorpay API]
        N[Email Service - Nodemailer]
        O[SMS Service - Twilio]
    end
    
    A --> B
    A --> C
    A --> D
    D --> I
    I --> H
    H --> L
    L --> K
    H --> G
    H --> M
    H --> J
    J --> N
    J --> O
```

---

## 📁 Complete Directory Structure

```
Salon_Booking/
├── .env
├── .gitignore
├── README.md
├── PLAN.md
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Service.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── services.js
│   │   ├── bookings.js
│   │   └── payments.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── serviceController.js
│   │   ├── bookingController.js
│   │   └── paymentController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── utils/
│   │   ├── emailService.js
│   │   └── smsService.js
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ServiceCard.jsx
    │   │   └── Button.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Booking.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── AdminDashboard.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── BookingContext.jsx
    │   ├── api/
    │   │   └── axios.js
    │   ├── styles/
    │   │   └── index.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

---

## 📦 Enhanced Dependencies

### Backend Dependencies
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.0",
  "dotenv": "^16.3.1",
  "cors": "^2.8.5",
  "jsonwebtoken": "^9.0.2",
  "bcryptjs": "^2.4.3",
  "razorpay": "^2.9.2",
  "nodemailer": "^6.9.7",
  "twilio": "^4.19.0"
}
```

### Backend Dev Dependencies
```json
{
  "nodemon": "^3.0.1"
}
```

### Frontend Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "axios": "^1.6.2",
  "lucide-react": "^0.294.0"
}
```

### Frontend Dev Dependencies
```json
{
  "@vitejs/plugin-react": "^4.2.0",
  "vite": "^5.0.0",
  "tailwindcss": "^3.3.5",
  "postcss": "^8.4.32",
  "autoprefixer": "^10.4.16"
}
```

---

## 🔐 Enhanced Environment Variables

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/salon_booking

# JWT Authentication
JWT_SECRET=your_super_secret_jwt_key_here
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

---

## 🗄️ Database Schema Design

### User Model
```javascript
{
  name: String (required),
  email: String (unique, required),
  password: String (hashed, required),
  phone: String (required),
  role: Enum ['user', 'admin'] (default: 'user'),
  emailVerified: Boolean (default: false),
  phoneVerified: Boolean (default: false),
  notificationPreferences: {
    email: Boolean (default: true),
    sms: Boolean (default: true)
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Service Model
```javascript
{
  name: String (required),
  description: String,
  price: Number (required),
  duration: Number (in minutes),
  image: String (URL),
  category: String,
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### Booking Model
```javascript
{
  user: ObjectId (ref: 'User'),
  service: ObjectId (ref: 'Service'),
  bookingDate: Date (required),
  timeSlot: String (required),
  status: Enum ['pending', 'confirmed', 'completed', 'cancelled'],
  paymentStatus: Enum ['pending', 'paid', 'failed'],
  paymentId: String (Razorpay payment ID),
  orderId: String (Razorpay order ID),
  totalAmount: Number,
  notes: String,
  notifications: {
    confirmationEmailSent: Boolean (default: false),
    confirmationSmsSent: Boolean (default: false),
    reminderEmailSent: Boolean (default: false),
    reminderSmsSent: Boolean (default: false)
  },
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🛣️ API Endpoints Structure

### Authentication Routes (`/api/auth`)
- `POST /register` - User registration (sends welcome email/SMS)
- `POST /login` - User login
- `GET /profile` - Get user profile (protected)
- `PUT /profile` - Update user profile (protected)
- `PUT /notification-preferences` - Update notification settings

### Service Routes (`/api/services`)
- `GET /` - Get all services
- `GET /:id` - Get service by ID
- `POST /` - Create service (admin only)
- `PUT /:id` - Update service (admin only)
- `DELETE /:id` - Delete service (admin only)

### Booking Routes (`/api/bookings`)
- `GET /` - Get all bookings (admin) or user bookings
- `GET /:id` - Get booking by ID
- `POST /` - Create new booking (sends confirmation email/SMS)
- `PUT /:id` - Update booking status (sends status update notifications)
- `DELETE /:id` - Cancel booking (sends cancellation notification)

### Payment Routes (`/api/payments`)
- `POST /create-order` - Create Razorpay order
- `POST /verify` - Verify payment signature (sends payment confirmation)
- `GET /history` - Get payment history

---

## 📧 Notification System Design

### Email Notifications (Nodemailer)

**Triggers:**
1. **Welcome Email** - On user registration
2. **Booking Confirmation** - After successful booking
3. **Payment Confirmation** - After successful payment
4. **Booking Reminder** - 24 hours before appointment
5. **Booking Cancellation** - When booking is cancelled
6. **Status Update** - When booking status changes

**Email Templates:**
- HTML templates with salon branding
- Responsive design for mobile devices
- Include booking details, service info, and payment receipt

### SMS Notifications (Twilio)

**Triggers:**
1. **Booking Confirmation** - Short confirmation with booking ID
2. **Payment Confirmation** - Payment success message
3. **Booking Reminder** - 24 hours before appointment
4. **Booking Cancellation** - Cancellation confirmation

**SMS Format:**
- Concise messages (160 characters max)
- Include booking ID and essential details
- Professional tone

---

## 🔧 Notification Utilities

### Email Service (`utils/emailService.js`)
```javascript
Functions:
- sendWelcomeEmail(user)
- sendBookingConfirmation(booking, user, service)
- sendPaymentConfirmation(booking, user, service)
- sendBookingReminder(booking, user, service)
- sendBookingCancellation(booking, user, service)
- sendStatusUpdate(booking, user, service, newStatus)
```

### SMS Service (`utils/smsService.js`)
```javascript
Functions:
- sendBookingConfirmationSMS(phone, bookingId, date, time)
- sendPaymentConfirmationSMS(phone, amount, bookingId)
- sendBookingReminderSMS(phone, serviceName, date, time)
- sendCancellationSMS(phone, bookingId)
```

---

## 🎨 Frontend Pages & Components

### Pages
1. **Home.jsx** - Landing page with service showcase
2. **Booking.jsx** - Service selection and booking form
3. **Login.jsx** - User authentication
4. **Register.jsx** - New user registration with notification preferences
5. **AdminDashboard.jsx** - Admin panel for managing services and bookings
6. **Profile.jsx** - User profile with notification settings

### Components
1. **Navbar.jsx** - Navigation with auth state
2. **Footer.jsx** - Site footer
3. **ServiceCard.jsx** - Display service information
4. **Button.jsx** - Reusable button component
5. **NotificationToggle.jsx** - Toggle for email/SMS preferences

### Context Providers
1. **AuthContext.jsx** - Manage user authentication state
2. **BookingContext.jsx** - Manage booking cart and state

---

## 🚀 Implementation Workflow

### Phase 1: Project Setup
1. Create root configuration files
2. Initialize backend with dependencies
3. Initialize frontend with Vite
4. Configure Tailwind CSS

### Phase 2: Backend Core
1. Set up MongoDB connection
2. Create Mongoose models
3. Implement authentication middleware
4. Create basic routes and controllers

### Phase 3: Notification System
1. Set up email service with Nodemailer
2. Configure Twilio SMS service
3. Create notification utilities
4. Integrate with booking flow

### Phase 4: Payment Integration
1. Set up Razorpay SDK
2. Create payment routes
3. Implement payment verification
4. Add payment notifications

### Phase 5: Frontend Development
1. Set up routing
2. Create authentication pages
3. Build booking interface
4. Implement admin dashboard
5. Add notification preferences UI

### Phase 6: Testing & Deployment
1. Test all notification triggers
2. Verify payment flow
3. Test booking workflow
4. Prepare for deployment

---

## 📝 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Gmail account (for email) or SMTP server
- Twilio account (for SMS)
- Razorpay account (for payments)

### Backend Setup
```bash
cd backend
npm install
# Configure .env file
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### Email Configuration
1. Enable 2FA on Gmail
2. Generate App-Specific Password
3. Add credentials to .env

### SMS Configuration
1. Create Twilio account
2. Get Account SID and Auth Token
3. Purchase phone number
4. Add credentials to .env

### Payment Configuration
1. Create Razorpay account
2. Get API keys from dashboard
3. Add credentials to .env

---

## 🎯 Key Features Summary

✅ User authentication with JWT
✅ Service browsing and booking
✅ Razorpay payment integration (UPI support)
✅ Email notifications for all booking events
✅ SMS alerts for critical updates
✅ Admin dashboard for management
✅ User notification preferences
✅ Responsive design with Tailwind CSS
✅ Booking reminders (24h before appointment)
✅ Payment confirmation notifications

---

## 📊 Notification Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Database
    participant Email
    participant SMS
    participant Payment

    User->>Frontend: Register Account
    Frontend->>Backend: POST /api/auth/register
    Backend->>Database: Create User
    Backend->>Email: Send Welcome Email
    Backend->>SMS: Send Welcome SMS
    Backend->>Frontend: Success Response

    User->>Frontend: Book Service
    Frontend->>Backend: POST /api/bookings
    Backend->>Database: Create Booking
    Backend->>Payment: Create Order
    Payment->>Backend: Order ID
    Backend->>Frontend: Payment Details

    User->>Frontend: Complete Payment
    Frontend->>Backend: POST /api/payments/verify
    Backend->>Payment: Verify Signature
    Backend->>Database: Update Booking
    Backend->>Email: Send Confirmation
    Backend->>SMS: Send Confirmation
    Backend->>Frontend: Success

    Note over Backend,SMS: 24h before appointment
    Backend->>Email: Send Reminder
    Backend->>SMS: Send Reminder
```

---

## ✅ Next Steps

Ready to proceed with implementation in **Code mode** to create:
1. All directory structures
2. Configuration files with notification support
3. Package.json files with enhanced dependencies
4. Database models with notification tracking
5. Notification utility services
6. Backend routes and controllers
7. Frontend with Vite and Tailwind CSS
8. Complete notification integration

This enhanced plan now includes comprehensive email and SMS notification features integrated throughout the booking workflow.