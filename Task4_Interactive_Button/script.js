function changeColor() {

    let colors = [
        "lightblue",
        "lightgreen",
        "lightyellow",
        "pink",
        "orange",
        "lavender"
    ];

    let randomColor =
        colors[Math.floor(Math.random() * colors.length)];

    document.body.style.backgroundColor = randomColor;
}