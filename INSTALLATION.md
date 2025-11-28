# Installation Instructions

## Step-by-Step Installation Guide

### Prerequisites Check
Before starting, ensure you have:
- Windows 10/11 OS
- Internet connection
- Administrator access (if needed)

---

## Installation Steps

### Step 1: Open Terminal/PowerShell
1. Press `Win + R`
2. Type: `powershell` or `cmd`
3. Press Enter

### Step 2: Navigate to Project Directory
```powershell
cd c:\Users\m9963\EXAM INTERN
```

### Step 3: Install Node.js Dependencies
```powershell
npm install
```

**This will install:**
- express: 4.18.2 (Web framework)
- mongoose: 7.5.0 (MongoDB driver)
- cors: 2.8.5 (Cross-origin support)
- body-parser: 1.20.2 (Request parsing)
- dotenv: 16.3.1 (Environment variables)
- nodemon: 3.0.1 (Auto-reload for development)

**Time to complete:** 2-5 minutes (depends on internet speed)

### Step 4: Verify Installation
```powershell
npm list
```

**Expected Output:**
```
internship-management-system@1.0.0
├── body-parser@1.20.2
├── cors@2.8.5
├── dotenv@16.3.1
├── express@4.18.2
├── mongoose@7.5.0
└── nodemon@3.0.1 (dev)
```

---

## MongoDB Setup

### Option A: Local MongoDB (Recommended for Development)

#### Step 1: Download MongoDB Community Server
1. Visit: https://www.mongodb.com/try/download/community
2. Select Windows platform
3. Download the installer
4. Run installer
5. Follow installation wizard

#### Step 2: Start MongoDB
**Option 1 - Automatic (if installed as service):**
```powershell
net start MongoDB
```

**Option 2 - Manual:**
```powershell
mongod
```

Keep this terminal running while using the app.

#### Step 3: Verify Connection
```powershell
mongo
```

You should see `>` prompt if connected.

---

### Option B: MongoDB Atlas (Cloud Database)

#### Step 1: Create Account
1. Visit: https://www.mongodb.com/cloud/atlas
2. Click "Sign Up"
3. Create account with email
4. Verify email

#### Step 2: Create Cluster
1. Click "Create a Deployment"
2. Choose Free Tier
3. Select region near you
4. Click "Create Cluster"
5. Wait for cluster to be ready (2-5 minutes)

#### Step 3: Get Connection String
1. Click "Connect"
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database password

#### Step 4: Update .env
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/internship-db
```

---

## Verify Everything is Ready

### Run This Checklist
```powershell
# 1. Check Node version
node --version
# Expected: v14.0.0 or higher

# 2. Check npm version
npm --version
# Expected: 6.0.0 or higher

# 3. Check installed packages
npm list

# 4. Check MongoDB connection (separate terminal)
mongod

# 5. In another terminal, start server
npm start
```

---

## Common Installation Issues

### Issue 1: npm command not found
**Solution:**
- Reinstall Node.js
- Add Node to PATH
- Restart PowerShell

### Issue 2: Module not found errors
**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Remove node_modules
Remove-Item -Recurse node_modules

# Reinstall
npm install
```

### Issue 3: MongoDB connection failed
**Solution:**
- Ensure MongoDB is running
- Check connection string in .env
- Verify MongoDB is installed

### Issue 4: Port 5000 already in use
**Solution:**
- Change PORT in .env to 5001
- Or find and kill process using port 5000

```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with number)
taskkill /PID <PID> /F
```

---

## After Installation

### First Run
1. Start MongoDB (if local)
2. Open terminal in project folder
3. Run: `npm start`
4. Open browser: http://localhost:5000

### For Development
```powershell
# Auto-reload on file changes
npm run dev
```

---

## Folder Structure After Installation

```
EXAM INTERN/
├── node_modules/              ← Created by npm install
│   ├── express/
│   ├── mongoose/
│   ├── cors/
│   ├── body-parser/
│   ├── dotenv/
│   └── nodemon/
├── package.json               ← Dependency list
├── package-lock.json          ← Exact versions (auto-created)
├── server.js
├── .env
├── models/
├── routes/
└── public/
```

---

## Next Steps

1. **Verify Installation**
   ```powershell
   npm start
   ```

2. **Check if Server Starts**
   - You should see MongoDB connection message
   - Should see server running on port 5000

3. **Test Frontend**
   - Go to http://localhost:5000
   - Form should display

4. **Test API**
   - Open Postman
   - Import Internship_API_Postman_Collection.json
   - Test endpoints

---

## Uninstallation (if needed)

### Remove Node Modules
```powershell
Remove-Item -Recurse node_modules
```

### Remove .npm
```powershell
npm cache clean --force
```

### Uninstall Node.js
1. Go to Control Panel
2. Programs and Features
3. Find Node.js
4. Click Uninstall

---

## Installing Specific Versions

If you need specific package versions:

```powershell
# Install specific express version
npm install express@4.18.2

# Install dev dependency
npm install --save-dev nodemon

# Update all packages
npm update

# Check for outdated packages
npm outdated
```

---

## Production vs Development

### Development Dependencies
Used during development only:
- nodemon (auto-reload)

### Production Dependencies
Needed in production:
- express
- mongoose
- cors
- body-parser
- dotenv

---

## Troubleshooting Checklist

- [ ] Node.js installed
- [ ] npm working
- [ ] npm install completed successfully
- [ ] node_modules folder created
- [ ] MongoDB running
- [ ] .env file configured
- [ ] npm start runs without errors
- [ ] http://localhost:5000 loads
- [ ] Form displays correctly
- [ ] Postman collection imports

---

## Support

**Having Issues?**

1. Check Node.js: `node --version`
2. Check npm: `npm --version`
3. Check MongoDB: `mongod --version`
4. Review error messages carefully
5. Check QUICK_START.md for help
6. Check README.md for more info

---

**Installation Complete!** 🎉

Your application is ready to run.

Next: Open terminal and run `npm start`
