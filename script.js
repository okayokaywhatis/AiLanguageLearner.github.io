// AI Language Mentor - Main JavaScript Application
class AILanguageMentor {
    constructor() {
        this.currentUser = this.loadUserData();
        this.currentPage = 'dashboard';
        this.currentLanguage = 'Spanish';
        this.scenario = 'travel';
        this.vocabularyWords = this.loadVocabulary();
        this.grammarLessons = this.loadGrammarLessons();
        this.challenges = this.loadChallenges();
        this.conversationHistory = [];
        this.currentStory = [];
        this.flashcardIndex = 0;
        this.quizIndex = 0;
        this.draggedWord = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeDashboard();
        this.startProgressTracking();
        this.initializeCharts();
        this.loadConversationHistory();
    }

    // Data Management
    loadUserData() {
        const defaultUser = {
            name: 'Language Learner',
            level: 5,
            points: 1250,
            streak: 7,
            fluency: 85,
            wordsLearned: 142,
            lastActive: new Date().toISOString(),
            achievements: [],
            statistics: {
                conversationsCompleted: 23,
                vocabularyMastered: 247,
                grammarExercises: 45,
                totalTimeSpent: 1200 // minutes
            }
        };
        
        const saved = localStorage.getItem('user_data');
        return saved ? JSON.parse(saved) : defaultUser;
    }

    saveUserData() {
        localStorage.setItem('user_data', JSON.stringify(this.currentUser));
        this.updateUI();
    }

    loadVocabulary() {
        const defaultVocabulary = [
            { id: 1, spanish: 'Hola', english: 'Hello', phonetic: '[OH-lah]', example: '¡Hola! ¿Cómo estás?', exampleEng: 'Hello! How are you?', difficulty: 'easy', mastered: true, timesSeen: 5, correctAnswers: 4 },
            { id: 2, spanish: 'Gracias', english: 'Thank you', phonetic: '[GRAH-see-ahs]', example: 'Muchas gracias por tu ayuda.', exampleEng: 'Thank you very much for your help.', difficulty: 'easy', mastered: true, timesSeen: 8, correctAnswers: 7 },
            { id: 3, spanish: 'Por favor', english: 'Please', phonetic: '[por fah-VOR]', example: 'Por favor, ¿dónde está el baño?', exampleEng: 'Please, where is the bathroom?', difficulty: 'easy', mastered: false, timesSeen: 3, correctAnswers: 2 },
            { id: 4, spanish: 'Buenos días', english: 'Good morning', phonetic: '[BWAY-nos DEE-ahs]', example: 'Buenos días, ¿cómo está?', exampleEng: 'Good morning, how are you?', difficulty: 'easy', mastered: true, timesSeen: 6, correctAnswers: 6 },
            { id: 5, spanish: 'Adiós', english: 'Goodbye', phonetic: '[ah-DEE-ohs]', example: 'Adiós, nos vemos mañana.', exampleEng: 'Goodbye, see you tomorrow.', difficulty: 'easy', mastered: true, timesSeen: 4, correctAnswers: 4 },
            { id: 6, spanish: 'Lo siento', english: 'Sorry', phonetic: '[loh see-EHN-toh]', example: 'Lo siento, llego tarde.', exampleEng: 'Sorry, I\'m late.', difficulty: 'medium', mastered: false, timesSeen: 2, correctAnswers: 1 },
            { id: 7, spanish: '¿Cómo estás?', english: 'How are you?', phonetic: '[KOH-moh ehs-TAHS]', example: '¿Cómo estás hoy?', exampleEng: 'How are you today?', difficulty: 'easy', mastered: true, timesSeen: 7, correctAnswers: 6 },
            { id: 8, spanish: 'Me llamo', english: 'My name is', phonetic: '[meh YAH-moh]', example: 'Me llamo María.', exampleEng: 'My name is María.', difficulty: 'easy', mastered: true, timesSeen: 5, correctAnswers: 5 },
            { id: 9, spanish: '¿Dónde está?', english: 'Where is?', phonetic: '[DOHN-deh ehs-TAH]', example: '¿Dónde está la estación?', exampleEng: 'Where is the station?', difficulty: 'medium', mastered: false, timesSeen: 3, correctAnswers: 2 },
            { id: 10, spanish: 'Cuánto cuesta', english: 'How much does it cost?', phonetic: '[KWAHN-toh KWEHS-tah]', example: '¿Cuánto cuesta este libro?', exampleEng: 'How much does this book cost?', difficulty: 'medium', mastered: false, timesSeen: 2, correctAnswers: 1 }
        ];
        
        const saved = localStorage.getItem('vocabulary_data');
        return saved ? JSON.parse(saved) : defaultVocabulary;
    }

    saveVocabulary() {
        localStorage.setItem('vocabulary_data', JSON.stringify(this.vocabularyWords));
    }

    loadGrammarLessons() {
        const defaultLessons = [
            { id: 1, title: 'Present Tense', description: 'Regular verbs conjugation', progress: 100, locked: false, completed: true },
            { id: 2, title: 'Past Tense', description: 'Preterite vs Imperfect', progress: 60, locked: false, completed: false },
            { id: 3, title: 'Future Tense', description: 'Simple future structure', progress: 0, locked: true, completed: false },
            { id: 4, title: 'Subjunctive Mood', description: 'Expressing wishes and doubts', progress: 0, locked: true, completed: false }
        ];
        
        const saved = localStorage.getItem('grammar_lessons');
        return saved ? JSON.parse(saved) : defaultLessons;
    }

    saveGrammarLessons() {
        localStorage.setItem('grammar_lessons', JSON.stringify(this.grammarLessons));
    }

    loadChallenges() {
        const defaultChallenges = [
            { id: 1, title: '5-Minute Conversation', description: 'Hold a 5-minute conversation in Spanish', points: 50, completed: true, progress: 100 },
            { id: 2, title: 'Vocabulary Master', description: 'Learn 10 new words today', points: 30, completed: false, progress: 70 },
            { id: 3, title: 'Grammar Champion', description: 'Complete 3 grammar exercises with 90%+ accuracy', points: 75, completed: false, progress: 0 }
        ];
        
        const saved = localStorage.getItem('daily_challenges');
        return saved ? JSON.parse(saved) : defaultChallenges;
    }

    saveChallenges() {
        localStorage.setItem('daily_challenges', JSON.stringify(this.challenges));
    }

    loadConversationHistory() {
        const saved = localStorage.getItem('conversation_history');
        this.conversationHistory = saved ? JSON.parse(saved) : [];
        this.displayConversationHistory();
    }

    saveConversationHistory() {
        localStorage.setItem('conversation_history', JSON.stringify(this.conversationHistory));
    }

    // Event Listeners
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                this.navigateToPage(page);
            });
        });

        // Conversation Practice
        const sendBtn = document.getElementById('sendBtn');
        const messageInput = document.getElementById('messageInput');
        const voiceBtn = document.getElementById('voiceBtn');
        const scenarioSelect = document.getElementById('scenarioSelect');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendMessage());
        }

        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
            
            // Auto-resize textarea
            messageInput.addEventListener('input', () => {
                messageInput.style.height = 'auto';
                messageInput.style.height = Math.min(messageInput.scrollHeight, 100) + 'px';
            });
        }

        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.toggleVoiceRecording());
        }

        if (scenarioSelect) {
            scenarioSelect.addEventListener('change', (e) => {
                this.scenario = e.target.value;
                this.changeScenario();
            });
        }

        // Suggestion chips
        document.querySelectorAll('.suggestion-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                messageInput.value = e.target.textContent;
                messageInput.focus();
            });
        });

        // Vocabulary Tabs
        document.querySelectorAll('.vocabulary-tabs .tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.target.dataset.tab;
                this.switchVocabularyTab(tab);
            });
        });

        // Flashcard
        const flashcard = document.getElementById('flashcard');
        if (flashcard) {
            flashcard.addEventListener('click', () => this.flipFlashcard());
        }

        // Flashcard difficulty buttons
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const difficulty = e.currentTarget.dataset.difficulty;
                this.rateFlashcard(difficulty);
            });
        });

        // Quiz options
        document.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.selectQuizOption(e.target);
            });
        });

        // Grammar lessons
        document.querySelectorAll('.lesson-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const lessonId = parseInt(e.currentTarget.dataset.lessonId);
                this.startGrammarLesson(lessonId);
            });
        });

        // Grammar practice
        const grammarCheckBtn = document.querySelector('.grammar-practice .check-btn');
        if (grammarCheckBtn) {
            grammarCheckBtn.addEventListener('click', () => this.checkGrammarAnswer());
        }

        // Exercise tabs
        document.querySelectorAll('.exercise-tabs .tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.target.dataset.tab;
                this.switchExerciseTab(tab);
            });
        });

        // Sentence unscrambler
        this.setupDragAndDrop();

        // Story builder
        const addSentenceBtn = document.querySelector('.add-sentence-btn');
        if (addSentenceBtn) {
            addSentenceBtn.addEventListener('click', () => this.addStorySentence());
        }

        // Unscramble controls
        document.querySelectorAll('.unscramble-controls .control-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (e.target.classList.contains('reset-btn')) {
                    this.resetUnscramble();
                } else if (e.target.classList.contains('check-btn')) {
                    this.checkUnscrambleAnswer();
                } else if (e.target.classList.contains('hint-btn')) {
                    this.showUnscrambleHint();
                }
            });
        });

        // Search and filter
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterWords(e.target.value);
            });
        }

        const filterSelect = document.querySelector('.filter-select');
        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => {
                this.filterWordsByStatus(e.target.value);
            });
        }
    }

    // Navigation
    navigateToPage(page) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');

        // Update pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });
        document.getElementById(page).classList.add('active');

        this.currentPage = page;
        
        // Page-specific initialization
        if (page === 'dashboard') {
            this.updateDashboardStats();
        } else if (page === 'vocabulary') {
            this.initializeVocabulary();
        } else if (page === 'grammar') {
            this.updateGrammarProgress();
        } else if (page === 'exercises') {
            this.initializeExercises();
        }
    }

    // Dashboard
    initializeDashboard() {
        this.updateDashboardStats();
        this.updateRecentActivity();
    }

    updateDashboardStats() {
        // Update stat cards with current user data
        const statCards = document.querySelectorAll('.stat-card');
        if (statCards[0]) {
            statCards[0].querySelector('h3').textContent = `${this.currentUser.streak} Day Streak`;
        }
        if (statCards[1]) {
            statCards[1].querySelector('h3').textContent = `${this.currentUser.points.toLocaleString()} Points`;
        }
        if (statCards[2]) {
            statCards[2].querySelector('h3').textContent = `${this.currentUser.fluency}% Fluency`;
        }
        if (statCards[3]) {
            statCards[3].querySelector('h3').textContent = `${this.currentUser.wordsLearned} Words`;
        }
    }

    updateRecentActivity() {
        const activities = [
            { type: 'completed', title: 'Completed Travel Conversation', description: 'Earned 50 points', time: '2 hours ago' },
            { type: 'vocabulary', title: 'Learned 15 new words', description: 'Vocabulary Booster', time: '5 hours ago' },
            { type: 'grammar', title: 'Grammar Lesson: Past Tense', description: 'Score: 90%', time: 'Yesterday' }
        ];

        const activityList = document.querySelector('.activity-list');
        if (activityList) {
            activityList.innerHTML = activities.map(activity => `
                <div class="activity-item">
                    <div class="activity-icon ${activity.type}">
                        <i class="fas fa-${this.getActivityIcon(activity.type)}"></i>
                    </div>
                    <div class="activity-details">
                        <h4>${activity.title}</h4>
                        <p>${activity.description} • ${activity.time}</p>
                    </div>
                </div>
            `).join('');
        }
    }

    getActivityIcon(type) {
        const icons = {
            completed: 'check',
            vocabulary: 'book',
            grammar: 'spell-check'
        };
        return icons[type] || 'star';
    }

    // Charts
    initializeCharts() {
        const ctx = document.getElementById('progressChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Study Time (minutes)',
                        data: [30, 45, 60, 35, 50, 40, 55],
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        tension: 0.4,
                        fill: true
                    }, {
                        label: 'Words Learned',
                        data: [5, 8, 12, 6, 10, 7, 15],
                        borderColor: '#22d3ee',
                        backgroundColor: 'rgba(34, 211, 238, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'top',
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    }

    // Conversation Practice
    sendMessage() {
        const input = document.getElementById('messageInput');
        const message = input.value.trim();
        
        if (!message) return;

        // Add user message
        this.addMessageToChat(message, 'user');
        
        // Clear input
        input.value = '';
        input.style.height = 'auto';

        // Simulate AI processing
        this.showLoadingOverlay();
        
        setTimeout(() => {
            this.processUserMessage(message);
            this.hideLoadingOverlay();
        }, 1000);
    }

    addMessageToChat(message, sender) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-${sender === 'user' ? 'user' : 'robot'}"></i>
            </div>
            <div class="message-content">
                <p>${this.formatMessage(message)}</p>
                <div class="message-time">${sender === 'user' ? 'You' : 'AI Mentor'} • ${time}</div>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Save to history
        this.conversationHistory.push({
            message,
            sender,
            timestamp: new Date().toISOString(),
            scenario: this.scenario
        });
        
        this.saveConversationHistory();
    }

    formatMessage(message) {
        // Highlight target language words
        if (this.currentPage === 'conversation') {
            return message.replace(/\b(Hola|Gracias|Por favor|Buenos días|Adiós|¿Cómo estás?)\b/g, 
                '<span class="language-target">$1</span>');
        }
        return message;
    }

    processUserMessage(message) {
        // Simulate AI response based on scenario and message content
        const response = this.generateAIResponse(message);
        const corrections = this.analyzeMessage(message);
        
        // Add AI response
        this.addMessageToChat(response, 'ai');
        
        // Update feedback panel
        this.updateFeedbackPanel(message, corrections);
        
        // Update corrections if any
        if (corrections.length > 0) {
            this.updateCorrectionsList(corrections);
        }
        
        // Award points for practice
        this.awardPoints(5, 'Conversation Practice');
    }

    generateAIResponse(userMessage) {
        const responses = {
            travel: [
                "¡Excelente! When traveling, it's important to know how to ask for directions. Try saying '¿Dónde está el hotel?'",
                "Great job! For hotel reservations, you might want to say 'Quiero hacer una reservación'.",
                "Perfect! When ordering food, remember to say 'Me gustaría ordenar...' instead of just pointing."
            ],
            business: [
                "Muy bien! In business meetings, it's polite to say 'Es un placer conocerle'.",
                "Excellent! For professional emails, start with 'Estimado/a' followed by the person's name.",
                "Great! When discussing projects, use 'proyecto' for project and 'fecha límite' for deadline."
            ],
            casual: [
                "¡Buen trabajo! Casual conversations often start with '¿Qué tal?' or '¿Cómo te va?'",
                "Nice! To talk about hobbies, say 'Me gusta...' followed by the activity.",
                "Perfect! For making plans, use '¿Quieres...?' to invite someone."
            ],
            restaurant: [
                "¡Perfecto! When ordering, say 'Me gustaría ordenar...' for a polite request.",
                "Great! To ask for the menu, say '¿Me trae el menú, por favor?'",
                "Excellent! For the bill, ask 'La cuenta, por favor' at the end."
            ],
            emergency: [
                "¡Importante! In emergencies, say '¡Ayuda!' for help or '¡Llame a una ambulancia!' for an ambulance.",
                "Crucial! To say you don't feel well, use 'No me siento bien'.",
                "Good! To ask for a doctor, say '¿Dónde hay un médico?'"
            ]
        };
        
        const scenarioResponses = responses[this.scenario] || responses.casual;
        return scenarioResponses[Math.floor(Math.random() * scenarioResponses.length)];
    }

    analyzeMessage(message) {
        const corrections = [];
        
        // Simple grammar and vocabulary checks
        const commonErrors = [
            { incorrect: /hablo/gi, correct: 'hablé', explanation: 'Use past tense for yesterday\'s actions' },
            { incorrect: /es/gi, correct: 'está', explanation: 'Use está for location, es for characteristics' },
            { incorrect: /los dias/gi, correct: 'los días', explanation: 'Remember accent marks in días' }
        ];
        
        commonErrors.forEach(error => {
            if (error.incorrect.test(message)) {
                corrections.push({
                    incorrect: message.match(error.incorrect)[0],
                    correct: error.correct,
                    explanation: error.explanation
                });
            }
        });
        
        return corrections;
    }

    updateFeedbackPanel(message, corrections) {
        const feedbackContent = document.getElementById('feedbackContent');
        if (!feedbackContent) return;
        
        if (corrections.length === 0) {
            feedbackContent.innerHTML = `
                <div class="feedback-message correct">
                    <i class="fas fa-check-circle"></i>
                    <span>Great job! Your message is grammatically correct. Keep up the excellent work!</span>
                </div>
            `;
        } else {
            feedbackContent.innerHTML = corrections.map(correction => `
                <div class="correction-item">
                    <span class="incorrect">${correction.incorrect}</span>
                    <span class="correct">→ ${correction.correct}</span>
                    <div style="margin-top: 0.5rem; font-size: 0.75rem; color: var(--text-secondary);">
                        ${correction.explanation}
                    </div>
                </div>
            `).join('');
        }
    }

    updateCorrectionsList(corrections) {
        const correctionsList = document.getElementById('correctionsList');
        if (!correctionsList) return;
        
        const currentCorrections = correctionsList.querySelectorAll('.correction-item');
        
        corrections.forEach(correction => {
            const correctionItem = document.createElement('div');
            correctionItem.className = 'correction-item';
            correctionItem.innerHTML = `
                <span class="incorrect">${correction.incorrect}</span>
                <span class="correct">→ ${correction.correct}</span>
            `;
            
            if (currentCorrections.length >= 5) {
                currentCorrections[0].remove();
            }
            
            correctionsList.insertBefore(correctionItem, correctionsList.firstChild);
        });
    }

    changeScenario() {
        // Add system message about scenario change
        const chatMessages = document.getElementById('chatMessages');
        const systemMessage = document.createElement('div');
        systemMessage.className = 'message ai-message';
        systemMessage.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>Scenario changed to: <strong>${this.scenario.charAt(0).toUpperCase() + this.scenario.slice(1)}</strong>. Let's practice!</p>
                <div class="message-time">AI Mentor • Just now</div>
            </div>
        `;
        chatMessages.appendChild(systemMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    toggleVoiceRecording() {
        const voiceBtn = document.getElementById('voiceBtn');
        
        if (voiceBtn.classList.contains('recording')) {
            voiceBtn.classList.remove('recording');
            this.showToast('Voice recording stopped', 'warning');
        } else {
            voiceBtn.classList.add('recording');
            this.showToast('Voice recording started... (Feature requires Web Speech API)', 'warning');
            
            // Simulate voice input after 3 seconds
            setTimeout(() => {
                voiceBtn.classList.remove('recording');
                const messageInput = document.getElementById('messageInput');
                messageInput.value = 'Hola, ¿cómo estás?';
                this.showToast('Voice input simulated', 'success');
            }, 3000);
        }
    }

    displayConversationHistory() {
        // Display saved conversation history if on conversation page
        if (this.currentPage === 'conversation' && this.conversationHistory.length > 0) {
            const chatMessages = document.getElementById('chatMessages');
            // Keep only the AI welcome message and add recent history
            const recentHistory = this.conversationHistory.slice(-5);
            
            recentHistory.forEach(msg => {
                const messageDiv = document.createElement('div');
                messageDiv.className = `message ${msg.sender}-message`;
                messageDiv.innerHTML = `
                    <div class="message-avatar">
                        <i class="fas fa-${msg.sender === 'user' ? 'user' : 'robot'}"></i>
                    </div>
                    <div class="message-content">
                        <p>${this.formatMessage(msg.message)}</p>
                        <div class="message-time">${msg.sender === 'user' ? 'You' : 'AI Mentor'} • ${new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    </div>
                `;
                chatMessages.appendChild(messageDiv);
            });
            
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }

    // Vocabulary
    initializeVocabulary() {
        this.updateWordList();
        this.initializeFlashcards();
        this.initializeQuiz();
    }

    switchVocabularyTab(tab) {
        // Update tab buttons
        document.querySelectorAll('.vocabulary-tabs .tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.vocabulary-container .tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tab).classList.add('active');

        if (tab === 'flashcards') {
            this.initializeFlashcards();
        } else if (tab === 'quiz') {
            this.initializeQuiz();
        } else if (tab === 'wordlist') {
            this.updateWordList();
        }
    }

    initializeFlashcards() {
        const unmastered = this.vocabularyWords.filter(word => !word.mastered);
        if (unmastered.length === 0) {
            this.flashcardIndex = 0;
        } else {
            this.flashcardIndex = Math.floor(Math.random() * unmastered.length);
        }
        
        this.updateFlashcard();
        this.updateFlashcardProgress();
    }

    updateFlashcard() {
        const flashcard = document.getElementById('flashcard');
        if (!flashcard) return;
        
        const word = this.vocabularyWords[this.flashcardIndex];
        if (!word) return;
        
        flashcard.classList.remove('flipped');
        
        flashcard.querySelector('.word-main').textContent = word.spanish;
        flashcard.querySelector('.word-phonetic').textContent = word.phonetic;
        flashcard.querySelector('.word-translation').textContent = word.english;
        flashcard.querySelector('.word-example').textContent = word.example;
        flashcard.querySelector('.word-example-eng').textContent = word.exampleEng;
    }

    flipFlashcard() {
        const flashcard = document.getElementById('flashcard');
        if (flashcard) {
            flashcard.classList.toggle('flipped');
        }
    }

    rateFlashcard(difficulty) {
        const word = this.vocabularyWords[this.flashcardIndex];
        if (!word) return;
        
        word.timesSeen++;
        
        if (difficulty === 'easy') {
            word.correctAnswers++;
            if (word.correctAnswers >= 3) {
                word.mastered = true;
                this.currentUser.wordsLearned++;
                this.showToast(`"${word.spanish}" mastered! +10 points`, 'success');
                this.awardPoints(10, 'Vocabulary Mastery');
            }
        } else if (difficulty === 'medium') {
            word.correctAnswers += 0.5;
        }
        
        this.saveVocabulary();
        this.saveUserData();
        
        // Move to next card
        const unmastered = this.vocabularyWords.filter(w => !w.mastered);
        if (unmastered.length > 0) {
            this.flashcardIndex = this.vocabularyWords.indexOf(unmastered[Math.floor(Math.random() * unmastered.length)]);
            this.updateFlashcard();
            this.updateFlashcardProgress();
        } else {
            this.showToast('All cards mastered! Great job!', 'success');
        }
    }

    updateFlashcardProgress() {
        const unmastered = this.vocabularyWords.filter(word => !word.mastered);
        const total = this.vocabularyWords.length;
        const mastered = total - unmastered.length;
        
        const progressFill = document.querySelector('.flashcard-progress .progress-fill');
        const progressText = document.querySelector('.flashcard-progress .progress-text');
        
        if (progressFill && progressText) {
            const percentage = (mastered / total) * 100;
            progressFill.style.width = `${percentage}%`;
            progressText.textContent = `${mastered} of ${total} cards`;
        }
    }

    initializeQuiz() {
        this.quizIndex = 0;
        this.generateQuizQuestion();
    }

    generateQuizQuestion() {
        const word = this.vocabularyWords[Math.floor(Math.random() * this.vocabularyWords.length)];
        
        const questionEl = document.querySelector('.quiz-question h3');
        const options = document.querySelectorAll('.quiz-option');
        
        if (questionEl) {
            questionEl.textContent = `What does "${word.spanish}" mean?`;
        }
        
        // Generate options
        const correctAnswer = word.english;
        const wrongAnswers = this.vocabularyWords
            .filter(w => w.id !== word.id)
            .map(w => w.english)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
        
        const allOptions = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);
        
        options.forEach((option, index) => {
            option.textContent = allOptions[index];
            option.classList.remove('correct', 'incorrect');
            option.onclick = () => this.selectQuizOption(option, correctAnswer);
        });
        
        this.updateQuizProgress();
    }

    selectQuizOption(selectedOption, correctAnswer) {
        const options = document.querySelectorAll('.quiz-option');
        
        options.forEach(option => {
            option.onclick = null; // Disable further clicks
        });
        
        if (selectedOption.textContent === correctAnswer) {
            selectedOption.classList.add('correct');
            this.showToast('Correct! +5 points', 'success');
            this.awardPoints(5, 'Quiz Answer');
        } else {
            selectedOption.classList.add('incorrect');
            // Show correct answer
            options.forEach(option => {
                if (option.textContent === correctAnswer) {
                    option.classList.add('correct');
                }
            });
        }
        
        // Move to next question after delay
        setTimeout(() => {
            this.quizIndex++;
            this.generateQuizQuestion();
        }, 2000);
    }

    updateQuizProgress() {
        const questionCounter = document.querySelector('.question-counter');
        const progressFill = document.querySelector('.quiz-progress .progress-fill');
        
        if (questionCounter && progressFill) {
            questionCounter.textContent = `Question ${this.quizIndex + 1} of 10`;
            progressFill.style.width = `${((this.quizIndex + 1) / 10) * 100}%`;
        }
    }

    updateWordList() {
        const wordList = document.querySelector('.word-list');
        if (!wordList) return;
        
        wordList.innerHTML = this.vocabularyWords.map(word => `
            <div class="word-item ${word.mastered ? 'mastered' : word.timesSeen > 0 ? 'learning' : 'new'}" data-word-id="${word.id}">
                <div class="word-info">
                    <span class="word-text">${word.spanish}</span>
                    <span class="word-translation">${word.english}</span>
                </div>
                <div class="word-status">
                    <i class="fas fa-${word.mastered ? 'star' : word.timesSeen > 0 ? 'book-open' : 'plus'}"></i>
                    <span>${word.mastered ? 'Mastered' : word.timesSeen > 0 ? 'Learning' : 'New'}</span>
                </div>
            </div>
        `).join('');
    }

    filterWords(searchTerm) {
        const wordItems = document.querySelectorAll('.word-item');
        
        wordItems.forEach(item => {
            const wordText = item.querySelector('.word-text').textContent.toLowerCase();
            const translation = item.querySelector('.word-translation').textContent.toLowerCase();
            
            if (wordText.includes(searchTerm.toLowerCase()) || translation.includes(searchTerm.toLowerCase())) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }

    filterWordsByStatus(status) {
        const wordItems = document.querySelectorAll('.word-item');
        
        wordItems.forEach(item => {
            if (status === 'all') {
                item.style.display = 'flex';
            } else {
                const itemStatus = item.classList.contains('mastered') ? 'mastered' : 
                                  item.classList.contains('learning') ? 'learning' : 'new';
                item.style.display = itemStatus === status ? 'flex' : 'none';
            }
        });
    }

    // Grammar
    updateGrammarProgress() {
        const lessonGrid = document.querySelector('.lesson-grid');
        if (!lessonGrid) return;
        
        lessonGrid.innerHTML = this.grammarLessons.map(lesson => `
            <div class="lesson-card ${lesson.completed ? 'completed' : lesson.progress > 0 ? 'in-progress' : 'locked'}" 
                 data-lesson-id="${lesson.id}">
                <div class="lesson-icon">
                    <i class="fas fa-${lesson.completed ? 'check-circle' : lesson.progress > 0 ? 'play-circle' : 'lock'}"></i>
                </div>
                <h3>${lesson.title}</h3>
                <p>${lesson.description}</p>
                <div class="lesson-progress">
                    <div class="progress-fill" style="width: ${lesson.progress}%"></div>
                </div>
            </div>
        `).join('');
    }

    startGrammarLesson(lessonId) {
        const lesson = this.grammarLessons.find(l => l.id === lessonId);
        if (!lesson || lesson.locked) return;
        
        this.showToast(`Starting ${lesson.title} lesson...`, 'success');
        
        // Update practice area with lesson-specific content
        this.updateGrammarPractice(lesson);
    }

    updateGrammarPractice(lesson) {
        const practicePrompt = document.querySelector('.practice-prompt h3');
        const sentencePractice = document.querySelector('.sentence-practice');
        
        if (practicePrompt && sentencePractice) {
            practicePrompt.textContent = `Correct the sentence (${lesson.title}):`;
            
            // Lesson-specific sentences
            const sentences = {
                'Present Tense': 'Yo <span class="error-highlight">hablo</span> español ayer.',
                'Past Tense': 'Ayer yo <span class="error-highlight">hablo</span> con mi amigo.',
                'Future Tense': 'Mañana <span class="error-highlight">voy</span> estudiar español.',
                'Subjunctive Mood': 'Espero que tú <span class="error-highlight">estás</span> bien.'
            };
            
            sentencePractice.innerHTML = sentences[lesson.title] || sentences['Present Tense'];
        }
    }

    checkGrammarAnswer() {
        const textarea = document.querySelector('.grammar-practice textarea');
        const feedbackArea = document.querySelector('.practice-feedback');
        
        if (!textarea || !feedbackArea) return;
        
        const userAnswer = textarea.value.trim();
        
        if (!userAnswer) {
            this.showToast('Please enter an answer', 'warning');
            return;
        }
        
        // Simple validation (in real app, would be more sophisticated)
        const isCorrect = this.validateGrammarAnswer(userAnswer);
        
        const feedbackMessage = feedbackArea.querySelector('.feedback-message');
        if (isCorrect) {
            feedbackMessage.className = 'feedback-message correct';
            feedbackMessage.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>Excellent! Your answer is correct. +10 points</span>
            `;
            this.awardPoints(10, 'Grammar Exercise');
            textarea.value = '';
        } else {
            feedbackMessage.className = 'feedback-message incorrect';
            feedbackMessage.innerHTML = `
                <i class="fas fa-times-circle"></i>
                <span>Not quite! Remember to use the correct tense. Try again!</span>
            `;
        }
    }

    validateGrammarAnswer(answer) {
        // Simple validation for demo
        const correctAnswers = [
            'yo hablé español ayer',
            'ayer yo hablé con mi amigo',
            'mañana voy a estudiar español',
            'espero que tú estés bien'
        ];
        
        return correctAnswers.some(correct => 
            answer.toLowerCase().includes(correct.toLowerCase().split(' ').slice(-2).join(' '))
        );
    }

    // Interactive Exercises
    initializeExercises() {
        this.setupDragAndDrop();
        this.initializeStoryBuilder();
    }

    switchExerciseTab(tab) {
        // Update tab buttons
        document.querySelectorAll('.exercise-tabs .tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.exercises-container .tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(tab).classList.add('active');
    }

    // Sentence Unscrambler
    setupDragAndDrop() {
        const wordTiles = document.querySelectorAll('.word-tile');
        const dropZones = document.querySelectorAll('.drop-zone');
        
        wordTiles.forEach(tile => {
            tile.addEventListener('dragstart', (e) => {
                this.draggedWord = e.target;
                e.target.classList.add('dragging');
            });
            
            tile.addEventListener('dragend', (e) => {
                e.target.classList.remove('dragging');
            });
        });
        
        dropZones.forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                zone.classList.add('drag-over');
            });
            
            zone.addEventListener('dragleave', () => {
                zone.classList.remove('drag-over');
            });
            
            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                zone.classList.remove('drag-over');
                
                if (this.draggedWord && !zone.hasChildNodes()) {
                    zone.appendChild(this.draggedWord);
                }
            });
        });
    }

    resetUnscramble() {
        const wordBank = document.querySelector('.word-bank');
        const dropZones = document.querySelectorAll('.drop-zone');
        
        // Move all words back to word bank
        dropZones.forEach(zone => {
            if (zone.hasChildNodes()) {
                wordBank.appendChild(zone.firstChild);
            }
        });
        
        // Shuffle word bank
        const words = Array.from(wordBank.children);
        words.sort(() => Math.random() - 0.5);
        wordBank.innerHTML = '';
        words.forEach(word => wordBank.appendChild(word));
    }

    checkUnscrambleAnswer() {
        const dropZones = document.querySelectorAll('.drop-zone');
        const answer = Array.from(dropZones)
            .map(zone => zone.firstChild ? zone.firstChild.textContent : '')
            .join(' ')
            .toLowerCase();
        
        const correctAnswer = 'yo estoy aprendiendo español';
        
        if (answer === correctAnswer) {
            this.showToast('Correct! Well done! +15 points', 'success');
            this.awardPoints(15, 'Sentence Unscrambled');
            
            // Reset after delay
            setTimeout(() => this.resetUnscramble(), 2000);
        } else {
            this.showToast('Not quite right. Try again!', 'error');
        }
    }

    showUnscrambleHint() {
        this.showToast('Hint: Start with "Yo" (I)', 'warning');
        this.awardPoints(-2, 'Hint Used');
    }

    // Story Builder
    initializeStoryBuilder() {
        this.currentStory = [
            { author: 'ai', text: 'Había una vez un estudiante que quería aprender español...' }
        ];
        this.updateStoryDisplay();
    }

    addStorySentence() {
        const textarea = document.querySelector('.story-input textarea');
        const sentence = textarea.value.trim();
        
        if (!sentence) {
            this.showToast('Please write a sentence', 'warning');
            return;
        }
        
        // Add user sentence
        this.currentStory.push({ author: 'user', text: sentence });
        
        // Generate AI response
        setTimeout(() => {
            const aiResponse = this.generateStoryContinuation(sentence);
            this.currentStory.push({ author: 'ai', text: aiResponse });
            this.updateStoryDisplay();
        }, 1000);
        
        this.updateStoryDisplay();
        textarea.value = '';
        
        this.awardPoints(8, 'Story Contribution');
    }

    generateStoryContinuation(userSentence) {
        const continuations = [
            'De repente, algo inesperado sucedió...',
            'Mientras tanto, en otro lugar de la ciudad...',
            'Lo que no sabía era que su vida estaba a punto de cambiar...',
            'Con determinación, decidió que ese era el momento...',
            'Las estrellas parecían brillar con más intensidad esa noche...'
        ];
        
        return continuations[Math.floor(Math.random() * continuations.length)];
    }

    updateStoryDisplay() {
        const storyContent = document.getElementById('storyContent');
        if (!storyContent) return;
        
        storyContent.innerHTML = this.currentStory.map(sentence => `
            <div class="story-sentence ${sentence.author}-sentence">
                <span class="sentence-author">${sentence.author === 'ai' ? 'AI' : 'You'}:</span>
                <span class="sentence-text">${sentence.text}</span>
            </div>
        `).join('');
        
        storyContent.scrollTop = storyContent.scrollHeight;
    }

    // Gamification
    awardPoints(points, reason) {
        this.currentUser.points += points;
        
        if (points > 0) {
            this.showToast(`+${points} points - ${reason}`, 'success');
        } else {
            this.showToast(`${points} points - ${reason}`, 'warning');
        }
        
        // Check for level up
        if (this.currentUser.points >= this.currentUser.level * 300) {
            this.currentUser.level++;
            this.showToast(`🎉 Level Up! You're now level ${this.currentUser.level}!`, 'success');
        }
        
        this.saveUserData();
    }

    startProgressTracking() {
        // Update streak daily
        const lastActive = new Date(this.currentUser.lastActive);
        const today = new Date();
        
        if (lastActive.toDateString() !== today.toDateString()) {
            const yesterday = new Date(today);
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (lastActive.toDateString() === yesterday.toDateString()) {
                this.currentUser.streak++;
            } else {
                this.currentUser.streak = 1;
            }
            
            this.currentUser.lastActive = today.toISOString();
            this.saveUserData();
        }
    }

    // UI Helpers
    showLoadingOverlay() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.add('active');
        }
    }

    hideLoadingOverlay() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.classList.remove('active');
        }
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        if (!toast || !toastMessage) return;
        
        toastMessage.textContent = message;
        toast.className = `toast ${type} show`;
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    updateUI() {
        this.updateDashboardStats();
        this.updateUserLevel();
    }

    updateUserLevel() {
        const userLevel = document.querySelector('.user-level');
        if (userLevel) {
            userLevel.textContent = `Level ${this.currentUser.level}`;
        }
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    const app = new AILanguageMentor();
    
    // Make app globally available for debugging
    window.app = app;
    
    // Show welcome message
    setTimeout(() => {
        app.showToast('Welcome back! Ready to learn Spanish today?', 'success');
    }, 1000);
});

// Utility functions
function navigateToPage(page) {
    if (window.app) {
        window.app.navigateToPage(page);
    }
}

// Service Worker for PWA functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
