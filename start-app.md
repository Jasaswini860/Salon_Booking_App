# 🚀 Starting the Salon Booking Application

## ⚠️ PowerShell Execution Policy Issue

You're encountering a PowerShell execution policy restriction. Here are the solutions:

### Solution 1: Enable Script Execution (Recommended for Development)

Open PowerShell as Administrator and run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then restart your terminal and proceed with the installation steps below.

### Solution 2: Use Command Prompt Instead

Use Command Prompt (cmd.exe) instead of PowerShell for running npm commands.

---

## 📦 Installation Steps

### Step 1: Install Backend Dependencies

Open a terminal in the project root and run:

```bash
cd backend
npm install
```

Wait for all dependencies to install (this may take a few minutes).

### Step 2: Install Frontend Dependencies

Open a **new terminal** window/tab and run:

```bash
cd frontend
npm install
```

Wait for all dependencies to install.

---

## 🚀 Starting the Application

### Option A: Start Both Servers Separately (Recommended)

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run dev
```

You should see:
```
Server running in development mode on port 5000
MongoDB Connected: ...
```

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Option B: Manual Start Commands

If you prefer to start them one at a time:

1. **Start Backend First:**
   ```bash
   cd c:/Salon_Booking/backend
   node server.js
   ```

2. **Then Start Frontend (in new terminal):**
   ```bash
   cd c:/Salon_Booking/frontend
   npm run dev
   ```

---

## 🌐 Accessing the Application

Once both servers are running:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **API Test**: http://localhost:5000/ (should show API info)

---

## ⚙️ Before Starting - Important Configuration

### 1. MongoDB Setup

You need MongoDB running. Choose one:

**Option A: Local MongoDB**
- Install MongoDB Community Edition
- Start MongoDB service
- Use connection string: `mongodb://localhost:27017/salon_booking`

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Get connection string
4. Update `.env` file with your connection string

### 2. Update .env File

Open the `.env` file in the root directory and update:

```env
# REQUIRED: Update this with your MongoDB connection
MONGODB_URI=mongodb://localhost:27017/salon_booking
# OR for Atlas: mongodb+srv://username:password@cluster.mongodb.net/salon_booking

# REQUIRED: Change this to a secure random string
JWT_SECRET=your_secure_random_string_here_change_this

# OPTIONAL: For payment features (get from razorpay.com)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# OPTIONAL: For email notifications (Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password

# OPTIONAL: For SMS notifications (get from twilio.com)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890
```

---

## 🐛 Troubleshooting

### Backend won't start

**Error: "Cannot find module"**
```bash
cd backend
npm install
```

**Error: "MongoDB connection failed"**
- Check if MongoDB is running
- Verify `MONGODB_URI` in `.env` file
- For local MongoDB: Start MongoDB service
- For Atlas: Check connection string and IP whitelist

### Frontend won't start

**Error: "Cannot find module"**
```bash
cd frontend
npm install
```

**Error: "Port 5173 already in use"**
- Close other Vite/React apps
- Or change port in `vite.config.js`

### PowerShell Script Execution Error

Run PowerShell as Administrator:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Or use Command Prompt (cmd.exe) instead.

---

## ✅ Verification Checklist

Before starting, ensure:

- [ ] Node.js is installed (check: `node --version`)
- [ ] npm is installed (check: `npm --version`)
- [ ] MongoDB is running (local or Atlas)
- [ ] `.env` file is configured
- [ ] Backend dependencies installed (`backend/node_modules` exists)
- [ ] Frontend dependencies installed (`frontend/node_modules` exists)

---

## 📝 Quick Start Commands Summary

```bash
# Terminal 1 - Backend
cd backend
npm install          # First time only
npm run dev         # Start backend server

# Terminal 2 - Frontend  
cd frontend
npm install          # First time only
npm run dev         # Start frontend server
```

---

## 🎯 What to Expect

### Backend (http://localhost:5000)
- API server running
- MongoDB connected
- Routes available at `/api/*`

### Frontend (http://localhost:5173)
- React application
- Home page with salon services
- Login/Register pages
- Booking interface
- Admin dashboard (for admin users)

---

## 📞 Need Help?

1. Check the error messages in the terminal
2. Verify all environment variables in `.env`
3. Ensure MongoDB is running
4. Check that ports 5000 and 5173 are available
5. Review SETUP.md for detailed troubleshooting

---

**Ready to start? Follow the installation steps above!** 🚀