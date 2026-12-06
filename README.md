
# 🍬 Candy Crush Clone

A browser-based match-three puzzle game inspired by Candy Crush, built using HTML, CSS and JavaScript.

Swap adjacent candies, match three or more of the same colour, earn points and create chain reactions!

## 🎮 Features

- 🍭 9×9 interactive candy board
- 🌈 Six different candy colours
- 🖱️ Drag-and-drop controls
- 🔄 Smooth candy swapping animations
- 💥 Automatic candy matching and removal
- ⬇️ Falling candy animations
- ✨ Automatic candy generation
- 🎲 Randomised candy board generation
- 🏆 Live scoring system
- 🎯 Level-based target scores
- 📈 Progressive level difficulty through increasing score targets
- 🗺️ Interactive Candy Kingdom world map
- 🔒 Locked and unlocked level system
- 🔓 Automatic unlocking of subsequent levels
- 💾 Automatic level progress saving using localStorage
- 🎉 Dedicated level completion screen
- 🏅 Animated celebration trophy
- 📊 Final score and target score summary
- ⏭️ Next level navigation
- 🔂 Replay completed levels
- 🔊 Sound effects for swaps, matches and invalid moves
- 🎵 Looping background music outside gameplay
- ❌ Automatic reversal of invalid swaps
- 🛡️ Adjacent candy swap validation
- ⏳ Input protection during swap animations
- 🔁 Restart game without refreshing the webpage
- 🏠 Interactive main menu
- 📖 Dedicated How to Play screen
- ⚙️ Dedicated settings screen
- 🎚️ Adjustable music and sound effect volumes
- 🔇 Independent music and sound effect toggles
- 💿 Persistent audio preferences
- ↩️ Restore default settings
- 🗑️ Reset saved game progress
- ⚠️ Confirmation prompt before resetting progress
- 🎨 Custom candy-themed background and interface
- 🪟 Glass-style interface panels
- ✨ Interactive button hover effects
- 📜 Scrollable world map
- 🖥️ Responsive game board sizing
- ♿ Reduced-motion support for the celebration trophy
- 🌐 Browser-based gameplay without additional installations

## 🕹️ How to Play

1. Drag a candy onto an adjacent candy.
2. Match three candies of the same colour horizontally or vertically.
3. Earn 50 points for each group of three candies cleared.
4. New candies automatically fall into empty spaces.
5. Invalid moves are automatically reversed.
6. Keep matching candies to increase your score!
7. 
## 🕹️ Controls

| Control | Action |
| :--- | :--- |
| 🖱️ Left-click and hold | Select a candy |
| ⬅️ Drag left | Swap with the candy on the left |
| ➡️ Drag right | Swap with the candy on the right |
| ⬆️ Drag up | Swap with the candy above |
| ⬇️ Drag down | Swap with the candy below |
| 🖱️ Release mouse button | Complete the swap |

> **Note:** Candies can only be swapped with adjacent candies
> horizontally or vertically. Invalid swaps are automatically reversed.


## 🛠️ Technologies Used

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![DOM](https://img.shields.io/badge/DOM_Manipulation-323330?style=for-the-badge)
![Drag and Drop](https://img.shields.io/badge/Drag_and_Drop_API-8B5CF6?style=for-the-badge)
![Web Animations](https://img.shields.io/badge/Web_Animations_API-FF4081?style=for-the-badge)
![HTML Audio](https://img.shields.io/badge/HTML_Audio_API-009688?style=for-the-badge)

## 📁 Project Structure

```text
Candy-Crush/
├── images/
│   ├── Blue.png
│   ├── Green.png
│   ├── Orange.png
│   ├── Purple.png
│   ├── Red.png
│   ├── Yellow.png
│   └── blank.png
├── sounds/
│   ├── swap.mp3
│   ├── crush.mp3
│   └── invalid.mp3
├── background.jpg
├── index.html
├── styles.css
├── script.js
└── README.md
```

## 🚀 Getting Started

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` in your browser or use the Live Server extension.
4. Start playing!

No additional dependencies or installations are required to run the game in a browser.

## 📚 Things Practiced

This project helped me practice:

- Two-dimensional arrays and array manipulation
- Nested loops and conditional statements
- JavaScript objects and level configurations
- Functions and reusable code
- Event listeners and event handling
- Asynchronous JavaScript (`async/await`)
- Promises and `Promise.all()`
- Game logic and state management
- Match detection algorithms
- Candy swapping and adjacency validation
- Drag and Drop API
- DOM manipulation
- Dynamic HTML element generation
- Game loops using `setInterval()`
- Web Animations API (WAAPI)
- Animation timing and transitions
- HTML Audio API and sound integration
- Background music management
- Volume controls and audio settings
- Level progression and unlocking systems
- Score tracking and target validation
- World map navigation
- Game progress persistence using `localStorage`
- JSON serialisation and deserialisation
- Dynamic user interface updates
- Screen navigation and visibility management
- Organising JavaScript across multiple files
- Separation of concerns
- CSS Grid and Flexbox
- CSS animations and keyframes
- Responsive web design
- Browser Developer Tools
- Error handling using `try`, `catch` and `finally`
- Debugging and troubleshooting
- Functional testing and temporary test configurations
- AI-assisted software development
- Code documentation and commenting
- Git and GitHub version control
- Technical documentation using Markdown
- Modular code organisation
- Separation of concerns
- Incremental feature development
- User interface and user experience design (UI/UX)
- Gameplay balancing and difficulty progression
- Functional testing of gameplay mechanics
- AI-assisted development and problem-solving
- Code maintainability and readability
- Version control using Git and GitHub
- Technical documentation using Markdown


## 📷 Screenshots

### 🍬 Main Menu
<img width="1912" height="872" alt="image" src="https://github.com/user-attachments/assets/7dded8f1-803b-495c-9f85-a9ce067da241" />

### 📖 How to Play
<img width="1917" height="867" alt="image" src="https://github.com/user-attachments/assets/62f59f33-30c0-4844-8690-995eee2fab6c" />

### ⚙️ Settings and Audio Controls
<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/259b3636-8704-4270-87c1-c71945ff07cb" />

### 🗺️ Candy Kingdom – World Map
<img width="1917" height="868" alt="image" src="https://github.com/user-attachments/assets/b2c16d00-5ecd-44df-ae52-4648d5aac45d" />

### 🎮 Gameplay – Candy Matching
<img width="1917" height="876" alt="image" src="https://github.com/user-attachments/assets/a5291e8f-cdc7-4eed-a5c0-435621f5b7a4" />

### 🏆 Level Completion Screen
<img width="1917" height="872" alt="image" src="https://github.com/user-attachments/assets/af95d7e3-9ef4-4fcf-a1fc-ee1516429377" />

## 🔮 Future Improvements

- 🏠 Main menu
- 🗺️ Level selection
- 🎯 Score targets
- 🔢 Limited moves
- 💾 High scores using localStorage
- 🍫 Special candies and power-ups
- 📱 Mobile touch controls
- 🔇 Sound settings
- ⏸️ Pause and resume
- 🎉 Level completion screen

## 👨‍💻 Developer

Made by **Shaurya Parmar**

