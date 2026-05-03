# 🔐 Credentials Setup Guide

Complete guide for configuring email, SMS, and payment gateway credentials for the Salon Booking Application.

---

## 📧 Email Configuration (Gmail)

### Step 1: Enable 2-Factor Authentication

1. Go to your Google Account: https://myaccount.google.com/
2. Click on **Security** in the left sidebar
3. Under "Signing in to Google", click on **2-Step Verification**
4. Follow the prompts to enable 2FA (you'll need your phone)

### Step 2: Generate App Password

1. After enabling 2FA, go to: https://myaccount.google.com/apppasswords
2. Select **Mail** as the app
3. Select **Other (Custom name)** as the device
4. Enter "Salon Booking App" as the name
5. Click **Generate**
6. **Copy the 16-character password** (it will look like: `abcd efgh ijkl mnop`)

### Step 3: Update .env File

Open your `.env` file and update these lines:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_actual_email@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
EMAIL_FROM=Salon Booking <your_actual_email@gmail.com>
```

**Example:**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=johndoe@gmail.com
EMAIL_PASSWORD=abcd efgh ijkl mnop
EMAIL_FROM=Salon Booking <johndoe@gmail.com>
```

### Alternative Email Providers

#### Outlook/Hotmail
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_USER=your_email@outlook.com
EMAIL_PASSWORD=your_password
```

#### Yahoo Mail
```env
EMAIL_HOST=smtp.mail.yahoo.com
EMAIL_PORT=587
EMAIL_USER=your_email@yahoo.com
EMAIL_PASSWORD=your_app_password
```

---

## 📱 SMS Configuration (Twilio)

### Step 1: Create Twilio Account

1. Go to: https://www.twilio.com/try-twilio
2. Sign up for a free account
3. Verify your email and phone number

### Step 2: Get Your Credentials

1. After login, go to the **Console Dashboard**
2. You'll see:
   - **Account SID** (starts with AC...)
   - **Auth Token** (click to reveal)
3. Copy both values

### Step 3: Get a Phone Number

1. In the Twilio Console, click **Phone Numbers** → **Manage** → **Buy a number**
2. For free trial: You get one free number
3. Select a number with SMS capability
4. Copy the phone number (format: +1234567890)

### Step 4: Update .env File

```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890
```

**Example:**
```env
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcdef
TWILIO_AUTH_TOKEN=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
TWILIO_PHONE_NUMBER=+15551234567
```

### Important Notes for Twilio Free Trial:
- You can only send SMS to **verified phone numbers**
- To verify a number: Console → Phone Numbers → Verified Caller IDs
- Upgrade to paid account to send to any number

---

## 💳 Payment Gateway (Razorpay)

### Step 1: Create Razorpay Account

1. Go to: https://razorpay.com/
2. Click **Sign Up** and create an account
3. Complete KYC verification (required for live mode)

### Step 2: Get API Keys

1. Login to Razorpay Dashboard
2. Go to **Settings** → **API Keys**
3. For testing, use **Test Mode** keys
4. Click **Generate Test Key** if not already generated
5. Copy:
   - **Key ID** (starts with rzp_test_...)
   - **Key Secret** (click to reveal)

### Step 3: Update .env File

```env
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_secret_key_here
```

**Example:**
```env
RAZORPAY_KEY_ID=rzp_test_1234567890abcd
RAZORPAY_KEY_SECRET=abcdefghijklmnopqrstuvwxyz123456
```

### Test Mode vs Live Mode

**Test Mode (Development):**
- Use test keys (rzp_test_...)
- No real money transactions
- Use test cards for payment testing

**Live Mode (Production):**
- Use live keys (rzp_live_...)
- Real money transactions
- Requires completed KYC

### Test Card Details (Razorpay Test Mode)

```
Card Number: 4111 1111 1111 1111
CVV: Any 3 digits
Expiry: Any future date
Name: Any name
```

---

## 🔒 Security Best Practices

### 1. Never Commit .env File
The `.gitignore` already excludes `.env`, but double-check:
```bash
# Check if .env is ignored
git status
# .env should NOT appear in the list
```

### 2. Use Different Credentials for Production
- Development: Use test/sandbox credentials
- Production: Use live credentials with proper security

### 3. Rotate Credentials Regularly
- Change passwords every 3-6 months
- Regenerate API keys if compromised

### 4. Limit Access
- Only share credentials with authorized team members
- Use environment-specific credentials

---

## 🧪 Testing Your Configuration

### Test Email Service

Create a test file `test-email.js`:

```javascript
require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

transporter.sendMail({
  from: process.env.EMAIL_FROM,
  to: 'your_test_email@example.com',
  subject: 'Test Email',
  text: 'If you receive this, email is configured correctly!',
}, (error, info) => {
  if (error) {
    console.log('❌ Error:', error);
  } else {
    console.log('✅ Email sent:', info.messageId);
  }
});
```

Run: `node test-email.js`

### Test SMS Service

Create a test file `test-sms.js`:

```javascript
require('dotenv').config();
const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

client.messages
  .create({
    body: 'Test SMS from Salon Booking App',
    from: process.env.TWILIO_PHONE_NUMBER,
    to: '+919876543210', // Replace with your verified number
  })
  .then(message => console.log('✅ SMS sent:', message.sid))
  .catch(error => console.log('❌ Error:', error));
```

Run: `node test-sms.js`

### Test Razorpay

The application already has Razorpay integrated. Just use the test card details above when making a payment.

---

## 🐛 Troubleshooting

### Email Issues

**Error: "Invalid login: 535 Username and Password not accepted"**
- ✅ Make sure 2FA is enabled
- ✅ Use App Password, not regular password
- ✅ Remove spaces from App Password
- ✅ Check EMAIL_USER is correct

**Error: "Connection timeout"**
- ✅ Check EMAIL_HOST and EMAIL_PORT
- ✅ Check firewall/antivirus settings
- ✅ Try port 465 with `secure: true`

### SMS Issues

**Error: "Unable to create record: Authenticate"**
- ✅ Check TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN
- ✅ Make sure credentials are from the same account

**Error: "To number is not a valid mobile number"**
- ✅ Use E.164 format: +[country code][number]
- ✅ Example: +919876543210 (India)

**Error: "Permission to send an SMS has not been enabled"**
- ✅ Verify the recipient number in Twilio Console
- ✅ Or upgrade to paid account

### Razorpay Issues

**Error: "Invalid key_id"**
- ✅ Make sure you're using the correct key for the mode (test/live)
- ✅ Check for extra spaces in the key

**Payment fails in test mode**
- ✅ Use the test card: 4111 1111 1111 1111
- ✅ Make sure you're in test mode

---

## 📝 Complete .env Template

Here's a complete template with all credentials:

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
RAZORPAY_KEY_ID=rzp_test_your_key_id_here
RAZORPAY_KEY_SECRET=your_razorpay_secret_here

# Email Configuration (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_16_char_app_password
EMAIL_FROM=Salon Booking <your_email@gmail.com>

# SMS Configuration (Twilio)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173

# Salon Configuration
SALON_OWNER_EMAIL=owner@salonbooking.com
SALON_ADDRESS=123 Beauty Street, Fashion District, Mumbai, Maharashtra 400001
SALON_PHONE=+91 98765 43210
SALON_NAME=Glamour Salon & Spa
```

---

## 🚀 Quick Start Checklist

- [ ] Enable Gmail 2FA
- [ ] Generate Gmail App Password
- [ ] Update EMAIL_USER and EMAIL_PASSWORD in .env
- [ ] Create Twilio account
- [ ] Get Twilio credentials (SID, Token, Phone Number)
- [ ] Update TWILIO_* variables in .env
- [ ] Create Razorpay account
- [ ] Get Razorpay test keys
- [ ] Update RAZORPAY_* variables in .env
- [ ] Test email with test-email.js
- [ ] Test SMS with test-sms.js
- [ ] Test payment with test card
- [ ] Restart backend server: `npm run dev`

---

## 📞 Support

If you encounter issues:

1. **Email**: Check Gmail App Password setup
2. **SMS**: Verify phone numbers in Twilio Console
3. **Payment**: Use test mode and test cards
4. **General**: Check `.env` file for typos

For more help:
- Nodemailer: https://nodemailer.com/
- Twilio: https://www.twilio.com/docs
- Razorpay: https://razorpay.com/docs/

---

**Made with ❤️ by Bob**