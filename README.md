# CyberSec SOC Simulator

An interactive cybersecurity education web game where you play as a Junior SOC Analyst on night shift, defending against coordinated cyber attacks.

## Features

- **12 Realistic Security Scenarios**: Including phishing, ransomware, DDoS, SQL injection, XSS, insider threats, and more
- **Dynamic Difficulty System**: Three difficulty levels (Easy, Normal, Hard) with escalating challenge
- **DEFCON Alert Levels**: As your score increases, the threat level rises from DEFCON 5 to DEFCON 1
- **Combo System**: Build streaks for bonus points - consecutive correct answers multiply your score
- **Educational Feedback**: Learn from each decision with detailed explanations
- **Cyberpunk Aesthetic**: Matrix rain background, CRT scanlines, neon glow effects
- **Sound Effects**: Procedurally generated audio using Web Audio API
- **High Score Tracking**: Persisted in localStorage
- **Responsive Design**: Works on desktop and tablet

## How to Play

1. **Start the Game**: Choose your difficulty level and click "START SHIFT"
2. **Monitor Threats**: Security alerts appear in the threat feed on the left
3. **Respond Quickly**: Click an alert to see mitigation options
4. **Choose Wisely**: Select the correct response before the timer expires
5. **Build Combos**: Consecutive correct answers increase your score multiplier
6. **Survive**: Don't let Network Integrity or Company Reputation reach 0%

## Controls

- **Mouse/Touch**: Click alerts and select responses
- **Pause Button**: Pause/resume the game
- **Mute Toggle**: Enable/disable sound effects

## Tech Stack

- React 18
- Vite
- Tailwind CSS v3
- Lucide React Icons
- Web Audio API (procedural sound generation)

## Running Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Main application component
├── index.css             # Global styles & animations
├── data/
│   └── scenarios.js      # Security scenario definitions
├── hooks/
│   ├── useLocalStorage.js # LocalStorage hook
│   └── useSound.js       # Web Audio API hook
└── components/
    ├── MatrixRain.jsx    # Animated background
    ├── StartScreen.jsx   # Menu screen
    ├── GameScreen.jsx    # Main gameplay
    ├── GameOverScreen.jsx # Results screen
    ├── StatsBar.jsx      # HUD display
    ├── AlertCard.jsx     # Threat alert component
    ├── ActionPanel.jsx   # Response selection modal
    ├── TerminalLog.jsx   # System log stream
    └── ExplanationToast.jsx # Educational feedback
```

## Scenarios Included

1. Phishing Email Campaign
2. Ransomware on File Server
3. DDoS Flood Attack
4. Brute Force Login Attempts
5. SQL Injection on Web App
6. XSS Vulnerability Report
7. Insider Data Exfiltration
8. Infected USB Device
9. Man-in-the-Middle on Public WiFi
10. Cloud Storage Bucket Misconfiguration
11. Credential Stuffing Attack
12. Vishing/Social Engineering Call

## Rank Progression

- **Script Kiddie**: 0-999 points
- **Junior Analyst**: 1000-1999 points
- **Threat Hunter**: 2000-3499 points
- **SOC Lead**: 3500-4999 points
- **CISO**: 5000+ points

## License

ISC
