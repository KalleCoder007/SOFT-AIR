const text = "Authentizität bezeichnet eine kritische Qualität von Wahrnehmungsinhalten (Gegenständen oder Menschen, Ereignissen oder menschlichem Handeln), die den Gegensatz von Schein und Sein als Möglichkeit zu Täuschung und Fälschung voraussetzt. Als authentisch gilt ein solcher Inhalt, wenn beide Aspekte der Wahrnehmung, unmittelbarer Schein und eigentliches Sein, in Übereinstimmung befunden werden. Die Scheidung des Authentischen vom vermeintlich Echten oder Gefälschten kann als spezifisch menschliche Form der Welt- und Selbsterkenntnis gelten."

const container = document.getElementById("container")

const listOfWords = text.split(" ")

const anticipatedWordWidth  = 200

console.log(listOfWords);

listOfWords.forEach(word => {

    const wordElement = document.createElement("span")

    wordElement.innerHTML = word


    container.appendChild(wordElement)

})




document.addEventListener("mousemove", e => {
    const mouseX = e.clientX
    const mouseY = e.clientY

    const x = mouseX / window.innerWidth
    const y = mouseY / window.innerHeight

    const wghtRange = 1000 - 100
    const wght = x * wghtRange + 100

    const wdthRange = 151 - 25
    const wdth = y * wdthRange + 25

    const fontVariationSettings = `"wght" ${wght}, "wdth" ${wdth}`

    container.style.fontVariationSettings = fontVariationSettings

    console.log(x, y)

})
