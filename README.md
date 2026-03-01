# AI Language Mentor 🎓

A comprehensive, interactive web application that serves as a personal AI-powered language teacher. Built with modern web technologies, this platform offers engaging, educational, and gamified language learning experiences.

## 🌟 Features

### 🗣️ Real-Time Conversation Practice
- **Interactive Chat**: Practice conversations with an AI mentor in your target language
- **Scenario-Based Learning**: Choose from travel, business, casual chat, restaurant, and emergency scenarios
- **Real-Time Feedback**: Instant grammar and vocabulary corrections with explanations
- **Voice Input Support**: Optional voice recognition for pronunciation practice (Web Speech API)
- **Smart Suggestions**: Quick phrase suggestions to get you started

### 📚 Vocabulary Booster
- **Interactive Flashcards**: Flip cards with phonetic pronunciation and example sentences
- **Adaptive Learning**: Words are marked as mastered based on your performance
- **Quiz Mode**: Test your knowledge with multiple-choice questions
- **Word List Management**: Search, filter, and track your vocabulary progress
- **Spaced Repetition**: Smart algorithm shows words based on your learning progress

### ✍️ Grammar Coach
- **Structured Lessons**: Progressive grammar lessons from basic to advanced
- **Interactive Exercises**: Practice sentence correction and grammar rules
- **Error Highlighting**: Visual feedback for grammatical mistakes
- **Progress Tracking**: Monitor your grammar learning journey

### 🎮 Interactive Exercises
- **Sentence Unscrambler**: Drag-and-drop game to practice word order
- **Story Builder**: Collaborative story writing with AI assistance
- **Daily Challenges**: Gamified tasks with rewards and leaderboards
- **Dynamic Content**: Exercises adapt to your skill level

### 📊 Gamification & Progress Tracking
- **Points System**: Earn points for completing activities
- **Streak Tracking**: Maintain daily learning streaks
- **Level Progression**: Advance through levels as you learn
- **Achievement System**: Unlock badges and milestones
- **Detailed Analytics**: Charts and statistics for your learning progress
- **Dashboard Overview**: Comprehensive view of your learning journey

## 🛠️ Technical Stack

### Frontend
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **Vanilla JavaScript**: No framework dependencies, pure JS implementation
- **Chart.js**: Data visualization for progress tracking
- **Font Awesome**: Icon library for UI elements

### Backend (Simulated)
- **LocalStorage**: Client-side data persistence
- **Service Worker**: PWA capabilities for offline use
- **JSON Data Structure**: Organized data management

### Design
- **Responsive Design**: Mobile-first approach with breakpoints
- **Modern UI**: Clean, playful interface with smooth animations
- **Accessibility**: WCAG compliant with semantic HTML and ARIA labels
- **Dark Mode Support**: Automatic theme detection

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional but recommended)

### Installation

1. **Clone or Download the Project**
   ```bash
   # If using git
   git clone <repository-url>
   cd ai-language-mentor
   ```

2. **Local Development Setup**
   
   **Option 1: Using Python (Recommended)**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   **Option 2: Using Node.js**
   ```bash
   # Install http-server globally
   npm install -g http-server
   
   # Run the server
   http-server -p 8000
   ```
   
   **Option 3: Using Live Server (VS Code Extension)**
   - Install the "Live Server" extension in VS Code
   - Right-click `index.html` and select "Open with Live Server"

3. **Open the Application**
   - Navigate to `http://localhost:8000` in your browser
   - Or simply open `index.html` directly in your browser (some features may be limited)

## 📁 Project Structure

```
ai-language-mentor/
├── index.html          # Main application file
├── styles.css          # Complete styling with responsive design
├── script.js           # All application logic and functionality
├── README.md           # This documentation file
└── assets/             # Static assets (if any)
    ├── icons/          # Custom icons and images
    └── fonts/          # Custom font files
```

## 🎯 How to Use

### First Time Setup
1. Open the application in your browser
2. The app will automatically create your user profile
3. Start with the dashboard to see your progress overview

### Learning Path

1. **Dashboard**: View your stats, progress, and quick-start options
2. **Conversation Practice**: Start chatting with the AI mentor
3. **Vocabulary Builder**: Learn new words with flashcards and quizzes
4. **Grammar Coach**: Master grammar rules with interactive lessons
5. **Interactive Exercises**: Play games and complete challenges

### Conversation Practice
1. Select a scenario from the dropdown
2. Type or speak your message in the target language
3. Receive instant feedback and corrections
4. View your conversation history and corrections

### Vocabulary Learning
1. **Flashcards**: Click to flip, rate difficulty (Easy/Medium/Hard)
2. **Quiz Mode**: Answer multiple-choice questions
3. **Word List**: Search and filter your vocabulary

### Grammar Practice
1. Click on unlocked lessons to start
2. Complete practice exercises
3. Track your progress through each lesson

## 🔧 Configuration

### Language Settings
The current version focuses on Spanish learning. To add new languages:

1. Update vocabulary data in `script.js`
2. Modify AI response patterns
3. Add language-specific grammar rules

### AI Integration
To integrate with real AI services (OpenAI, Google Translate, etc.):

1. Replace simulated responses in `generateAIResponse()` method
2. Add API keys and endpoints
3. Implement proper error handling and rate limiting

### Voice Recognition
For full voice input functionality:

1. Enable Web Speech API in browser settings
2. Replace the simulated voice recording with actual implementation
3. Add pronunciation analysis using speech recognition APIs

## 🌐 Deployment Options

### Static Hosting (Recommended)
Deploy to any static hosting service:

**Netlify**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir .
```

**Vercel**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**GitHub Pages**
1. Push code to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select main branch as source

**Firebase Hosting**
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Initialize and deploy
firebase init hosting
firebase deploy
```

### Self-Hosted
Deploy to your own server using:
- Apache/Nginx with SSL certificate
- Docker container with nginx
- Cloud services (AWS S3, Azure Blob Storage)

## 🎨 Customization

### Branding
- Update colors in CSS variables (`:root` section)
- Replace logo and icons in HTML
- Modify font families in CSS

### Features
- Add new exercise types in the exercises section
- Implement additional learning modes
- Create custom achievement badges

### Data Persistence
For production use, replace localStorage with:
- Firebase Realtime Database
- MongoDB with Node.js backend
- PostgreSQL with REST API

## 🔒 Privacy & Security

### Current Implementation
- All data stored locally in browser
- No external API calls
- No user data collection

### Production Considerations
- Implement user authentication
- Add data encryption
- GDPR compliance measures
- Secure API endpoints

## 🐛 Troubleshooting

### Common Issues

**Charts not displaying**
- Ensure Chart.js CDN is accessible
- Check browser console for errors
- Verify internet connection

**Local storage not working**
- Check browser settings for local storage
- Try incognito mode
- Clear browser cache

**Voice recording not working**
- Ensure HTTPS connection (required for Web Speech API)
- Check microphone permissions
- Verify browser compatibility

**Responsive layout issues**
- Test on different screen sizes
- Check browser developer tools
- Verify CSS media queries

### Browser Compatibility
- **Chrome**: Full support
- **Firefox**: Full support (except some Web Speech API features)
- **Safari**: Full support (limited voice features)
- **Edge**: Full support

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style
- Use semantic HTML5
- Follow BEM methodology for CSS classes
- Write clean, documented JavaScript
- Ensure responsive design

### Testing
- Test on multiple browsers
- Verify mobile responsiveness
- Check accessibility features
- Validate HTML/CSS

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Font Awesome**: For beautiful icons
- **Chart.js**: For data visualization
- **Google Fonts**: For typography
- **MDN Web Docs**: For web standards reference

## 📞 Support

For questions, issues, or feature requests:
1. Check existing issues
2. Create a new issue with detailed description
3. Include browser and OS information
4. Provide steps to reproduce

---

**Happy Learning! 🎓🌍**

Built with ❤️ for language learners worldwide.
