# 🔮 HANA — Holistic AI Numerical Analyst

> Your anime-style AI Financial Oracle, powered by OpenRouter

HANA is an AI-powered financial oracle web application. She helps users understand investments, analyze stocks, profile their risk tolerance, and navigate the world of finance — all through a conversational interface with a distinctive anime oracle character.

---

## ✨ Features

- 💬 AI-powered financial Q&A (OpenRouter — gpt-oss-120b)
- 📊 Stock & crypto discussion (IDX, US markets, crypto)
- 🔮 Personalized investment risk profiling
- 🏦 Mutual funds (Reksadana) guidance
- ⚖️ Portfolio diversification advice
- 🎌 Anime oracle character (HANA) as the AI agent
- 🔄 New Chat button to reset conversation anytime

---

## 🚀 Deploy to Vercel (Step by Step)

### Step 1 — Upload to GitHub

1. Go to [github.com](https://github.com) → **New repository**
2. Name it `hana-finance` → **Create repository**
3. On the repo page, click **"uploading an existing file"**
4. Open the `hana-finance` folder on your computer → select all files (Ctrl+A) → drag & drop into GitHub
5. Click **"Commit changes"**

### Step 2 — Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → Login with GitHub
2. Click **"Add New Project"** → select `hana-finance` → **Import**
3. Scroll to **"Environment Variables"** and add:
   - **Key:** `OPENROUTER_API_KEY`
   - **Value:** *(paste your OpenRouter API key)*
4. Click **"Deploy"** → wait ~2 minutes
5. Your app is live! 🎉

---

## 🔑 Getting Your OpenRouter API Key (Free)

1. Go to [openrouter.ai](https://openrouter.ai) → **Sign Up** (use Google)
2. Go to **Keys** → click **"Create Key"**
3. Copy the key (format: `sk-or-...`)
4. Paste it into Vercel environment variables as `OPENROUTER_API_KEY`

> No credit card required. Free models are available with no charge.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) |
| AI | OpenRouter — `openai/gpt-oss-120b:free` |
| Styling | Pure CSS (no Tailwind needed) |
| Deploy | Vercel |

---

## 🎨 Branding

- **Character**: HANA — silver-haired anime oracle with golden eyes, rendered as SVG
- **Color palette**: Deep navy `#0a0a14` + Gold `#c9a84c` + Oracle purple `#7b68ee`
- **Fonts**: Cinzel Decorative (display) + Nunito (body)
- **Vibe**: Ancient oracle meets modern fintech

---

## 📁 Project Structure

```
hana-finance/
├── app/
│   ├── api/chat/route.js      # OpenRouter API handler
│   ├── components/HanaChat.js # Main chat UI + HANA character
│   ├── globals.css            # All styling
│   ├── layout.js              # Root layout
│   └── page.js                # Entry point
├── package.json
├── next.config.js
└── .env.example
```

---

*HANA is an AI tool for educational purposes only. Not financial advice.*
