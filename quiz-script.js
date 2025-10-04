// WanderWise Travel Quiz JavaScript
class WanderWiseQuiz {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.currentQuestion = 0;
        this.score = 0;
        this.correctStreak = 0;
        this.answeredQuestions = 0;
        this.startTime = Date.now();
        this.badges = {
            first: false,
            streak: false,
            scholar: false,
            explorer: false,
            master: false,
            speed: false
        };
        
        this.questions = [
            {
                question: "Which ancient wonder of the world was located in Alexandria, Egypt?",
                options: ["Hanging Gardens", "Lighthouse of Alexandria", "Colossus of Rhodes", "Statue of Zeus"],
                correct: 1,
                points: 10
            },
            {
                question: "Machu Picchu is located in which South American country?",
                options: ["Brazil", "Chile", "Peru", "Colombia"],
                correct: 2,
                points: 10
            },
            {
                question: "The Great Wall of China was primarily built during which dynasty?",
                options: ["Tang Dynasty", "Ming Dynasty", "Han Dynasty", "Qing Dynasty"],
                correct: 1,
                points: 15
            },
            {
                question: "Which UNESCO World Heritage site is known as the 'Rose City'?",
                options: ["Petra, Jordan", "Angkor Wat, Cambodia", "Taj Mahal, India", "Chichen Itza, Mexico"],
                correct: 0,
                points: 15
            },
            {
                question: "The ancient city of Pompeii was destroyed by which volcano?",
                options: ["Mount Etna", "Mount Vesuvius", "Stromboli", "Vulcano"],
                correct: 1,
                points: 10
            },
            {
                question: "Stonehenge is located in which English county?",
                options: ["Devon", "Cornwall", "Wiltshire", "Somerset"],
                correct: 2,
                points: 15
            },
            {
                question: "Which African country is home to the ancient rock-hewn churches of Lalibela?",
                options: ["Egypt", "Ethiopia", "Sudan", "Kenya"],
                correct: 1,
                points: 20
            },
            {
                question: "The Acropolis of Athens is dedicated primarily to which Greek goddess?",
                options: ["Hera", "Artemis", "Athena", "Aphrodite"],
                correct: 2,
                points: 15
            }
        ];
        
        this.init();
    }
    
    init() {
        this.loadGameData();
        this.renderQuiz();
        this.updateScoreDisplay();
        this.updateBadgesDisplay();
        this.updateLeaderboard();
    }
    
    renderQuiz() {
        this.container.innerHTML = `
            <div class="wanderwise-quiz">
                <div class="quiz-header">
                    <h2><i class="fas fa-globe-americas"></i> WanderWise Quiz</h2>
                    <p>Test your knowledge about world heritage sites and earn badges!</p>
                </div>

                <div class="quiz-dashboard">
                    <div class="quiz-main">
                        <div class="progress-bar">
                            <div class="progress-fill" id="progressFill"></div>
                        </div>

                        <div id="quizContainer">
                            <div class="question-card">
                                <div class="question-text">
                                    Welcome to the WanderWise Travel Quiz! Test your knowledge about world heritage sites and famous landmarks.
                                </div>
                                <button class="start-btn" id="startBtn">Start Quiz</button>
                            </div>
                        </div>

                        <div class="quiz-complete" id="quizComplete">
                            <h3>🎉 Quiz Complete!</h3>
                            <div class="final-score" id="finalScore">0</div>
                            <p>Congratulations on completing the quiz!</p>
                            <button class="restart-btn" id="restartBtn">Take Quiz Again</button>
                        </div>
                    </div>

                    <div class="quiz-sidebar">
                        <div class="score-card">
                            <h4><i class="fas fa-star"></i> Your Score</h4>
                            <div class="score-display" id="currentScore">0</div>
                            <p>Keep going to earn more points!</p>
                        </div>

                        <div class="badges-card">
                            <h4><i class="fas fa-medal"></i> Badges</h4>
                            <div class="badges-container" id="badgesContainer">
                                <div class="badge locked" data-badge="first" title="First Correct Answer">
                                    <i class="fas fa-baby"></i>
                                </div>
                                <div class="badge locked" data-badge="streak" title="3 Correct in a Row">
                                    <i class="fas fa-fire"></i>
                                </div>
                                <div class="badge locked" data-badge="scholar" title="Score 50+ Points">
                                    <i class="fas fa-graduation-cap"></i>
                                </div>
                                <div class="badge locked" data-badge="explorer" title="Complete Quiz">
                                    <i class="fas fa-compass"></i>
                                </div>
                                <div class="badge locked" data-badge="master" title="Perfect Score">
                                    <i class="fas fa-crown"></i>
                                </div>
                                <div class="badge locked" data-badge="speed" title="Quick Answers">
                                    <i class="fas fa-bolt"></i>
                                </div>
                            </div>
                        </div>

                        <div class="leaderboard-card">
                            <h4><i class="fas fa-trophy"></i> Leaderboard</h4>
                            <ul class="leaderboard-list" id="leaderboardList"></ul>
                        </div>
                    </div>
                </div>
                
                <div class="notification" id="notification"></div>
            </div>
        `;
        
        // Add event listeners
        document.getElementById('startBtn').addEventListener('click', () => this.startQuiz());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartQuiz());
    }
    
    loadGameData() {
        const savedScore = localStorage.getItem('wanderwise_score');
        const savedBadges = localStorage.getItem('wanderwise_badges');
        
        if (savedScore) {
            this.score = parseInt(savedScore);
        }
        
        if (savedBadges) {
            this.badges = JSON.parse(savedBadges);
        }
    }
    
    saveGameData() {
        localStorage.setItem('wanderwise_score', this.score.toString());
        localStorage.setItem('wanderwise_badges', JSON.stringify(this.badges));
    }
    
    startQuiz() {
        this.currentQuestion = 0;
        this.answeredQuestions = 0;
        this.correctStreak = 0;
        this.startTime = Date.now();
        this.showQuestion();
    }
    
    showQuestion() {
        if (this.currentQuestion >= this.questions.length) {
            this.completeQuiz();
            return;
        }

        const question = this.questions[this.currentQuestion];
        const container = document.getElementById('quizContainer');
        
        container.innerHTML = `
            <div class="question-card">
                <div class="question-text">${question.question}</div>
                <div class="options-container">
                    ${question.options.map((option, index) => 
                        `<button class="option-btn" onclick="wanderWiseQuizInstance.selectAnswer(${index})">${option}</button>`
                    ).join('')}
                </div>
                <button class="next-btn" id="nextBtn" onclick="wanderWiseQuizInstance.nextQuestion()" style="display: none;">Next Question</button>
            </div>
        `;

        this.updateProgress();
    }
    
    selectAnswer(selectedIndex) {
        const question = this.questions[this.currentQuestion];
        const options = document.querySelectorAll('.option-btn');
        const nextBtn = document.getElementById('nextBtn');
        
        // Disable all options
        options.forEach(option => option.style.pointerEvents = 'none');
        
        if (selectedIndex === question.correct) {
            options[selectedIndex].classList.add('correct');
            this.score += question.points;
            this.correctStreak++;
            
            // Check for speed bonus
            const timePerQuestion = (Date.now() - this.startTime) / (this.answeredQuestions + 1);
            if (timePerQuestion < 5000) {
                this.score += 5;
                this.showNotification('⚡ Speed Bonus! +5 points');
            }
            
            this.showNotification(`✅ Correct! +${question.points} points`);
            this.checkBadges();
        } else {
            options[selectedIndex].classList.add('incorrect');
            options[question.correct].classList.add('correct');
            this.correctStreak = 0;
            this.showNotification('❌ Incorrect! Try the next one.');
        }
        
        this.answeredQuestions++;
        this.updateScoreDisplay();
        nextBtn.style.display = 'block';
        this.saveGameData();
    }
    
    nextQuestion() {
        this.currentQuestion++;
        this.showQuestion();
    }
    
    completeQuiz() {
        document.getElementById('quizContainer').style.display = 'none';
        document.getElementById('quizComplete').style.display = 'block';
        document.getElementById('finalScore').textContent = this.score;
        
        // Award completion badge
        if (!this.badges.explorer) {
            this.badges.explorer = true;
            this.showNotification('🧭 Explorer Badge Earned!');
            this.updateBadgesDisplay();
        }
        
        // Check for perfect score
        const maxScore = this.questions.reduce((sum, q) => sum + q.points, 0);
        if (this.score >= maxScore && !this.badges.master) {
            this.badges.master = true;
            this.showNotification('👑 Master Badge Earned! Perfect Score!');
            this.updateBadgesDisplay();
        }
        
        this.updateLeaderboard();
        this.saveGameData();
    }
    
    restartQuiz() {
        document.getElementById('quizContainer').style.display = 'block';
        document.getElementById('quizComplete').style.display = 'none';
        this.startQuiz();
    }
    
    updateProgress() {
        const progress = (this.currentQuestion / this.questions.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
    }
    
    updateScoreDisplay() {
        document.getElementById('currentScore').textContent = this.score;
    }
    
    checkBadges() {
        // First correct answer
        if (!this.badges.first && this.score > 0) {
            this.badges.first = true;
            this.showNotification('👶 First Steps Badge Earned!');
            this.updateBadgesDisplay();
        }
        
        // 3 correct in a row
        if (!this.badges.streak && this.correctStreak >= 3) {
            this.badges.streak = true;
            this.showNotification('🔥 Hot Streak Badge Earned!');
            this.updateBadgesDisplay();
        }
        
        // Score 50+ points
        if (!this.badges.scholar && this.score >= 50) {
            this.badges.scholar = true;
            this.showNotification('🎓 Scholar Badge Earned!');
            this.updateBadgesDisplay();
        }
        
        // Speed demon
        const avgTime = (Date.now() - this.startTime) / (this.answeredQuestions || 1);
        if (!this.badges.speed && avgTime < 4000 && this.answeredQuestions >= 3) {
            this.badges.speed = true;
            this.showNotification('⚡ Speed Demon Badge Earned!');
            this.updateBadgesDisplay();
        }
    }
    
    updateBadgesDisplay() {
        Object.keys(this.badges).forEach(badgeType => {
            const badgeElement = document.querySelector(`[data-badge="${badgeType}"]`);
            if (this.badges[badgeType]) {
                badgeElement.classList.remove('locked');
                badgeElement.classList.add('earned');
            }
        });
    }
    
    showNotification(message) {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    
    updateLeaderboard() {
        const leaderboard = [
            { name: 'Alex Explorer', score: 85 },
            { name: 'Sarah Wanderer', score: 78 },
            { name: 'Mike Traveler', score: 72 },
            { name: 'Emma Globe', score: 65 },
            { name: 'You', score: this.score }
        ];
        
        leaderboard.sort((a, b) => b.score - a.score);
        
        const leaderboardList = document.getElementById('leaderboardList');
        leaderboardList.innerHTML = leaderboard.map((player, index) => `
            <li class="leaderboard-item" ${player.name === 'You' ? 'style="background: rgba(102, 126, 234, 0.1); border-radius: 5px;"' : ''}>
                <span><span class="player-rank">${index + 1}.</span>${player.name}</span>
                <span>${player.score} pts</span>
            </li>
        `).join('');
    }
}

// Global instance for onclick handlers
let wanderWiseQuizInstance;

// Initialize quiz when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if the quiz container exists
    const quizContainer = document.getElementById('wanderwise-quiz-container');
    if (quizContainer) {
        wanderWiseQuizInstance = new WanderWiseQuiz('wanderwise-quiz-container');
    }
});
