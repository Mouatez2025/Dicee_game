


// Step 1: Generate random numbers between 1 and 6
var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var randomNumber2 = Math.floor(Math.random() * 6) + 1;

// Step 2: Build the file names
var randomDiceImage1 = "dice" + randomNumber1 + ".png";
var randomDiceImage2 = "dice" + randomNumber2 + ".png";

// Step 3: Build the full paths (make sure folder name matches exactly: lowercase "images")
var randomImageSource1 = "images/" + randomDiceImage1;
var randomImageSource2 = "images/" + randomDiceImage2;

// Step 4: Update the dice images
var image1 = document.querySelector(".img1");
var image2 = document.querySelector(".img2");


// setp 5: Change the images' src attributes
image1.setAttribute("src", randomImageSource1);
image2.setAttribute("src", randomImageSource2);


// Step 6: Determine the winner and update the heading
if (randomNumber1 > randomNumber2) {
    document.querySelector("h1").innerHTML = " Player 1 Wins!";

}
else if (randomNumber2 > randomNumber1) {
    document.querySelector("h1").innerHTML = " Player 2 Wins!";
}