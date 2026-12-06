
 // Array containing the available candy colours used in the game
var candies = ["Blue", "Orange", "Green", "Yellow", "Red", "Purple"];

// Two-dimensional array used to store the candy tiles
var board = [];

// Number of rows and columns on the game board
var rows = 9;
var columns = 9;

// Initialise the player's score to zero
var score = 0;

// Store the selected candy tile and the target candy tile
var currTile;
var otherTile;

// Prevent overlapping animations
var isAnimating = false;

// Initialise sound effects
var swapSound = new Audio("./sounds/swap.mp3");
var crushSound = new Audio("./sounds/crush.mp3");
var invalidSound = new Audio("./sounds/invalid.mp3");

// Set sound effect volumes
swapSound.volume = 0.4;
crushSound.volume = 0.5;
invalidSound.volume = 0.3;

// Starts the game automatically once the webpage has fully loaded
window.onload = function() {

    startGame();

    // Check for and remove matching candies
    window.setInterval(function() {

        // Prevent gameplay when the game screen is hidden
        if (document.getElementById("game-screen").hidden) return;

        // Prevent updates during swap animations
        if (isAnimating) return;

        crushCandy();
        slideCandy();
        generateCandy();

        // Check whether the current level has been completed
        checkLevelCompletion();

    }, 100);
}

// Return a randomly selected candy colour from the candies array
function randomCandy() {
    return candies[Math.floor(Math.random() * candies.length)]; //0-5.99
}

// Initialise and generate the game board
function startGame() {

     // Loop through each row of the board
    for (let r = 0; r < rows; r++) {

        // Create an empty array to store the current row
        let row = [];

        // Loop through each column of the current row
        for(let c = 0; c < columns; c++) {

             // Create an image element for the candy tile
            let tile = document.createElement("img");

            // Enable candy dragging
            tile.draggable = true;

            // Assign a unique ID using the row and column positions
            tile.id = r.toString() + "-" + c.toString();

            // Assign a randomly selected candy image to the tile
            tile.src = "./images/" + randomCandy() + ".png";

            //DRAG FUNCTION
            tile.addEventListener("dragstart", dragStart); //click on a candy, initialise drag process
            tile.addEventListener("dragover", dragOver); //clicking on candy, start moving mouse to drag the candy
            tile.addEventListener("dragenter", dragEnter); //dragging candy onto another candy
            tile.addEventListener("dragleave", dragLeave); //Leave candy over other candy
            tile.addEventListener("drop", dragDrop); // dropping a candy over another candy
            tile.addEventListener("dragend", dragEnd); //after dragging process finished, candies are swapped

            // Display the candy tile on the game board
            document.getElementById("board").append(tile);

            // Add the candy tile to the current row array
            row.push(tile);
        }

        // Add the completed row to the board array
        board.push(row);
    }

}

function dragStart(e) {

    // Prevent dragging during animations
    if (isAnimating) {
        e.preventDefault();
        return;
    }

    // Refers to tile that was clicked on for dragging
    currTile = this;
    otherTile = null;

    // Hide the default browser drag ghost image
    let transparentImage = document.createElement("canvas");
    transparentImage.width = 1;
    transparentImage.height = 1;
    e.dataTransfer.setDragImage(transparentImage, 0, 0);

    // Hide the default ghost image when dragging candies
    e.dataTransfer.setDragImage(document.createElement("canvas"), 0, 0);
}

// Allow the dragged candy to be dropped onto another tile
function dragOver(e) {
    e.preventDefault();
}

// Allow the dragged candy to enter another candy tile
function dragEnter(e){
    e.preventDefault();
}

// Triggered when the dragged candy leaves another tile
function dragLeave() {

}

// Triggered when the player drops a candy onto another tile
function dragDrop(e) {
    e.preventDefault();

    // Refers to the target tile that was dropped on
    otherTile = this;
}
// Check whether the selected candies are adjacent and swap them
async function dragEnd() {

    // Prevent invalid drag operations
    if (isAnimating || !currTile || !otherTile) return;

    // Prevent swapping if either of the selected tiles is blank
    if (currTile.src.includes("blank") || otherTile.src.includes("blank")) {
        return;
    }
    
    // Split the current tile ID into row and column coordinates
    let currCoords = currTile.id.split("-"); 

        // Convert the current tile coordinates into integers
    let r = parseInt(currCoords[0]);
    let c = parseInt(currCoords[1]);

    // Split the target tile ID into row and column coordinates
    let otherCoords = otherTile.id.split("-");
    let r2 = parseInt(otherCoords[0]);
    let c2 = parseInt(otherCoords[1]);

    // Check whether the target candy is directly to the left or right
    let moveLeft = c2 == c-1 && r == r2;
    let moveRight = c2 == c+1 && r == r2;

    // Check whether the target candy is directly above or below
    let moveUp = r2 == r-1 && c == c2;
    let moveDown = r2 == r+1 && c == c2;

    // Determine whether the target candy is adjacent to the current candy
    let isAdjacent = moveLeft || moveRight || moveUp || moveDown;

    // Only allow swapping if the two candies are adjacent
    if (isAdjacent) {

    isAnimating = true;

    try {

        // Play swapping sound
        playSound(swapSound);

        // Animate the candies swapping positions
        await animateSwap(currTile, otherTile);

        let validMove = checkValid();

        // Reverse the swap if no match is created
        if (!validMove) {

            // Play invalid move sound
            playSound(invalidSound);

            await animateSwap(currTile, otherTile);
        }

    } finally {

        // Allow the player to drag again
        isAnimating = false;
        }
    }
}

// Remove matching candies and update the player's displayed score
function crushCandy() {

    // Store the previous score
    let previousScore = score;

    // Find and remove matching candies
    crushThree();

    // Play crushing sound when candies are matched
    if (score > previousScore) {
        playSound(crushSound);
    }

    // Update the score displayed on the webpage
    document.getElementById("score").innerText = score;
}

// Find and remove groups of three matching candies and increase the score
function crushThree() {

    // Check for horizontal matches across each row
    for (let r = 0; r < rows; r++) {

        // Loop through columns, leaving room to check three consecutive candies
        for (let c = 0; c < columns-2; c++) {

            // Retrieve three horizontally adjacent candy tiles
            let candy1 = board[r][c];
            let candy2 = board[r][c+1];
            let candy3 = board[r][c+2];

            // Check whether all three candies match and are not blank
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {

                // Remove the matching candies by replacing them with blank images
                candy1.src = "./images/blank.png";
                candy2.src = "./images/blank.png";
                candy3.src = "./images/blank.png";

                // Award 30 points for matching three candies
                score += 30;
            }
        }
    }

    // Check for vertical matches down each column
    for (let c = 0; c < columns; c++) {

        // Loop through rows, leaving room to check three consecutive candies
        for (let r = 0; r < rows-2; r++) {

            // Retrieve three vertically adjacent candy tiles
            let candy1 = board[r][c];
            let candy2 = board[r+1][c];
            let candy3 = board[r+2][c];

            // Check whether all three candies match and are not blank
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {

                // Remove the matching candies by replacing them with blank images
                candy1.src = "./images/blank.png";
                candy2.src = "./images/blank.png";
                candy3.src = "./images/blank.png";

                // Award 30 points for matching three candies
                score += 30;
            }
        }
    }
}

// Check whether the board contains a valid match of three candies
function checkValid() {

    // Check for horizontal matches across each row
    for (let r = 0; r < rows; r++) {

        // Loop through columns, leaving room to check three consecutive candies
        for (let c = 0; c < columns-2; c++) {

            // Retrieve three horizontally adjacent candy tiles
            let candy1 = board[r][c];
            let candy2 = board[r][c+1];
            let candy3 = board[r][c+2];

            // Check whether all three candies match and are not blank
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {

                // Return true if a valid horizontal match is found
                return true;
            }
        }
    }

    // Check for vertical matches down each column
    for (let c = 0; c < columns; c++) {

        // Loop through rows, leaving room to check three consecutive candies
        for (let r = 0; r < rows-2; r++) {

            // Retrieve three vertically adjacent candy tiles
            let candy1 = board[r][c];
            let candy2 = board[r+1][c];
            let candy3 = board[r+2][c];

            // Check whether all three candies match and are not blank
            if (candy1.src == candy2.src && candy2.src == candy3.src && !candy1.src.includes("blank")) {

                // Return true if a valid vertical match is found
                return true;
            }
        }
    }

    // Return false if no valid matches are found on the board
    return false;
}

// Slide remaining candies down to fill empty spaces on the board
function slideCandy() {

    // Loop through each column of the board
    for (let c = 0; c < columns; c++) {

        // Set the target row index to the bottom of the column
        let ind = rows - 1;

        // Loop through each row from bottom to top
        for (let r = rows-1; r >=0; r--) {

            // Check whether the current candy tile is not blank
            if (!board[r][c].src.includes("blank")) {

                board[ind][c].src = board[r][c].src;

                // Animate the candy sliding down
                if (ind !== r) {

                    let distance = (r - ind) * board[r][c].offsetHeight;

                    board[ind][c].animate([
                        { transform: `translateY(${distance}px)` },
                        { transform: "translateY(0)" }
                    ], {
                        duration: 80,
                        easing: "ease-in"
                    });
                }

                // Move the target row index one position upwards
                ind -= 1;
            }
        }

        // Loop through the remaining positions above the shifted candies
        for(let r = ind; r >= 0; r--) {

            // Replace the remaining tiles with blank images
            board[r][c].src = "./images/blank.png";
        }
    }
}

// Generate new candies to fill empty spaces at the top of the board
function generateCandy() {

    // Loop through each column of the board
    for (let c = 0; c < columns; c++) {

        // Check whether the top tile is blank
        if (board[0][c].src.includes("blank")) {

            // Replace the blank tile with a randomly selected candy
            board[0][c].src = "./images/" + randomCandy() + ".png";

        }
    }
}

// Use the Web Animations API to animate two candies swapping positions
async function animateSwap(tile1, tile2) {

    // Get the position of both candy tiles
    let rect1 = tile1.getBoundingClientRect();
    let rect2 = tile2.getBoundingClientRect();

    // Calculate the distance between the candies
    let dx = rect2.left - rect1.left;
    let dy = rect2.top - rect1.top;

    // Animate the first candy
    let animation1 = tile1.animate([
        { transform: "translate(0, 0)" },
        { transform: `translate(${dx}px, ${dy}px)` }
    ], {
        duration: 200,
        easing: "ease-in-out",
        fill: "forwards"
    });

    // Animate the second candy
    let animation2 = tile2.animate([
        { transform: "translate(0, 0)" },
        { transform: `translate(${-dx}px, ${-dy}px)` }
    ], {
        duration: 200,
        easing: "ease-in-out",
        fill: "forwards"
    });

    // Wait for both animations to finish
    await Promise.all([
        animation1.finished,
        animation2.finished
    ]);

    // Swap the candy images
    let temp = tile1.src;
    tile1.src = tile2.src;
    tile2.src = temp;

    // Reset the animation positions
    animation1.cancel();
    animation2.cancel();
}

// Play a sound effect
function playSound(sound) {

    // Reset the sound to the beginning
    sound.currentTime = 0;

    // Play the sound
    sound.play().catch(error => {
        console.log("Sound playback failed:", error);
    });
}