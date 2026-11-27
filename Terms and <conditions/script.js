
const container = document.getElementById("container")
container.style.textDecoration = "underline"
container.style.fontSize ="100px"

const fontSize = document.getElementById("fontSize")

fontSize.addEventListener("input", (e) => {

    const value = e.currentTarget.value

    container.style.fontSize = value + "px"

})

let wght = 900
let ital = 10

const fontWeight = document.getElementById("fontWeight")

fontWeight.addEventListener("input", (e) => {

    wght = e.currentTarget.value

    const value = e.currentTarget.value

    container.style.fontVariationSettings = '"wght"' + wght + '"ital"' + ital

    container.style.fontVariationSettings = fontVariationSettings

})


const fontItalic = document.getElementById("fontItalic")

fontWeight.addEventListener("input", (e) => {

    const value = e.currentTarget.value

    container.style.fontVariationSettings = '"wght"' + wght + '"ital"' + ital

    container.style.fontVariationSettings = fontVariationSettings

    })



const fontColor = document.getElementById("fontColor")

fontWeight.addEventListener("input", (e) => {

    const value = e.currentTarget.value

    container.style.Color = + value

})



// const: introduces a variable
// container: is the cosen name for the variable
// document: anything in our html document
// getElementById: finding our element