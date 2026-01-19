# 🚀 Streamify - Complete Setup & Startup Guide

## **Quick Start (Windows)**

### Option 1: One-Click Startup (Recommended)
1. **Double-click** `start.bat` in the project root folder
2. Two command windows will open automatically
3. Wait 30 seconds for both servers to start
4. Open http://localhost:5173 in your browser

### Option 2: Manual Startup
**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Should show: "Server is running on port 5001"
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Should show: "Local: http://localhost:5173"
```

---

## **If You Still Get Network Errors**

### **Step 1: Check if Backend is Running**
```bash
# Open PowerShell and run:
netstat -ano | findstr :5001
```
If nothing shows, the backend isn't running. Start it first.

### **Step 2: Clear Port Conflicts**
```bash
# Kill all Node processes:
taskkill /F /IM node.exe

# Wait 5 seconds, then restart servers
```

### **Step 3: Check .env File**
Make sure backend/.env has these lines:
```
PORT=5001
MONGO_URI=mongodb://localhost:27017/streamify
NODE_ENV=development
```

### **Step 4: Clear Frontend Cache**
```bash
cd frontend
rm -r node_modules/.vite
npm run dev
```

---

## **URLs to Access**

| Service | URL | Port |
|---------|-----|------|
| Frontend | http://localhost:5173 | 5173 |
| Backend API | http://localhost:5001 | 5001 |

---

## **Common Issues & Solutions**

### **"Network Error" when trying to chat**
- ✅ Backend is not running → Start it first
- ✅ Ports are blocked → Kill node processes and restart
- ✅ Firewall blocking → Check Windows Firewall settings

### **"Port 5173 is in use"**
```bash
taskkill /F /IM node.exe
# Then restart frontend
```

### **"Cannot connect to MongoDB"**
- Make sure MongoDB is installed and running
- Check MONGO_URI in backend/.env

### **CORS Errors**
- Backend is already handling CORS for ports 5173-5175
- No additional configuration needed

---

## **Permanent Fix Applied**

✅ **Fixed in your code:**
- Axios is configured correctly to use `http://localhost:5001/api`
- CORS is enabled on backend for all dev ports
- Startup script created for one-click startup

## **To Use the Quick Start Script**

Just double-click `start.bat` in your project root folder!

---

## **Getting Help**

If you still have issues:
1. Check that both terminal windows show no errors
2. Wait 30 seconds after starting for services to initialize
3. Refresh the browser (Ctrl+F5 to clear cache)
4. Check that your .env files are properly configured
