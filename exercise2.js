const swatches = document.querySelectorAll('.swatch');

function changeColor() {
    this.style.backgroundColor = this.dataset.color;
}

swatches.forEach(function(swatch) {
    swatch.addEventListener('click', changeColor);
})