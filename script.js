const heart = document.getElementById("heart");
const message = document.getElementById("message");

function moveHeart() {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    heart.style.left = x + "px";
    heart.style.top = y + "px";
}

moveHeart();

heart.addEventListener("mouseover", moveHeart);

heart.addEventListener("click", () => {
    heart.style.display = "none";
    message.style.display = "block";
});