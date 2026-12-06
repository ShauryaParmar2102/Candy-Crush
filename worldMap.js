// Retrieve saved level progress or start at Level 1
let unlockedLevel = Number(localStorage.getItem("unlockedLevel")) || 1;

// Get the world map screen
const worldMap = document.getElementById("world-map");

// Get the container for level buttons
const levelButtons = document.getElementById("level-buttons");

// Generate the level buttons dynamically
function generateWorldMap() {

    // Clear existing level buttons
    levelButtons.innerHTML = "";

    // Loop through each level configuration
    levels.forEach(level => {

        // Create a button for the level
        const button = document.createElement("button");

        // Apply the level button styling
        button.classList.add("level-btn");

        // Check whether the level is unlocked
        if (level.id <= unlockedLevel) {

            button.textContent = level.id;

            // Open the selected level when clicked
            button.addEventListener("click", function () {
                selectLevel(level.id);
            });

        } else {

            // Display the level number even when locked
            button.textContent = level.id;
            button.disabled = true;
            button.classList.add("locked");
        }

        // Add the button to the world map
        levelButtons.appendChild(button);
    });
}

// Open the selected level
function selectLevel(levelId) {

    // Prevent changing levels during a swap animation
    if (isAnimating) return;

    // Prevent access to locked or nonexistent levels
    if (levelId > unlockedLevel ||
        !levels.some(level => level.id === levelId)) return;

    // Update the current level
    currentLevel = levelId;

    // Reset the level completion status
    levelCompleted = false;

    // Update the level number and target score
    updateLevelDisplay();

    // Reset the score
    score = 0;
    document.getElementById("score").textContent = score;

    // Clear the existing board
    document.getElementById("board").innerHTML = "";
    board = [];

    // Reset selected candies
    currTile = null;
    otherTile = null;

    // Hide the world map
    worldMap.hidden = true;

    // Display the game screen
    gameScreen.hidden = false;

    // Pause the background music during gameplay
    menuMusic.pause();

    // Generate a new candy board
    startGame();
}