// Retrieve saved settings or use the default settings
let settings = JSON.parse(localStorage.getItem("settings")) || {
    musicEnabled: true,
    soundEnabled: true,
    musicVolume: 25,
    soundVolume: 50
};

// Get the settings controls from the HTML
const musicToggle = document.getElementById("music-toggle");
const soundToggle = document.getElementById("sound-toggle");
const musicVolume = document.getElementById("music-volume");
const soundVolume = document.getElementById("sound-volume");

// Save the current settings to localStorage
function saveSettings() {
    localStorage.setItem("settings", JSON.stringify(settings));
}

// Apply the current audio settings
function applySettings() {

    // Convert the volume percentage into a value between 0 and 1
    menuMusic.volume = settings.musicVolume / 100;

    // Apply the sound effect volume
    swapSound.volume = settings.soundVolume / 100;
    crushSound.volume = settings.soundVolume / 100;
    invalidSound.volume = settings.soundVolume / 100;

    // Mute or unmute the background music
    menuMusic.muted = !settings.musicEnabled;

    // Mute or unmute the sound effects
    swapSound.muted = !settings.soundEnabled;
    crushSound.muted = !settings.soundEnabled;
    invalidSound.muted = !settings.soundEnabled;
}

// Update the settings controls with the saved values
function updateSettingsDisplay() {

    // Update the checkboxes
    musicToggle.checked = settings.musicEnabled;
    soundToggle.checked = settings.soundEnabled;

    // Update the volume sliders
    musicVolume.value = settings.musicVolume;
    soundVolume.value = settings.soundVolume;
}

// Detect changes to the background music checkbox
musicToggle.addEventListener("change", function () {
    settings.musicEnabled = this.checked;
    applySettings();
    saveSettings();
});

// Detect changes to the sound effects checkbox
soundToggle.addEventListener("change", function () {
    settings.soundEnabled = this.checked;
    applySettings();
    saveSettings();
});

// Detect changes to the music volume slider
musicVolume.addEventListener("input", function () {
    settings.musicVolume = Number(this.value);
    applySettings();
    saveSettings();
});

// Detect changes to the sound effects volume slider
soundVolume.addEventListener("input", function () {
    settings.soundVolume = Number(this.value);
    applySettings();
    saveSettings();
});

// Restore the original settings
document.getElementById("reset-settings-btn").addEventListener("click", function () {

    // Reset all settings to their default values
    settings = {
        musicEnabled: true,
        soundEnabled: true,
        musicVolume: 25,
        soundVolume: 50
    };

    // Update the controls and audio
    updateSettingsDisplay();
    applySettings();

    // Save the default settings
    saveSettings();
});

// Load and apply saved settings when the page loads
updateSettingsDisplay();
applySettings();

// Reset all saved game progress
document.getElementById("reset-progress-btn").addEventListener("click", function () {

    // Ask the player to confirm before resetting progress
    const confirmed = confirm(
        "Are you sure you want to reset all game progress back to Level 1? This cannot be undone."
    );

    // Cancel the reset if the player selects Cancel
    if (!confirmed) return;

    // Reset unlocked levels back to Level 1
    unlockedLevel = 1;

    // Reset the current level
    currentLevel = 1;

    // Reset the current score
    score = 0;

    // Reset the level completion status
    levelCompleted = false;

    // Save the reset progress to localStorage
    localStorage.setItem("unlockedLevel", 1);

    // Update the score display
    document.getElementById("score").textContent = score;

    // Update the level number and target score
    updateLevelDisplay();

    // Refresh the world map and lock subsequent levels
    generateWorldMap();

    // Notify the player that progress has been reset
    alert("Game progress has been reset to Level 1!");
});