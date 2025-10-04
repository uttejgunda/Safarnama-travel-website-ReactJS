# WanderWise Travel Chatbot - API Setup Guide

## 🚀 Quick Setup

Your travel chatbot is ready! Just follow these steps to connect it with Google's Gemini AI:

### 1. Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

### 2. Set Up Environment Variables

Create a `.env.local` file in your project root and add:

```bash
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
```

**Important:** Replace `your_api_key_here` with your actual API key from step 1.

### 3. Alternative: Browser Storage (Temporary)

If you don't want to create an environment file, you can:
1. Open your website
2. Click the chatbot icon
3. Enter your API key in the input field that appears
4. Click "Save" - it will be stored in your browser only

### 4. Start Your Application

```bash
npm run dev
```

Visit `http://localhost:3000` and click the chatbot icon in the bottom-right corner!

## 🌟 Features

Your WanderWise chatbot can:

- ✅ Create detailed multi-day itineraries for any Indian destination
- ✅ Recommend authentic local cuisine with descriptions
- ✅ Suggest adventure activities and experiences
- ✅ Provide information about local handicrafts and souvenirs
- ✅ Give travel tips, best seasons, and budget advice
- ✅ Answer questions about Indian tourism and culture

## 🎯 Sample Questions to Try

- "Plan a 5-day itinerary for Goa"
- "What local food should I try in Rajasthan?"
- "Best time to visit Kerala backwaters"
- "Adventure activities in Himachal Pradesh"
- "What handicrafts to buy in Jaipur"
- "Budget travel tips for South India"

## 🔧 Troubleshooting

**API Key Issues:**
- Make sure your API key is correct and active
- Check that you've set `NEXT_PUBLIC_GEMINI_API_KEY` in `.env.local`
- Restart your development server after adding the environment variable

**Chatbot Not Responding:**
- Verify your internet connection
- Check the browser console for any error messages
- Try refreshing the page

## 🛡️ Security Note

- Never commit your `.env.local` file to version control
- Keep your API key private and secure
- The `.env.local` file is already in `.gitignore` for your protection

Enjoy exploring India with WanderWise! 🇮🇳✨
