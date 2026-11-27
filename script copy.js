const assets = "../Links_soft_air/"
const collage = document.getElementById("collage")

const pieces = [
    { type: "word", text: "Authentizität", x: 13, y: 7, size: 36, ink: "#673c20", paper: "#c5a36d", style: "bold wide", rotate: -1 },
    { type: "word", text: "eine", x: 25, y: 7, size: 26, ink: "#c7e545", paper: "#194a2b", style: "bold", rotate: 2 },
    { type: "word", text: "kritische Qualität", x: 41, y: 8, size: 20, ink: "#d8ff55", paper: "#a3297c", style: "bold wide", rotate: 1 },
    { type: "word", text: "Wahrnehmungsinhalten", x: 15, y: 14, size: 17, ink: "#e4f14d", paper: "#31a7ca", style: "", rotate: -1 },
    { type: "word", text: "menschlichem", x: 17, y: 23, size: 31, ink: "#72ef87", paper: "#ca7098", style: "bold wide", rotate: 1 },
    { type: "word", text: "Handeln", x: 34, y: 22, size: 26, ink: "#d5e75f", paper: "#b6875d", style: "", rotate: 0 },
    { type: "word", text: "als", x: 47, y: 29, size: 39, ink: "#d47727", paper: "#252b9b", style: "bold", rotate: -2 },
    { type: "word", text: "Täuschung", x: 11, y: 34, size: 29, ink: "#832d9a", paper: "#70f2c3", style: "bold", rotate: 1 },
    { type: "word", text: "Schein", x: 64, y: 43, size: 29, ink: "#fff0c7", paper: "#61c97b", style: "bold", rotate: 1 },
    { type: "word", text: "Sein", x: 78, y: 37, size: 34, ink: "#f4cb48", paper: "#267a7e", style: "bold", rotate: -2 },
    { type: "word", text: "Nostalgie", x: 86, y: 14, size: 26, ink: "#c97a28", paper: "#202b9d", style: "serif", rotate: 1 },
    { type: "word", text: "Identitätsstrategie", x: 84, y: 24, size: 22, ink: "#ffe5ee", paper: "#ca8095", style: "bold wide", rotate: 0 },
    { type: "word", text: "Echtes", x: 88, y: 42, size: 23, ink: "#75f2de", paper: "#538646", style: "bold", rotate: 1 },
    { type: "word", text: "menschliche Form", x: 74, y: 66, size: 30, ink: "#fff04b", paper: "#b83283", style: "bold wide", rotate: -1 },
    { type: "word", text: "der", x: 88, y: 66, size: 37, ink: "#dfff56", paper: "#d64c6b", style: "bold", rotate: 2 },
    { type: "word", text: "Selbsterkenntnis", x: 78, y: 80, size: 21, ink: "#95ffed", paper: "#509a83", style: "", rotate: -1 },
    { type: "word", text: "gelten.", x: 88, y: 80, size: 27, ink: "#f5cb4e", paper: "#7136a0", style: "", rotate: 1 },
    { type: "word", text: "und", x: 28, y: 29, size: 19, ink: "#e7ff52", paper: "#34af68", style: "bold", rotate: -2 },
    { type: "word", text: "Welt- und", x: 84, y: 78, size: 14, ink: "#c2e6f4", paper: "#d74779", style: "", rotate: -1 },
    { type: "word", text: "Fälschung", x: 34, y: 43, size: 18, ink: "#e8c95e", paper: "#7b7654", style: "bold", rotate: -1 },
    { type: "word", text: "unmittelbarer Schein", x: 53, y: 51, size: 14, ink: "#f3d9b8", paper: "#51463d", style: "", rotate: 1 },
    { type: "word", text: "vermeintlich", x: 13, y: 51, size: 15, ink: "#c4d84e", paper: "#484134", style: "", rotate: 1 },
    { type: "word", text: "authentisch", x: 70, y: 72, size: 18, ink: "#ed7fa1", paper: "#282c8e", style: "serif", rotate: 2 },
    { type: "word", text: "Gegenstände oder Menschen", x: 39, y: 71, size: 15, ink: "#fff1c8", paper: "#2790af", style: "", rotate: -1 },
    { type: "word", text: "der Gegensatz", x: 61, y: 17, size: 16, ink: "#d3ff53", paper: "#9c3e44", style: "", rotate: 1 },
    { type: "word", text: "Übereinstimmung", x: 67, y: 86, size: 16, ink: "#85f3dd", paper: "#9d3564", style: "", rotate: -1 },
    { type: "word", text: "Echt oder gefälscht?", x: 42, y: 90, size: 17, ink: "#e9dfc2", paper: "#353337", style: "serif", rotate: 1 },
    { type: "word", text: "eigentliches Sein", x: 26, y: 82, size: 14, ink: "#91ff60", paper: "#246c67", style: "", rotate: 0 },
    { type: "photo", src: "Bildschirmfoto 2026-10-21 um 19.02.06.png", alt: "Bunte Buchstaben auf hellem Grund", x: 66, y: 29, width: 20, ratio: 1, className: "fragment--letter-photo", rotate: -2 },
    { type: "photo", src: "Bildschirmfoto 2026-10-14 um 17.58.45.png", alt: "Standbild aus einem Musikvideo", x: 49, y: 17, width: 12, ratio: 1.55, rotate: 1 },
    { type: "photo", src: "IMG_0502.JPG", alt: "Analoges Porträt einer Person", x: 9, y: 83, width: 11, ratio: 0.72, rotate: -2 },
    { type: "photo", src: "IMG_0585.JPG", alt: "Nahaufnahme zweier Personen", x: 55, y: 76, width: 12, ratio: 1.1, rotate: 1 },
    { type: "photo", src: "original_7245172b0109bb5c3b75d1adf954b04d.jpg", alt: "Seite aus einem alten MTV-Notizbuch", x: 31, y: 59, width: 11, ratio: 1.42, rotate: -2 },
    { type: "photo", src: "IMG_0503.JPG", alt: "Analoge Momentaufnahme", x: 36, y: 84, width: 9, ratio: 1.25, rotate: 2 },
    { type: "photo", src: "IMG_0528.JPG", alt: "Analoge Momentaufnahme", x: 92, y: 55, width: 9, ratio: 1.4, rotate: -1 },
    { type: "photo", src: "IMG_0577.JPG", alt: "Analoge Momentaufnahme", x: 23, y: 65, width: 10, ratio: 1.4, rotate: 1 },
    { type: "photo", src: "IMG_0589.JPG", alt: "Analoge Momentaufnahme", x: 7, y: 56, width: 8, ratio: 1.4, rotate: -1 },
    { type: "photo", src: "IMG_0596.JPG", alt: "Analoge Momentaufnahme", x: 93, y: 31, width: 9, ratio: 0.8, rotate: 2 },
    { type: "graphic", src: "Element 1.svg", alt: "Kleines grafisches Element", x: 48, y: 62, width: 7, rotate: 2 },
    { type: "stripe", x: 23, y: 49, width: 8, paper: "#312285", rotate: 0 },
    { type: "stripe", x: 58, y: 88, width: 7, paper: "#c52d85", rotate: 0 },
    { type: "stripe", x: 39, y: 32, width: 5, paper: "#e8a749", rotate: -1 },
]

function addPiece(piece) {
    const element = document.createElement(piece.type === "word" ? "span" : "img")
    element.className = `fragment fragment--${piece.type}${piece.className ? ` ${piece.className}` : ""}`

    if (piece.type === "word") {
        element.textContent = piece.text
        element.classList.add(...piece.style.split(" ").filter(Boolean).map(name => `is-${name}`))
        element.style.setProperty("--size", `${piece.size}px`)
        element.style.setProperty("--mobile-size", `${Math.min(piece.size, 22)}px`)
        element.style.setProperty("--word-ink", piece.ink)
        element.style.setProperty("--word-paper", piece.paper)
        if (piece.style.includes("wide")) element.classList.add("is-wide")
    } else if (piece.type !== "stripe") {
        element.src = `${assets}${piece.src}`
        element.alt = piece.alt
        element.loading = "lazy"
        element.decoding = "async"
    }

    element.style.setProperty("--x", `${piece.x}%`)
    element.style.setProperty("--y", `${piece.y}%`)
    element.style.setProperty("--rotate", `${piece.rotate ?? 0}deg`)
    if (piece.width) element.style.setProperty("--width", `${piece.width}%`)
    if (piece.ratio) element.style.setProperty("--ratio", piece.ratio)
    if (piece.paper && piece.type === "stripe") element.style.setProperty("--word-paper", piece.paper)
    collage.appendChild(element)
}

pieces.forEach(addPiece)

const words = collage.querySelectorAll(".fragment--word")
const sizeControl = document.getElementById("typeSize")
const weightControl = document.getElementById("typeWeight")
const italicControl = document.getElementById("typeItalic")

function updateTypography() {
    const size = Number(sizeControl.value)
    const weight = Number(weightControl.value)
    const italic = Number(italicControl.value)

    collage.style.setProperty("--type-scale", size / 100)
    words.forEach(word => {
        word.style.fontVariationSettings = `"wght" ${weight}, "ital" ${italic}`
    })

    document.getElementById("typeSizeValue").value = `${size}%`
    document.getElementById("typeWeightValue").value = weight
    document.getElementById("typeItalicValue").value = italic
}

sizeControl.addEventListener("input", updateTypography)
weightControl.addEventListener("input", updateTypography)
italicControl.addEventListener("input", updateTypography)
updateTypography()