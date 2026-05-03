# 🚀 Salon Booking Application - Setup Guide

This guide will help you set up and run the Full-Stack Salon Booking Application on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Git** - [Download](https://git-scm.com/)
- **npm** or **yarn** package manager (comes with Node.js)

## 🔧 Installation Steps

### 1. Clone or Navigate to the Project

```bash
cd Salon_Booking
```

### 2. Backend Setup

#### Install Backend Dependencies

```bash
cd backend
npm install
```

#### Configure Environment Variables

The `.env` file is already created in the root directory. Update it with your actual credentials:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database - Update with your MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/salon_booking
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/salon_booking

# JWT Authentication - Change this to a secure random string
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Razorpay Payment Gateway
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Email Configuration (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_specific_password
EMAIL_FROM=Salon Booking <noreply@salonbooking.com>

# SMS Configuration (Twilio)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

#### Start Backend Server

```bash
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window/tab:

#### Install Frontend Dependencies

```bash
cd frontend
npm install
```

#### Start Frontend Development Server

```bash
npm run dev
```

The frontend application will start on `http://localhost:5173`

## 🔐 Third-Party Service Setup

### MongoDB Setup

#### Option 1: Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:
   - **Windows**: MongoDB should start automatically as a service
   - **macOS**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`
3. Use connection string: `mongodb://localhost:27017/salon_booking`

#### Option 2: MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get connection string and update `MONGODB_URI` in `.env`

### Email Setup (Gmail)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Select "Mail" and "Other (Custom name)"
   - Generate password
3. Update `.env`:
   - `EMAIL_USER`: Your Gmail address
   - `EMAIL_PASSWORD`: The generated app password (16 characters)

### SMS Setup (Twilio)

1. Create account at [Twilio](https://www.twilio.com/try-twilio)
2. Get a free trial phone number
3. From Twilio Console Dashboard:
   - Copy **Account SID**
   - Copy **Auth Token**
   - Copy your **Twilio Phone Number**
4. Update `.env` with these credentials

### Payment Setup (Razorpay)

1. Create account at [Razorpay](https://razorpay.com/)
2. Navigate to Settings → API Keys
3. Generate Test/Live API Keys
4. Update `.env`:
   - `RAZORPAY_KEY_ID`: Your Key ID
   - `RAZORPAY_KEY_SECRET`: Your Key Secret

## 🧪 Testing the Application

### Test Backend API

Open your browser or Postman and test:

```
http://localhost:5000/
```

You should see:
```json
{
  "message": "Salon Booking API",
  "version": "1.0.0",
  "status": "running"
}
```

### Test Frontend

Open your browser:

```
http://localhost:5173
```

You should see the Salon Booking homepage.

## 📝 Available Scripts

### Backend Scripts

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
```

### Frontend Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

## 🗂️ Project Structure

```
Salon_Booking/
├── backend/
│   ├── config/          # Database configuration
│   ├── models/          # Mongoose schemas (User, Service, Booking)
│   ├── routes/          # API routes (auth, services, bookings, payments)
│   ├── controllers/     # Business logic (to be implemented)
│   ├── middleware/      # Auth and error handling
│   ├── utils/           # Email and SMS services
│   ├── server.js        # Entry point
│   └── package.json
│
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # State management
│   │   ├── api/         # API integration
│   │   ├── styles/      # CSS files
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── .env                 # Environment variables
├── .gitignore
├── README.md
├── PLAN.md
└── SETUP.md
```

## 🎯 Next Steps

### For Development

1. **Implement Controllers**: Create business logic in `backend/controllers/`
2. **Connect Routes**: Uncomment and connect routes in `backend/server.js`
3. **API Integration**: Update frontend API calls in `frontend/src/api/`
4. **Add Features**: Implement booking flow, payment processing, etc.

### For Production

1. **Environment Variables**: Update `.env` with production credentials
2. **Build Frontend**: Run `npm run build` in frontend directory
3. **Deploy Backend**: Deploy to services like Heroku, Railway, or DigitalOcean
4. **Deploy Frontend**: Deploy to Vercel, Netlify, or similar
5. **Database**: Use MongoDB Atlas for production database

## 🐛 Troubleshooting

### Backend won't start

- Check if MongoDB is running
- Verify `.env` file exists and has correct values
- Check if port 5000 is available
- Run `npm install` again

### Frontend won't start

- Check if port 5173 is available
- Run `npm install` again
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`

### Database connection error

- Verify MongoDB is running
- Check `MONGODB_URI` in `.env`
- For Atlas, verify IP whitelist and credentials

### Email not sending

- Verify Gmail app password is correct
- Check 2FA is enabled on Gmail
- Verify `EMAIL_USER` and `EMAIL_PASSWORD` in `.env`

### SMS not sending

- Verify Twilio credentials
- Check trial account limitations
- Verify phone number format (+1234567890)

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Razorpay Documentation](https://razorpay.com/docs/)
- [Twilio Documentation](https://www.twilio.com/docs)
- [Nodemailer Documentation](https://nodemailer.com/)

## 🤝 Support

If you encounter any issues:

1. Check this setup guide thoroughly
2. Review the error messages carefully
3. Check the console logs (both frontend and backend)
4. Verify all environment variables are set correctly

## ✅ Verification Checklist

Before starting development, ensure:

- [ ] Node.js and npm are installed
- [ ] MongoDB is running (local or Atlas)
- [ ] Backend dependencies installed (`backend/node_modules` exists)
- [ ] Frontend dependencies installed (`frontend/node_modules` exists)
- [ ] `.env` file configured with all required variables
- [ ] Backend server starts without errors
- [ ] Frontend server starts without errors
- [ ] Can access backend API at http://localhost:5000
- [ ] Can access frontend at http://localhost:5173

---

**Happy Coding! 🚀**