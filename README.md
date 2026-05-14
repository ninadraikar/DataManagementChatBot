# DMI Chat Agent — Deployment Guide

## What's included

| File | Purpose |
|---|---|
| `wix-chat-widget.html` | The chat UI embed for Wix |
| `backend/server.js` | Node.js/Express API that calls Claude |
| `backend/package.json` | Dependencies |
| `backend/.env.example` | Environment variable template |

---

## Step 1: Get your Anthropic API Key

1. Go to https://console.anthropic.com
2. Create an account and go to **API Keys**
3. Click **Create Key** and copy it

---

## Step 2: Deploy the Backend (Render — free tier)

1. Push the `backend/` folder to a GitHub repo
2. Go to https://render.com and sign up (free)
3. Click **New → Web Service** and connect your GitHub repo
4. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** Node
5. Add environment variable:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key from Step 1
6. Deploy — Render gives you a URL like `https://dmi-chat-api.onrender.com`

> Alternative: Deploy to Vercel, Railway, or any Node.js host.

---

## Step 3: Update the Widget with your Backend URL

Open `wix-chat-widget.html` and find line ~178:

```javascript
const API_URL = "https://YOUR-BACKEND-URL.com/chat";
```

Replace with your actual Render URL:

```javascript
const API_URL = "https://dmi-chat-api.onrender.com/chat";
```

---

## Step 4: Add the Widget to Wix

1. Open your **Wix Editor**
2. Click **Add (+)** on the left panel
3. Go to **Embed & Social → HTML iFrame**
4. In the HTML settings panel, click **Enter Code**
5. Paste the entire contents of `wix-chat-widget.html`
6. Resize the iframe to cover the full page (position it fixed bottom-right):
   - Width: ~400px, Height: ~600px
   - Position: bottom-right corner
   - Check **"Stretch to full width"** OFF
7. Preview and publish

> Tip: In Wix, set the iframe element to **"Fixed position"** so it floats over the page content.

---

## Testing

Visit your backend health endpoint to confirm it's running:
```
https://your-backend-url.com/health
```
Should return: `{"status":"ok"}`

---

## Customizing the Agent

To change what the AI knows or how it responds, edit the `SYSTEM_PROMPT` in `backend/server.js`. You can:
- Add specific FAQ answers
- Include pricing details when available
- Add blog article summaries for more targeted responses
- Adjust tone (more formal/casual)

---

## Cost Estimates (Anthropic API)

- Each conversation turn costs roughly $0.001–$0.003 with Claude Sonnet
- 1,000 conversations/month ≈ $2–5
- Monitor usage at https://console.anthropic.com
