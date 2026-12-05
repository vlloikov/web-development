const colorBlock = document.getElementById("color-block");
const opacityValue = document.getElementById("opacity-value");
const makeTransparentButton = document.getElementById("make-transparent");
const restoreOpacityButton = document.getElementById("restore-opacity");

function setOpacity(opacity) {
    colorBlock.style.opacity = opacity;
    opacityValue.textContent = opacity;
}

makeTransparentButton.addEventListener("click", () => {
    setOpacity("0.5");
});

restoreOpacityButton.addEventListener("click", () => {
    setOpacity("1");
});
