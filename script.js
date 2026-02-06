// Get buttons
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// Function to get a random position for No button
function getRandomPosition() {
    const maxMoveX = window.innerWidth / 3;  // max horizontal movement (~1/3 of screen)
    const maxMoveY = window.innerHeight / 3; // max vertical movement (~1/3 of screen)

    const x = Math.random() * maxMoveX;
    const y = Math.random() * maxMoveY;

    return { x, y };
}

// Move No button on hover (desktop)
noBtn.addEventListener("mouseenter", () => {
    const { x, y } = getRandomPosition();
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// Move No button on touch (mobile)
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault(); // prevent default tap behavior
    const { x, y } = getRandomPosition();
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// Yes button click action
yesBtn.addEventListener("click", () => {
    // Hide buttons and heading
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    document.querySelector("h1").style.display = "none";

    // Create Valentine image with 100px gap on all sides
    const valentineImg = document.createElement("img");
    valentineImg.src = "https://media1.tenor.com/m/uhBr8HWo_Z8AAAAd/poddhunne-bavers-gallu-yekkuvipoyaru-brahmi.gif"; // replace with your image
    valentineImg.style.position = "fixed";
    valentineImg.style.top = "100px";    
    valentineImg.style.left = "100px";   
    valentineImg.style.width = "calc(100% - 200px)";  // full width minus left+right gap
    valentineImg.style.height = "calc(100% - 200px)"; // full height minus top+bottom gap
    valentineImg.style.objectFit = "cover";
    valentineImg.style.zIndex = "9999";
    valentineImg.style.opacity = "0";
    valentineImg.style.transition = "opacity 1s";

    document.body.appendChild(valentineImg);

    // Fade in effect
    setTimeout(() => {
        valentineImg.style.opacity = "1";
    }, 100);
});
