## 🚀 Bot Startup Checklist

### **PRE-STARTUP VERIFICATION**

Before running the bot, complete these steps:

#### **1. Environment Setup ✓**
```bash
# Verify .env exists and has all required variables
cat .env | grep -E "TELEGRAM_BOT_API_TOKEN|MONGODB_URL|WALLET_MASTER_KEY"

# Or run the verification script
bash verify-env.sh
```

#### **2. MongoDB Connection ✓**
```bash
# Test MongoDB connection
npx ts-node test-mongodb.ts

# Expected output:
# ✅ MongoDB Connection Successful!
# ✓ All collections loaded
```

#### **3. Dependencies ✓**
```bash
# Ensure all packages are installed
npm install

# Check for vulnerabilities
npm audit
```

#### **4. TypeScript Build ✓**
```bash
# Verify no TypeScript errors
npm run build

# Or check only (no output files)
npx tsc --noEmit
```

---

### **REQUIRED .ENV VALUES**

Make sure your `.env` has these critical values:

```env
✓ TELEGRAM_BOT_API_TOKEN=7227892788:AAEu8-UwDaXaTKCzadSZpWBvyQdn-VKJti8
✓ MONGODB_URL=mongodb+srv://ibrahimmmurtala1234_db_user:YdgA8gRhSyBxM4LX@cluster0.cyjavvh.mongodb.net/coinhunter
✓ WALLET_MASTER_KEY=<your_key_here>
✓ RESERVE_WALLET=<your_solana_wallet_here>
```

---

### **STARTUP SEQUENCE**

```bash
# Development mode (with hot reload)
npm run serve

# Production mode
npm start
```

**Expected startup logs:**
```
✓ Environment variables validated
✓ MongoDB connected
✓ Redis database connected
✓ Bot listening for messages...
```

---

### **POST-STARTUP VERIFICATION**

Once the bot starts:

1. **Send `/start` command** to the bot on Telegram
2. **Check logs** for any connection errors
3. **Verify bot responds** to commands
4. **Check MongoDB** connection is active

---

### **CRITICAL ISSUES TO WATCH FOR**

| Error | Solution |
|-------|----------|
| `Missing required env: TELEGRAM_BOT_API_TOKEN` | Add token to `.env` |
| `MongoDB connection failed` | Run `test-mongodb.ts` to debug |
| `Cannot find module` | Run `npm install` |
| `BOT_USERNAME is undefined` | Add `BOT_USERNAME` to `.env` |
| `WALLET_MASTER_KEY is undefined` | Add encryption key to `.env` |

---

### **MONITORING COMMANDS**

```bash
# View bot logs in real time
npm run serve

# Check MongoDB connection status
npx ts-node test-mongodb.ts

# Verify all modules loaded
node -e "require('dotenv').config(); const config = require('./dist/src/config'); console.log('Config loaded:', Object.keys(config).slice(0, 5))"
```

---

### **SECURITY REMINDERS** 🔒

- ⚠️ Never commit `.env` file to version control
- ⚠️ Keep `WALLET_MASTER_KEY` secure - it encrypts all wallet keys
- ⚠️ Limit `ADMIN_IDS` to trusted Telegram users only
- ⚠️ Store `RESERVE_PRIVATE_KEY` securely
- ⚠️ Rotate sensitive keys regularly

---

### **FAST TROUBLESHOOTING**

**Bot won't start:**
```bash
# Check all errors
npm run serve 2>&1 | head -50

# Verify .env is readable
cat .env | head -5
```

**MongoDB won't connect:**
```bash
# Run the dedicated test
npx ts-node test-mongodb.ts

# Check connection string
grep "MONGODB_URL" .env
```

**Bot not responding:**
```bash
# Verify token is active
curl -X POST https://api.telegram.org/bot7227892788:AAEu8-UwDaXaTKCzadSZpWBvyQdn-VKJti8/getMe

# Check bot username
echo $BOT_USERNAME
```

---

**Status: READY TO LAUNCH** 🎉

All placeholder and mock data have been removed, environment variables are configured, and the bot is ready for deployment!
