// Store level configurations in an array of objects
// Store level configurations in an array of objects
const levels = [
    { id: 1, target: 500 },
    { id: 2, target: 750 },
    { id: 3, target: 1000 },
    { id: 4, target: 1500 },
    { id: 5, target: 2000 },
    { id: 6, target: 2500 },
    { id: 7, target: 3000 },
    { id: 8, target: 3500 },
    { id: 9, target: 4000 },
    { id: 10, target: 4500 },
    { id: 11, target: 5000 },
    { id: 12, target: 5500 },
    { id: 13, target: 6000 },
    { id: 14, target: 6500 },
    { id: 15, target: 7000 },
    { id: 16, target: 7500 },
    { id: 17, target: 8000 },
    { id: 18, target: 8500 },
    { id: 19, target: 9000 },
    { id: 20, target: 10000 }
];

// Store the current level number
let currentLevel = 1;

// Retrieve the current level configuration
function getCurrentLevel() {
    return levels.find(level => level.id === currentLevel);
}

// Update the level number and target on the screen
function updateLevelDisplay() {

    // Get the current level data
    const level = getCurrentLevel();

    // Display the current level
    document.getElementById("level-number").textContent = level.id;

    // Display the target score
    document.getElementById("target-score").textContent = level.target;
}

// Display the initial level when the page loads
updateLevelDisplay();

// Track whether the current level has been completed
let levelCompleted = false;

// Check whether the player has reached the target score
function checkLevelCompletion() {

    // Prevent completing the same level multiple times
    if (levelCompleted) return;

    // Get the current level configuration
    const level = getCurrentLevel();

    // Check whether the target score has been reached
    if (score >= level.target) {

        // Mark the current level as completed
        levelCompleted = true;

        // Unlock the next level if one exists
        if (currentLevel < levels.length) {
            unlockedLevel = Math.max(unlockedLevel, currentLevel + 1);
        }

        // Save unlocked levels to localStorage
        localStorage.setItem("unlockedLevel", unlockedLevel);

        // Display the level completion message
        alert("🎉 Level " + currentLevel + " Complete!");

        // Hide the game screen
        gameScreen.hidden = true;

        // Display the world map
        worldMap.hidden = false;

        // Refresh the world map with the newly unlocked level
        generateWorldMap();
    }
}