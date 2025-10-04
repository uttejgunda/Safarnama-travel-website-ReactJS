# WanderWise Travel Quiz - Integration Guide

## 🎯 Overview
A fully functional gamified travel quiz section for your website homepage featuring:
- ✅ Multiple-choice questions about heritage sites
- ✅ Real-time scoring system
- ✅ Badge system for milestones
- ✅ Demo leaderboard
- ✅ Responsive design with gradients and cards
- ✅ LocalStorage for persistent data
- ✅ Clean, modern UI

## 📁 Files Included

1. **`travel-quiz.html`** - Complete standalone quiz page
2. **`quiz-styles.css`** - Modular CSS for easy integration
3. **`quiz-script.js`** - JavaScript quiz logic
4. **`homepage-integration.html`** - Example homepage integration
5. **`README-Quiz-Integration.md`** - This integration guide

## 🚀 Quick Integration (3 Steps)

### Step 1: Add CSS and JavaScript
Add these lines to your HTML `<head>`:
```html
<link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
<link rel="stylesheet" href="quiz-styles.css">
```

Add this before closing `</body>`:
```html
<script src="quiz-script.js"></script>
```

### Step 2: Add Quiz Container
Add this div where you want the quiz to appear:
```html
<div id="wanderwise-quiz-container"></div>
```

### Step 3: Upload Files
Upload `quiz-styles.css` and `quiz-script.js` to your website directory.

## 🎮 Features

### Scoring System
- **10-20 points** per correct answer
- **+5 speed bonus** for quick answers (under 5 seconds)
- **Persistent scoring** using localStorage

### Badge System
- 🍼 **First Steps** - First correct answer
- 🔥 **Hot Streak** - 3 correct answers in a row
- 🎓 **Scholar** - Score 50+ points
- 🧭 **Explorer** - Complete the quiz
- 👑 **Master** - Perfect score
- ⚡ **Speed Demon** - Quick average response time

### Quiz Questions
8 carefully crafted questions about:
- UNESCO World Heritage Sites
- Ancient wonders
- Historical landmarks
- Cultural sites
- Geography and history

## 🎨 Customization

### Colors
Edit `quiz-styles.css` to change the color scheme:
```css
/* Main gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Score card gradient */
background: linear-gradient(135deg, #ff6b6b, #ee5a24);
```

### Questions
Edit `quiz-script.js` to add/modify questions:
```javascript
this.questions = [
    {
        question: "Your question here?",
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correct: 0, // Index of correct answer (0-3)
        points: 10
    }
    // Add more questions...
];
```

### Badges
Modify badge requirements in `checkBadges()` method:
```javascript
// Example: Change scholar badge requirement
if (!this.badges.scholar && this.score >= 100) { // Changed from 50 to 100
    this.badges.scholar = true;
    this.showNotification('🎓 Scholar Badge Earned!');
    this.updateBadgesDisplay();
}
```

## 📱 Responsive Design
- **Desktop**: Two-column layout with sidebar
- **Tablet**: Stacked layout
- **Mobile**: Optimized for touch interaction

## 🔧 Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 💾 Data Persistence
The quiz automatically saves:
- User's total score
- Earned badges
- Progress across sessions

Data is stored in browser's localStorage with keys:
- `wanderwise_score`
- `wanderwise_badges`

## 🎯 Demo Leaderboard
Includes sample players for demonstration:
- Alex Explorer (85 pts)
- Sarah Wanderer (78 pts)
- Mike Traveler (72 pts)
- Emma Globe (65 pts)
- User's score (dynamic)

## 🔄 Advanced Integration

### Custom Container ID
```javascript
// Initialize with custom container
const quiz = new WanderWiseQuiz('my-custom-quiz-container');
```

### Event Callbacks
Extend the class to add custom callbacks:
```javascript
class CustomQuiz extends WanderWiseQuiz {
    completeQuiz() {
        super.completeQuiz();
        // Your custom completion logic
        console.log('Quiz completed with score:', this.score);
    }
}
```

## 🎨 Styling Tips

### Match Your Brand
1. Update CSS variables for your brand colors
2. Change fonts in the CSS file
3. Modify border radius for different styling
4. Adjust spacing and sizing as needed

### Dark Mode Support
Add dark mode styles:
```css
@media (prefers-color-scheme: dark) {
    .wanderwise-quiz {
        background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
    }
}
```

## 🚀 Performance Tips
- Quiz loads instantly (no external API calls)
- Minimal DOM manipulation
- Efficient localStorage usage
- Optimized for mobile performance

## 📈 Analytics Integration
Track quiz engagement:
```javascript
// Add to selectAnswer method
gtag('event', 'quiz_answer', {
    'question_number': this.currentQuestion,
    'correct': selectedIndex === question.correct
});
```

## 🎉 Ready to Launch!
Your gamified travel quiz is ready to engage visitors and turn your homepage into an interactive learning experience. Users will love testing their knowledge while earning badges and competing on the leaderboard!

## 🆘 Support
If you need help customizing or have questions, the code is well-commented and modular for easy modification.
