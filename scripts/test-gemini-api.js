#!/usr/bin/env node

/**
 * Test script for Gemini API connection
 * Usage: node scripts/test-gemini-api.js YOUR_API_KEY
 */

const https = require('https');

const API_KEY = process.argv[2] || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!API_KEY) {
  console.error('❌ Error: Please provide an API key');
  console.log('Usage: node scripts/test-gemini-api.js YOUR_API_KEY');
  console.log('Or set NEXT_PUBLIC_GEMINI_API_KEY environment variable');
  process.exit(1);
}

const testPrompt = {
  contents: [
    {
      parts: [
        {
          text: "You are WanderWise, a friendly Indian travel assistant. Respond with: 'Hello! I'm WanderWise, ready to help you explore incredible India! 🇮🇳 What destination interests you?'"
        }
      ]
    }
  ]
};

const postData = JSON.stringify(testPrompt);

const options = {
  hostname: 'generativelanguage.googleapis.com',
  port: 443,
  path: `/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

console.log('🔄 Testing Gemini API connection...');

const req = https.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      
      if (res.statusCode === 200) {
        const reply = response?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) {
          console.log('✅ API Connection Successful!');
          console.log('🤖 WanderWise Response:');
          console.log(reply);
          console.log('\n🎉 Your travel chatbot is ready to use!');
        } else {
          console.log('⚠️  API connected but unexpected response format');
          console.log('Response:', JSON.stringify(response, null, 2));
        }
      } else {
        console.log(`❌ API Error (${res.statusCode}):`, response?.error?.message || data);
        
        if (res.statusCode === 400) {
          console.log('💡 Tip: Check if your API key is correct and active');
        } else if (res.statusCode === 403) {
          console.log('💡 Tip: Your API key might not have permission for this model');
        }
      }
    } catch (error) {
      console.log('❌ Error parsing response:', error.message);
      console.log('Raw response:', data);
    }
  });
});

req.on('error', (error) => {
  console.log('❌ Network Error:', error.message);
  console.log('💡 Tip: Check your internet connection');
});

req.write(postData);
req.end();
