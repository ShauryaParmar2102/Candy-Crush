// Create the background music
const menuMusic = new Audio("./sounds/menu-music.mp3");

// Loop the background music
menuMusic.loop = true;

// Set the music volume
menuMusic.volume = 0.25;

// Start music after the first user interaction
document.addEventListener("click", function () {

    // Only play background music outside gameplay
    if (gameScreen.hidden) {
        menuMusic.play().catch(error => console.log(error));
    }

}, { once: true });

// Get the main menu and game screens
const mainMenu = document.getElementById("main-menu");
const gameScreen = document.getElementById("game-screen");

// Get the instructions screen
const instructionsScreen = document.getElementById("instructions-screen");

// Get the settings screen
const settingsScreen = document.getElementById("settings-screen");

// Open the world map when Play Game is clicked
document.getElementById("play-btn").addEventListener("click", function () {

    // Hide the main menu
    mainMenu.hidden = true;

    // Display the world map
    worldMap.hidden = false;

    // Resume the background music
    menuMusic.play().catch(error => console.log(error));

    // Generate the level buttons
    generateWorldMap();
});

// Return from the world map to the main menu
document.getElementById("map-back-btn").addEventListener("click", function () {

    // Hide the world map
    worldMap.hidden = true;

    // Display the main menu
    mainMenu.hidden = false;
});

// Return to main menu
document.getElementById("menu-btn").addEventListener("click", function () {

    // Prevent leaving during a swap animation
    if (isAnimating) return;

    // Hide the game screen
    gameScreen.hidden = true;

    // Display the main menu
    mainMenu.hidden = false;

    // Resume the background music
    menuMusic.play().catch(error => console.log(error));
});

// Open the How to Play screen
document.getElementById("instructions-btn").addEventListener("click", function () {

    // Hide the main menu
    mainMenu.hidden = true;

    // Display the instructions screen
    instructionsScreen.hidden = false;
});

// Return from instructions to the main menu
document.getElementById("instructions-back-btn").addEventListener("click", function () {

    // Hide the instructions screen
    instructionsScreen.hidden = true;

    // Display the main menu
    mainMenu.hidden = false;
});

// Restart the game without returning to the main menu
document.getElementById("restart-btn").addEventListener("click", function () {

    // Prevent restarting during a swap animation
    if (isAnimating) return;

    // Reset the score
    score = 0;
    document.getElementById("score").innerText = score;

    // Reset the level completion status
    levelCompleted = false;

    // Clear the existing board
    document.getElementById("board").innerHTML = "";
    board = [];

    // Reset selected candies
    currTile = null;
    otherTile = null;

    // Pause the background music during gameplay
    menuMusic.pause();

    // Generate a new game board
    startGame();
});

// Open the settings menu
document.getElementById("settings-btn").addEventListener("click", function () {

    // Hide the main menu
    mainMenu.hidden = true;

    // Display the settings screen
    settingsScreen.hidden = false;
});

// Return from settings to the main menu
document.getElementById("settings-back-btn").addEventListener("click", function () {

    // Hide the settings screen
    settingsScreen.hidden = true;

    // Display the main menu
    mainMenu.hidden = false;
});