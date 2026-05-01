# 🌐 Hosting Tamtakos Bot for Free

Your bot is now ready to be hosted! Choose one of these free options:

---

## ⭐ Option 1: Railway.app (Recommended)

### **Why Railway?**
- ✅ $5 free credit per month (usually enough for small bots)
- ✅ **No sleep/downtime** - Your bot stays online 24/7
- ✅ Very reliable and fast
- ✅ Easy deployment with GitHub
- ✅ Automatic deployments on push
- ✅ Great logging and monitoring

### **Setup Steps:**

#### **1. Push Your Code to GitHub (if not already done)**

First, create a GitHub repository:

```bash
git init
git add .
git commit -m "Initial commit - Tamtakos Bot"
```

Then create a new repository on GitHub and push:
```bash
git remote add origin https://github.com/YOUR_USERNAME/tamtakos-bot.git
git branch -M main
git push -u origin main
```

#### **2. Deploy on Railway**

1. Go to **https://railway.app** and sign up (use GitHub login for easy setup)
2. Click **"New Project"**
3. Select **"Deploy from GitHub repo"**
4. Choose your `tamtakos-bot` repository
5. Railway will automatically detect it's a Node.js project
6. Click on your service, then go to the **"Variables"** tab
7. Add your environment variables:
   - Click **"New Variable"**
   - Add `DISCORD_TOKEN` = `your_bot_token_here`
   - Add `DISCORD_CLIENT_ID` = `your_client_id_here`
8. Railway will automatically deploy your bot!

✅ **Done!** Your bot is now online 24/7 with no sleep time!

#### **3. Monitor Your Bot**

- Check the **"Deployments"** tab to see build logs
- Check the **"Metrics"** tab to monitor resource usage
- Your bot typically costs **$1-3/month** (well within the $5 free credit)

#### **4. Auto-Deploy Updates**

Whenever you push changes to GitHub:
```bash
git add .
git commit -m "Update bot"
git push
```
Railway will automatically redeploy your bot! 🚀

---

## 🎨 Option 2: Render.com (Alternative)

### **Why Render?**
- ✅ Free tier available
- ✅ Automatic deployments from GitHub
- ⚠️ **Sleeps after 15 minutes of inactivity** (restarts automatically when needed)

### **Setup Steps:**

1. Go to https://render.com and sign up (use GitHub login)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `tamtakos-bot`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node bot.js`
   - **Instance Type**: `Free`
5. Click **"Advanced"** and add environment variables:
   - `DISCORD_TOKEN` = `your_bot_token_here`
   - `CLIENT_ID` = `your_client_id_here`
6. Click **"Create Web Service"**

✅ **Done!** Your bot will be online!

**Note:** Free tier may spin down after 15 minutes of inactivity, but will restart automatically when a command is used.

---

## 🚀 Option 3: Fly.io (For Advanced Users)

### **Why Fly.io?**
- ✅ 3 free VMs (virtual machines)
- ✅ No sleep time
- ✅ Global deployment (faster response)
- ⚠️ Requires CLI installation

### **Setup Steps:**

1. Install Fly CLI: https://fly.io/docs/hands-on/install-flyctl/
2. Sign up: `flyctl auth signup`
3. In your project directory, run: `flyctl launch`
4. Set environment variables:
   ```bash
   flyctl secrets set DISCORD_TOKEN=your_token_here
   flyctl secrets set CLIENT_ID=your_client_id_here
   ```
5. Deploy: `flyctl deploy`

✅ **Done!** Your bot is deployed globally!

---

## 🎨 Option 4: Glitch.com (Not Recommended)

### **Why NOT Glitch?**
- ⚠️ Sleeps after 5 minutes of inactivity
- ⚠️ Requires external service to keep awake
- ✅ Completely free with no credit card

Only use if you're okay with potential downtime.

---

## 📝 Important Notes

### **Security:**
- ⚠️ **NEVER** commit your `.env` file to GitHub
- The `.gitignore` file is already configured to exclude it
- Always add environment variables through the hosting platform's dashboard

### **Monitoring:**
- Check your hosting dashboard for logs
- If the bot goes offline, check the logs for errors

### **Free Tier Comparison:**

| Platform | Sleep Time | Free Credit | Best For |
|----------|------------|-------------|----------|
| **Railway** ⭐ | ❌ No | $5/month | **Best overall** |
| **Fly.io** | ❌ No | 3 VMs | Advanced users |
| **Render** | ⚠️ Yes (15 min) | Unlimited | Backup option |
| **Glitch** | ⚠️ Yes (5 min) | Unlimited | Not recommended |

---

## 🎉 After Deployment

Once deployed, your bot will be online 24/7 (on Railway or Fly.io). You can use `/ltc` and `/paypal` commands anywhere on Discord!

**To update your bot:**
1. Make changes to your code locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update bot"
   git push
   ```
3. Railway/Render will automatically redeploy!

---

## 🆘 Troubleshooting

**Bot not responding?**
- Check the logs on your hosting platform dashboard
- Verify environment variables are set correctly (`DISCORD_TOKEN` and `CLIENT_ID`)
- Make sure the bot is running (check status on dashboard)

**Commands not showing?**
- Wait 1-2 minutes for Discord to register commands
- Make sure the bot is authorized to your account
- Check that the bot is online in the hosting dashboard

**Railway usage concerns?**
- Check the "Metrics" tab to see your monthly usage
- Small Discord bots typically use $1-3/month (well within free $5 credit)
- You'll get email alerts if you approach the limit

---

## 💡 Final Recommendation: Railway.app

For the best experience, use **Railway.app** because:
- ✅ No sleep time (24/7 uptime)
- ✅ Free $5 credit covers most small bots
- ✅ Easy GitHub integration
- ✅ Reliable and fast
- ✅ Automatic deployments
- ✅ Great logging and monitoring

Good luck! 🚀
