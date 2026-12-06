// Get the level completion screen
const levelCompleteScreen = document.getElementById("level-complete-screen");

// Get the next level button
const nextLevelButton = document.getElementById("next-level-btn");

// Display the level completion screen
function showLevelComplete() {

    // Retrieve the completed level configuration
    const level = getCurrentLevel();

    // Display the congratulations message
    document.getElementById("completion-message").textContent =
        "Congratulations! You completed Level " + currentLevel + "!";

    // Display the player's final score
    document.getElementById("final-score").textContent = score;

    // Display the target score
    document.getElementById("final-target").textContent = level.target;

    // Check whether another level exists
    if (currentLevel < levels.length) {

        // Display the next level unlock message
        document.getElementById("unlock-message").textContent =
            "🔓 Level " + (currentLevel + 1) + " Unlocked!";

        // Display the next level button
        nextLevelButton.hidden = false;

    } else {

        // Display a message when all levels have been completed
        document.getElementById("unlock-message").textContent =
            "🎉 Congratulations! You completed all levels!";

        // Hide the next level button
        nextLevelButton.hidden = true;
    }

    // Hide the game screen
    gameScreen.hidden = true;

    // Display the level completion screen
    levelCompleteScreen.hidden = false;

    // Resume the background music
    menuMusic.play().catch(error => console.log(error));
}

// Continue to the next level
nextLevelButton.addEventListener("click", function () {

    // Prevent changing levels during an animation
    if (isAnimating) return;

    // Check whether another level exists
    if (currentLevel >= levels.length) return;

    // Hide the level completion screen
    levelCompleteScreen.hidden = true;

    // Start the next level
    selectLevel(currentLevel + 1);
});

// Replay the completed level
document.getElementById("replay-level-btn").addEventListener("click", function () {

    // Prevent restarting during an animation
    if (isAnimating) return;

    // Hide the level completion screen
    levelCompleteScreen.hidden = true;

    // Restart the current level
    selectLevel(currentLevel);
});

// Return to the world map
document.getElementById("completion-map-btn").addEventListener("click", function () {

    // Hide the level completion screen
    levelCompleteScreen.hidden = true;

    // Display the world map
    worldMap.hidden = false;

    // Refresh the unlocked level buttons
    generateWorldMap();
});

// Return to the main menu
document.getElementById("completion-menu-btn").addEventListener("click", function () {

    // Hide the level completion screen
    levelCompleteScreen.hidden = true;

    // Display the main menu
    mainMenu.hidden = false;
});