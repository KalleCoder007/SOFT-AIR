const stage = document.getElementById("stage")
const letters = Array.from(stage.querySelectorAll(".letter"))

// Ziel-Schnitte je Buchstabe: [wght, wdth]
// Hover interpoliert weich vom Ruheschnitt zum Zielschnitt.
const CUTS = {
    s: { rest: [500, 130], hot: [200, 150] },
    o: { rest: [300, 135], hot: [800, 100] },
    f: { rest: [480, 140], hot: [150, 150] },
    t: { rest: [250, 110], hot: [900, 90] },
    a: { rest: [400, 120], hot: [900, 90] },
    i: { rest: [700, 145], hot: [100, 90] },
    r: { rest: [400, 110], hot: [900, 150] },
}

// Farbe: RGB-Blau (Ruhe) -> Schwarz (aktiv), weich interpoliert
const COLOR_REST = [0, 0, 255]
const COLOR_HOT = [8, 8, 8]

// Kipp-Animation beim Hover: Nur das F kippt um 90° und landet auf dem t.
const TILT = {
    f: { deg: 90, dx: -14, dy: 8 },
}

// Permanente Drehung im Ruhezustand (wie im Referenzbild)
const REST_ROTATION = {
    t: 90,
    a: -90,
    i: 90,
}

// Weiche Morph-Animation: Eigene rAF-Loop mit easeOutCubic über 650ms
const MORPH_DURATION = 650

const morphs = new Map() // letter -> Animationszustand
let loopRunning = false

const restCut = (id) => ({ wght: CUTS[id].rest[0], wdth: CUTS[id].rest[1], tilt: 0 })

function formatFvs(wght, wdth) {
    return `"wght" ${wght.toFixed(1)}, "wdth" ${wdth.toFixed(1)}`
}

function formatColor([r, g, b]) {
    return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`
}

function startMorph(letter, targetCut, tiltTarget) {
    const cur = morphs.get(letter) || restCut(letter.id)
    morphs.set(letter, {
        wght: cur.wght,
        wdth: cur.wdth,
        tilt: cur.tilt || 0,
        fromW: cur.wght,
        fromWd: cur.wdth,
        fromTilt: cur.tilt || 0,
        toW: targetCut[0],
        toWd: targetCut[1],
        toTilt: tiltTarget ? tiltTarget.deg : 0,
        dx: tiltTarget ? tiltTarget.dx : 0,
        dy: tiltTarget ? tiltTarget.dy : 0,
        start: performance.now(),
    })
}

function applyLetter(letter, wght, wdth, tilt, colorMix, dx, dy) {
    letter.style.fontVariationSettings = formatFvs(wght, wdth)
    const color = COLOR_REST.map((c, i) => c + (COLOR_HOT[i] - c) * colorMix)
    letter.style.color = formatColor(color)
    const rest = REST_ROTATION[letter.id] || 0
    if (tilt !== 0) {
        const stageBox = stage.getBoundingClientRect()
        const shiftX = (dx / 100) * stageBox.width
        const shiftY = (dy / 100) * stageBox.height
        letter.style.transform = `translate(${shiftX}px, ${shiftY}px) rotate(${rest + tilt}deg)`
    } else {
        letter.style.transform = `rotate(${rest}deg)`
    }
}

function tick(now) {
    let active = false
    morphs.forEach((m, letter) => {
        const t = Math.min(1, (now - m.start) / MORPH_DURATION)
        const eased = 1 - Math.pow(1 - t, 3) // easeOutCubic
        const wght = m.fromW + (m.toW - m.fromW) * eased
        const wdth = m.fromWd + (m.toWd - m.fromWd) * eased
        const tilt = m.fromTilt + (m.toTilt - m.fromTilt) * eased

        m.wght = wght
        m.wdth = wdth
        m.tilt = tilt

        applyLetter(letter, wght, wdth, tilt, eased, m.dx, m.dy)

        if (t < 1) active = true
        else morphs.delete(letter)
    })
    if (active) {
        requestAnimationFrame(tick)
    } else {
        loopRunning = false
    }
}

function ensureLoop() {
    if (loopRunning) return
    loopRunning = true
    requestAnimationFrame(tick)
}

let frame = null
let lastEvent = null

function update() {
    frame = null
    if (!lastEvent) return

    const pointerX = lastEvent.clientX
    const pointerY = lastEvent.clientY

    let nearest = null
    let nearestDistance = Number.POSITIVE_INFINITY

    letters.forEach((letter) => {
        const rect = letter.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const radius = Math.max(rect.width, rect.height) / 2
        const distance = Math.max(0, Math.hypot(pointerX - centerX, pointerY - centerY) - radius)
        if (distance < nearestDistance) {
            nearestDistance = distance
            nearest = letter
        }
    })

    letters.forEach((letter) => {
        const cut = CUTS[letter.id]
        const isHot = letter === nearest
        const tilt = isHot ? (TILT[letter.id] || null) : null
        startMorph(letter, isHot ? cut.hot : cut.rest, tilt)
    })

    ensureLoop()
}

function onPointerMove(event) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return
    lastEvent = event
    if (frame === null) frame = window.requestAnimationFrame(update)
}

function onPointerLeave() {
    if (frame !== null) {
        window.cancelAnimationFrame(frame)
        frame = null
    }
    lastEvent = null
    letters.forEach((letter) => {
        startMorph(letter, CUTS[letter.id].rest, null)
    })
    ensureLoop()
}

stage.addEventListener("pointermove", onPointerMove)
stage.addEventListener("pointerleave", onPointerLeave)

// Initialzustand setzen
letters.forEach((letter) => {
    const c = restCut(letter.id)
    applyLetter(letter, c.wght, c.wdth, 0, 0, 0, 0)
})
