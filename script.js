const collage = document.getElementById("collage")

const interactivePages = new Map([
    [3, {
        photos: [
            { position: [18, 3, 7, 11], file: "R1-02831-0004.JPG", alt: "Porträt einer Frau mit erhobener Hand" },
            { position: [0, 46, 10, 14], file: "IMG_0520.JPG", alt: "Person bereitet Make-up vor" },
            { position: [54, 43, 12, 14], file: "IMG_0510.JPG", alt: "Frau in einem Sessel" },
            { position: [28, 63, 8, 13], file: "R1-08986-033A.JPG", alt: "Frau am Meer" },
            { position: [67, 65, 8, 13], file: "IMG_0577.JPG", alt: "Porträt einer Frau mit grüner Halskette" },
            { position: [53, 73, 9, 14], file: "PHO00637.JPG", alt: "Person mit einem Getränk" },
        ],
    }],
    [4, {
        photos: [
            { position: [17, 4, 8, 12], file: "R1-02831-0004.JPG", alt: "Porträt einer Frau mit erhobener Hand" },
            { position: [1, 46, 10, 14], file: "IMG_0520.JPG", alt: "Person bereitet Make-up vor" },
            { position: [54, 43, 12, 14], file: "IMG_0510.JPG", alt: "Frau in einem Sessel" },
            { position: [27, 63, 9, 13], file: "R1-08986-033A.JPG", alt: "Frau am Meer" },
            { position: [66, 65, 8, 13], file: "IMG_0577.JPG", alt: "Porträt einer Frau mit grüner Halskette" },
            { position: [53, 73, 10, 13], file: "PHO00637.JPG", alt: "Person mit einem Getränk" },
        ],
    }],
    [6, {
        photos: [
            { position: [59, 0, 41, 100], file: "IMG_0034.jpg", alt: "Schwarz-Weiß-Fotografie eines Baumes am Wasser" },
        ],
    }],
    [13, {
        photos: [
            { position: [44, 8, 9, 11], file: "IMG_0585.JPG", alt: "Nahaufnahme einer Person" },
            { position: [90, 3, 8, 20], file: "R1-09096-0025.JPG", alt: "Schwarz-Weiß-Porträt mit Mobiltelefon" },
            { position: [77, 29, 9, 10], file: "R1-07036-0031.JPG", alt: "Frau im Abendlicht" },
            { position: [77, 42, 8, 13], file: "R1-07824-006A.JPG", alt: "Handschriftliches Graffiti auf einer Wand" },
            { position: [28, 59, 8, 12], file: "R1-08986-033A.JPG", alt: "Frau am Meer" },
            { position: [38, 73, 10, 13], file: "IMG_0515.JPG", alt: "Person in rotem Bühnenlicht" },
            { position: [70, 76, 11, 12], file: "PHO00637.JPG", alt: "Person mit einem Getränk" },
            { position: [86, 85, 13, 14], file: "IMG_0510.JPG", alt: "Frau in einem Sessel" },
        ],
    }],
    [7, {
        photos: [
            { position: [0, 10.3, 25.8, 29.3], file: "R1-09096-0006.JPG", alt: "Schwarz-Weiß-Fotografie eines Körpers" },
            { position: [47, 0, 12, 15], file: "PHO00637.JPG", alt: "Person mit einem Getränk" },
            { position: [29.2, 0, 17.2, 49.1], file: "R1-02486-0020 Kopie.JPG", alt: "Porträt einer Frau in rosafarbener Bluse" },
            { position: [0, 49.3, 42.8, 49.5], file: "R1-06665-0030.JPG", alt: "Person fotografiert mit einem Mobiltelefon" },
            { position: [42.8, 60.2, 11.8, 29.8], file: "januar00013.jpg", alt: "Schwarz-Weiß-Fotografie eines Baumes" },
            { position: [49.2, 37.5, 18.4, 20.5], file: "Bild 7.jpg", alt: "Frau im Dunkeln" },
            { position: [68, 54.7, 32, 43], file: "R1-07036-0031.JPG", alt: "Frau im Abendlicht" },
        ],
    }],
    [8, {
        photos: [
            { position: [2, 1, 18, 24], file: "Bild 16.jpg", alt: "Gegenstände auf einem Tisch" },
            { position: [2, 25, 19, 51], file: "Bild 5 (2).jpg", alt: "Person in einer Straßenszene" },
            { position: [21.2, 7, 78.8, 92], file: "IMG_0589.JPG", alt: "Blau-weiße Planen in einem Metallcontainer" },
        ],
    }],
    [9, {
        photos: [
            { position: [16.4, 23, 63.1, 77], file: "IMG_0510.JPG", alt: "Frau in einem Sessel" },
            { position: [79.7, 4, 20.3, 49.5], file: "Bild 13.jpg", alt: "Frau in einer nächtlichen Straßenszene" },
            { position: [80, 53.8, 20, 22], file: "IMG_0503.JPG", alt: "Menschen bei einer nächtlichen Veranstaltung" },
        ],
    }],
    [10, {
        photos: [
            { position: [17, 0, 62.5, 79.5], file: "IMG_0585.JPG", alt: "Nahaufnahme einer Person" },
            { position: [79.5, 0, 20.5, 52], file: "Bild 7.jpg", alt: "Frau im Dunkeln" },
            { position: [79.5, 52, 20.5, 23.5], file: "R1-01981-003A.jpg", alt: "Person vor einer Graffitiwand" },
            { position: [79.5, 75.5, 20.5, 24.5], file: "IMG_0514.JPG", alt: "Graffiti-bemaltes Auto" },
        ],
    }],
    [11, {
        photos: [
            { position: [42, 0, 41, 100], file: "IMG_0515.JPG", alt: "Person in rotem Bühnenlicht" },
            { position: [83, 0, 17, 53], file: "IMG_0568.JPG", alt: "Licht in einer nächtlichen Szene" },
            { position: [83, 53, 17, 47], file: "IMG_0018.jpeg", alt: "Schwarz-Weiß-Fotografie eines Zimmers" },
        ],
    }],
    [12, {
        photos: [
            { position: [0, 0, 20, 25], file: "IMG_0034.jpg", alt: "Schwarz-Weiß-Fotografie eines Baumes" },
            { position: [26, 0, 26, 43], file: "R1-07036-0023 2.JPG", alt: "Zwei Personen auf einer Veranstaltung" },
            { position: [52, 0, 25, 34], file: "R1-09096-0017.JPG", alt: "Schwarz-Weiß-Porträt am Fenster" },
            { position: [77.5, 0, 22.5, 52.5], file: "Untitled (39).jpg", alt: "Schwarz-Weiß-Fotografie von Strukturen" },
            { position: [0, 26, 25, 29], file: "000029.jpg", alt: "Zwei Menschen umarmen sich" },
            { position: [53, 47, 11, 33], file: "R1-06663-017A.JPG", alt: "Person auf einer Straße" },
            { position: [0, 74, 20, 26], file: "R1-09171-0006.jpg", alt: "Menschen liegen auf einer Wiese" },
            { position: [40, 43.5, 12, 26], file: "januar00013.jpg", alt: "Schwarz-Weiß-Fotografie eines Baumes" },
            { position: [65, 53, 35, 44], file: "R1-07036-0031.JPG", alt: "Frau im Abendlicht" },
        ],
    }],
    [14, {
        photos: [
            { position: [30, 18, 14, 17], file: "IMG_0018.jpeg", alt: "Schwarz-Weiß-Fotografie eines Zimmers" },
            { position: [45.5, 0, 15, 46], file: "IMG_0024.jpeg", alt: "Frau in einem hellen Zimmer" },
            { position: [60.5, 0, 39.5, 100], file: "R1-07825-032A.JPG", alt: "Hochhaus im Bau" },
            { position: [38, 54, 18, 46], file: "R1-08986-033A.JPG", alt: "Frau am Meer" },
        ],
    }],
    [15, {
        photos: [
            { position: [60, 0, 40, 100], file: "IMG_0577.JPG", alt: "Porträt einer Frau mit grüner Halskette" },
            { position: [20, 2, 28, 35], file: "R1-07036-0025.JPG", alt: "Silhouette vor einem Fenster" },
            { position: [30, 39, 27, 21], file: "IMG_0528.JPG", alt: "Pferdebild auf einem Lieferwagen" },
            { position: [34, 61, 17, 39], file: "R1-07036-0023 2.JPG", alt: "Zwei Personen auf einer Veranstaltung" },
            { position: [0, 54, 18, 46], file: "R1-09171-0006.jpg", alt: "Menschen auf einer Wiese" },
        ],
    }],
    [16, {
        photos: [
            { position: [0, 0, 22, 24], file: "IMG_0435.jpg", alt: "Nachtaufnahme mit hellem Licht" },
            { position: [22, 0, 12, 27], file: "IMG_6695.jpg", alt: "Silhouette im Sonnenlicht" },
            { position: [0, 26, 21, 33], file: "IMG_0600.JPG", alt: "Sonnenlicht über einer Stadt" },
            { position: [0, 60, 29, 40], file: "R1-09096-0032.JPG", alt: "Schwarz-Weiß-Fotografie zweier Personen" },
            { position: [35, 0, 20, 34], file: "IMG_0568.JPG", alt: "Licht in einer nächtlichen Szene" },
        ],
    }],
    [17, {
        photos: [
            { position: [0, 0, 29, 34], file: "R1-02831-0004.JPG", alt: "Frau zeigt ihre Hand vor einer Kamera" },
            { position: [54, 0, 29, 36], file: "IMG_0596.JPG", alt: "Zwei Frauen bei einer Veranstaltung" },
            { position: [83, 0, 17, 22], file: "R1-07825-024A.JPG", alt: "Menschen in einem Club" },
            { position: [14, 76, 15, 24], file: "R1-07036-0004.JPG", alt: "Person auf einem Campingplatz" },
            { position: [29, 70, 26, 30], file: "B4CA4EA9-4054-4A17-BDDE-9C44C99042E5.jpg", alt: "Wandcollage mit farbigen Schriftzeichen" },
            { position: [56, 70, 26, 30], file: "IMG_0520.JPG", alt: "Person bereitet Make-up vor" },
        ],
    }],
    [18, {
        word: "Täuschung",
        className: "hot-word--small",
        photos: [
            {
                position: [6.4, 18.5, 19.2, 51.5],
                file: "R1-09096-0006.JPG",
                alt: "Schwarz-Weiß-Detail zweier Körper",
            },
            {
                position: [25.6, 18.5, 15.2, 18.2],
                file: "R1-09096-0030.JPG",
                alt: "Schwarz-Weiß-Fotografie eines gedeckten Tisches",
            },
            {
                position: [40.8, 0, 22.2, 58.8],
                file: "R1-08311-004A.JPG",
                alt: "Schwan auf dunklem Wasser",
            },
            {
                position: [63, 0, 37, 100],
                file: "R1-08986-029A.JPG",
                alt: "Blonde Frau mit Sonnenbrille und Cocktail",
            },
        ],
    }],
    [19, {
        photos: [
            { position: [0, 0, 74, 100], file: "R1-09096-0025.JPG", alt: "Schwarz-Weiß-Porträt mit Mobiltelefon" },
            { position: [74, 59, 26, 30], file: "R1-09171-0006.jpg", alt: "Menschen liegen auf einer Wiese" },
        ],
    }],
    [20, {
        word: "real",
        className: "hot-word--large",
        photos: [
            {
                position: [0, 0, 25.4, 67.3],
                file: "R1-09096-0032.JPG",
                alt: "Schwarz-Weiß-Fotografie einer liegenden Person",
            },
            {
                position: [69, 0, 31, 30.5],
                file: "R1-09171-0007.JPG",
                alt: "Menschen liegen auf einer Wiese",
            },
            {
                position: [27.5, 30.5, 72.5, 44.5],
                file: "R1-08986-009A.JPG",
                alt: "Gruppe junger Menschen auf der Straße",
            },
            {
                position: [0, 67.3, 27.5, 32.7],
                file: "R1-08311-009A.JPG",
                alt: "Muscheln und Steine auf hellem Untergrund",
            },
        ],
    }],
    [21, {
        photos: [
            { position: [0, 0, 25, 24], file: "R1-02486-0009.JPG", alt: "Menschen gestalten einen Blumenstrauß" },
            { position: [62, 0, 38, 47], file: "R1-09096-0017.JPG", alt: "Schwarz-Weiß-Porträt am Fenster" },
            { position: [26, 27, 25, 30], file: "R1-09096-0027.JPG", alt: "Blüten in der Nacht" },
            { position: [0, 58, 22, 29], file: "R1-09096-0020.JPG", alt: "Schwarz-Weiß-Foto in einem Auto" },
            { position: [22, 58, 21, 42], file: "josybearbeitete.jpg", alt: "Person in einem Sessel" },
            { position: [49, 57, 17, 27], file: "R1-09096-0002.JPG", alt: "Schwarz-Weiß-Porträt eines Mannes" },
            { position: [68, 47, 32, 30], file: "R1-06667-0013.JPG", alt: "Person auf dem Boden" },
        ],
    }],
    [22, {
        word: "repeat",
        className: "hot-word--large",
        photos: [
            {
                position: [0, 24, 25.4, 31],
                file: "R1-07824-017A.JPG",
                alt: "Zwei Personen neben einem Auto",
            },
            {
                position: [25.4, 0, 13.6, 40],
                file: "R1-07824-006A.JPG",
                alt: "Handschriftliches Graffiti auf einer Wand",
            },
            {
                position: [39.2, 0, 60.8, 74],
                file: "R1-07036-0033.JPG",
                alt: "Person in einer nächtlichen blauen Szene",
            },
            {
                position: [12, 55, 27, 32],
                file: "R1-08986-028A.jpg",
                alt: "Person in einer Bar bei Nacht",
            },
            {
                position: [39, 74, 21, 26],
                file: "R1-09171-0011.JPG",
                alt: "Rote Stiefel und eine Hand mit einer Flasche",
            },
        ],
    }],
])

const pageDescriptions = [
    "Landingpage SoftAir: geliehene Nostalgie, Lost Future und Authentizität.",
    "Typografische Einleitung: Soft Air und geliehene Nostalgie.",
    "Soft Air, Erinnerungen und visuelle Fragmente.",
    "Normcore, Mainstream, Stereotype und (Anti-)Pick-Me.",
    "SoftAir als plakative typografische Wortkonstellation.",
    "More than anything that's in the time.",
    "Fotocollage aus persönlichen Erinnerungen und Konsumobjekten.",
    "Aufbauend auf meinem visuellen Essay In the Air möchte ich mich mit der Authentizität von Bild und Schrift beschäftigen.",
    "Einleitung zur geliehenen Nostalgie, Generation Z und wiederkehrenden Trends.",
    "Lost Future: die Ästhetik einer verlorenen Zukunft.",
    "Identitätsbildung, Trendrhythmus, Mimese und Zugehörigkeit.",
    "Soziale Medien, erlernte Ästhetiken und Identität als Rolle.",
    "Täuschung, Nostalgie und die Frage nach einer Identitätsstrategie.",
    "Performance, Inszenierung und die Bedeutung von Authentizität.",
    "Authentizität als Atmosphäre, Style-Marker und Gruppenzeichen.",
    "Typografische Wortfragmente und visuelle Referenzen.",
    "SELF: Selbstbild und wiederkehrende persönliche Erinnerungen.",
    "Täuschung: Fotografie und visuelle Authentizität.",
    "Fotografische Erinnerung und Selbstinszenierung.",
    "Real: Gruppenbilder, Erinnerungsobjekte und Authentizität.",
    "Fotografische Fragmente aus Alltag und Erinnerung.",
    "Repeat: Wiederholung und visuelle Erinnerung.",
]

const photoPreview = document.createElement("div")
photoPreview.className = "photo-preview"
photoPreview.setAttribute("aria-hidden", "true")
const previewImage = document.createElement("img")
previewImage.alt = ""
photoPreview.append(previewImage)
document.body.append(photoPreview)

function createOriginalWord(text, className, pageNumber) {
    const word = document.createElement("img")
    word.className = `hot-word ${className}`
    word.src = `assets/softair/landing-letters/words/${pageNumber}.png`
    word.alt = text
    word.draggable = false
    return word
}

function createAnimatedWord(text, className) {
    const word = document.createElement("div")
    word.className = `animated-word ${className}`
    word.setAttribute("role", "img")
    word.setAttribute("aria-label", text)
    Array.from(text.toUpperCase()).forEach((character) => {
        const letter = document.createElement("span")
        letter.className = "variable-letter"
        letter.textContent = character
        word.append(letter)
    })
    word.addEventListener("pointermove", (event) => {
        if (event.pointerType === "mouse" || event.pointerType === "pen") {
            updatePosterTypography(word, event.clientX, event.clientY)
        }
    })
    word.addEventListener("pointerleave", () => resetPosterTypography(word))
    return word
}

function createReferenceText(fragment) {
    const line = document.createElement("span")
    const isVertical = fragment.height > fragment.width * 1.5
    line.className = `reference-text${isVertical ? " is-vertical" : ""}`
    line.setAttribute("aria-label", fragment.text)
    line.style.left = `${(fragment.x + (isVertical ? fragment.width / 2 : 0)) * 100}%`
    line.style.top = `${(fragment.y + (isVertical ? fragment.height / 2 : 0)) * 100}%`
    line.style.width = `${(isVertical ? fragment.height : fragment.width) * 100}%`
    line.style.height = `${(isVertical ? fragment.width : fragment.height) * 100}%`
    line.style.setProperty("--text-height", `${(isVertical ? fragment.width : fragment.height) * 100}cqh`)

    appendFormattedText(line, fragment.text)

    if (isVertical) {
        line.style.transform = "translate(-50%, -50%) rotate(90deg)"
    }

    return line
}

function createTextHighlight(text) {
    const highlight = document.createElement("span")
    highlight.className = "text-highlight"
    highlight.setAttribute("aria-label", `${text}, animierte Hervorhebung`)
    Array.from(text).forEach((character, index) => {
        if (/\s/.test(character)) {
            highlight.append(document.createTextNode(character))
            return
        }

        const letter = document.createElement("span")
        letter.className = "text-highlight__letter"
        letter.textContent = character
        letter.style.setProperty("--letter-index", index)
        highlight.append(letter)
    })
    highlight.addEventListener("pointerenter", () => highlight.classList.add("is-typing"))
    highlight.addEventListener("pointerleave", () => highlight.classList.remove("is-typing"))
    highlight.addEventListener("focus", () => highlight.classList.add("is-typing"))
    highlight.addEventListener("blur", () => highlight.classList.remove("is-typing"))
    highlight.tabIndex = 0
    return highlight
}

function appendFormattedText(target, text) {
    const pattern = /(\*[^*]+\*|Authentizität|Nostalgie|Rhythmus|Generation\s+Z|Gen\s+Z)/giu
    let cursor = 0

    for (const match of text.matchAll(pattern)) {
        const [token] = match
        const start = match.index
        if (start > cursor) target.append(document.createTextNode(text.slice(cursor, start)))

        if (token.startsWith("*")) {
            const emphasis = document.createElement("em")
            appendFormattedText(emphasis, token.slice(1, -1))
            target.append(emphasis)
        } else {
            target.append(createTextHighlight(token))
        }
        cursor = start + token.length
    }

    if (cursor < text.length) target.append(document.createTextNode(text.slice(cursor)))
}

function createEssayTokens() {
    const tokens = []
    const highlightPattern = /^(Authentizität|Nostalgie|Rhythmus|Generation\s+Z|Gen\s+Z)(?=$|[.,?!:;…¹²])/iu

    Object.keys(window.softairEssayPages)
        .map(Number)
        .sort((a, b) => a - b)
        .forEach((pageNumber) => {
            window.softairEssayPages[pageNumber].forEach((paragraph) => {
                if (tokens.length > 0) tokens.push({ paragraphBreak: true })

                const segments = paragraph.match(/(?:[^\s]*\*[^*]+\*[^\s]*)|Generation\s+Z|Gen\s+Z|[^\s]+/giu) || []
                segments.forEach((segment) => {
                    const italic = segment.match(/^([^*]*)\*([^*]+)\*([^*]*)$/u)
                    if (italic) {
                        const [, prefix, emphasized, suffix] = italic
                        if (prefix) tokens.push({ text: prefix, type: "normal" })
                        emphasized.split(/\s+/u).forEach((text, index) => {
                            tokens.push({ text, type: "italic", joinBefore: index === 0 && Boolean(prefix) })
                        })
                        if (suffix) tokens.push({ text: suffix, type: "normal", joinBefore: true })
                        return
                    }

                    const highlighted = segment.match(highlightPattern)?.[1]
                    if (!highlighted) {
                        tokens.push({ text: segment, type: "normal" })
                        return
                    }

                    tokens.push({ text: highlighted, type: "highlight" })
                    const remainder = segment.slice(highlighted.length)
                    if (remainder) tokens.push({ text: remainder, type: "normal", joinBefore: true })
                })
            })
        })

    return tokens
}

function measureEssayToken(context, token, fontSize) {
    const fontFamily = token.type === "highlight" ? '"Roboto Flex", Arial, sans-serif' : '"ABC Areal Semi Mono", "Courier New", monospace'
    const fontStyle = token.type === "italic" ? "italic " : ""
    const fontWeight = token.type === "highlight" ? 600 : 400
    context.font = `${fontStyle}${fontWeight} ${fontSize}px ${fontFamily}`
    return context.measureText(token.text).width
}

function getEssayIntervals(page, top, lineHeight, margin) {
    const pageRect = page.getBoundingClientRect()
    const blocked = [...page.querySelectorAll(".reference-photo")]
        .map((photo) => {
            const rect = photo.getBoundingClientRect()
            return {
                left: Math.max(margin, rect.left - pageRect.left - 6),
                right: Math.min(pageRect.width - margin, rect.right - pageRect.left + 6),
                top: rect.top - pageRect.top - 6,
                bottom: rect.bottom - pageRect.top + 6,
            }
        })
        .filter((rect) => rect.bottom > top && rect.top < top + lineHeight)
        .sort((a, b) => a.left - b.left)

    const merged = []
    blocked.forEach((rect) => {
        const previous = merged.at(-1)
        if (previous && rect.left <= previous.right) {
            previous.right = Math.max(previous.right, rect.right)
        } else {
            merged.push({ left: rect.left, right: rect.right })
        }
    })

    const intervals = []
    let left = margin
    merged.forEach((rect) => {
        if (rect.left > left) intervals.push({ left, right: rect.left })
        left = Math.max(left, rect.right)
    })
    if (left < pageRect.width - margin) {
        intervals.push({ left, right: pageRect.width - margin })
    }
    return intervals
}

function createEssayLine(page, words, left, top, fontSize, lineHeight) {
    const copy = page.querySelector(".essay-copy") || document.createElement("article")
    if (!copy.isConnected) {
        copy.className = "essay-copy"
        copy.setAttribute("aria-label", "Essaytext")
        page.append(copy)
    }

    const line = document.createElement("span")
    line.className = "essay-copy__line"
    line.style.left = `${left}px`
    line.style.top = `${top}px`
    line.style.fontSize = `${fontSize}px`
    line.style.lineHeight = `${lineHeight}px`

    words.forEach((word, index) => {
        if (index > 0 && !word.joinBefore) line.append(document.createTextNode(" "))
        appendFormattedText(line, word.text)
    })
    copy.append(line)
}

function createEssayContinuation(tokens) {
    if (tokens.length === 0) return

    const continuation = document.createElement("article")
    continuation.className = "essay-continuation"
    continuation.setAttribute("aria-label", "Fortsetzung des Essaytexts")
    let paragraph = document.createElement("p")
    continuation.append(paragraph)

    tokens.forEach((token) => {
        if (token.paragraphBreak) {
            paragraph = document.createElement("p")
            continuation.append(paragraph)
            return
        }

        if (paragraph.childNodes.length > 0 && !token.joinBefore) {
            paragraph.append(document.createTextNode(" "))
        }
        appendFormattedText(paragraph, token.text)
    })

    collage.append(continuation)
}

function layoutEssayText() {
    const tokens = createEssayTokens()
    const context = document.createElement("canvas").getContext("2d")
    if (!context) return

    collage.querySelectorAll(".essay-copy").forEach((copy) => copy.remove())
    collage.querySelector(".essay-continuation")?.remove()

    let tokenIndex = 0
    const lineHeightRatio = 1.08

    for (let pageNumber = 8; pageNumber <= 22 && tokenIndex < tokens.length; pageNumber += 1) {
        const page = collage.querySelector(`.reference-page[data-page="${pageNumber}"]`)
        if (!page) continue

        const pageRect = page.getBoundingClientRect()
        const fontSize = 16 * (4 / 3)
        const lineHeight = fontSize * lineHeightRatio
        const margin = pageRect.width * 0.012
        const maxLineWidth = pageRect.width * (window.innerWidth <= 700 ? 0.96 : 0.32)
        let top = margin

        while (top + lineHeight <= pageRect.height - margin && tokenIndex < tokens.length) {
            const intervals = getEssayIntervals(page, top, lineHeight, margin)
            let lineHasWords = false
            let paragraphBreak = false

            for (const interval of intervals) {
                const width = Math.min(interval.right - interval.left, maxLineWidth)
                if (width <= 0) continue
                const words = []
                let usedWidth = 0

                while (tokenIndex < tokens.length) {
                    let token = tokens[tokenIndex]
                    if (token.paragraphBreak) {
                        tokenIndex += 1
                        paragraphBreak = true
                        break
                    }

                    const spaceWidth = words.length > 0 && !token.joinBefore
                        ? measureEssayToken(context, { text: " ", type: "normal" }, fontSize)
                        : 0
                    const tokenWidth = measureEssayToken(context, token, fontSize)

                    if (tokenWidth + spaceWidth > width - usedWidth) break
                    words.push(token)
                    usedWidth += tokenWidth + spaceWidth
                    tokenIndex += 1
                }

                if (words.length > 0) {
                    createEssayLine(page, words, interval.left, top, fontSize, lineHeight)
                    lineHasWords = true
                }
                if (paragraphBreak) break
            }

            top += lineHeight * (paragraphBreak && lineHasWords ? 1.5 : 1)
        }
    }

    createEssayContinuation(tokens.slice(tokenIndex))
}

function animateOriginalWord(word, pointerX, pointerY) {
    if (!word) return

    const rect = word.getBoundingClientRect()
    const distance = Math.hypot(
        (pointerX - (rect.left + rect.width / 2)) / window.innerWidth,
        (pointerY - (rect.top + rect.height / 2)) / window.innerHeight,
    )
    const influence = Math.max(0, 1 - distance / 0.45)
    const offsetX = ((pointerX - (rect.left + rect.width / 2)) / rect.width) * influence * 8
    const offsetY = ((pointerY - (rect.top + rect.height / 2)) / rect.height) * influence * 8
    word.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${1 + influence * 0.1})`
}

function updateLandingArtwork(word, pointerX, pointerY) {
    word.querySelectorAll(".landing-letter").forEach((letter) => {
        const rect = letter.getBoundingClientRect()
        const distance = Math.hypot(
            (pointerX - (rect.left + rect.width / 2)) / window.innerWidth,
            (pointerY - (rect.top + rect.height / 2)) / window.innerHeight,
        )
        const influence = Math.round(Math.max(0, 1 - distance / 0.45) * 4) / 4
        const offsetX = ((pointerX - (rect.left + rect.width / 2)) / rect.width) * influence * 8
        const offsetY = ((pointerY - (rect.top + rect.height / 2)) / rect.height) * influence * 8
        const scale = 1 + influence * 0.1
        letter.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`
    })
}

function resetLandingArtwork(word) {
    word.querySelectorAll(".landing-letter").forEach((letter) => {
        letter.style.removeProperty("transform")
    })
}

function updatePosterTypography(poster, pointerX, pointerY) {
    poster.querySelectorAll(".variable-letter").forEach((letter) => {
        const rect = letter.getBoundingClientRect()
        const distance = Math.hypot(
            (pointerX - (rect.left + rect.width / 2)) / window.innerWidth,
            (pointerY - (rect.top + rect.height / 2)) / window.innerHeight,
        )
        const weight = Math.min(1000, Math.round(100 + distance * 900))
        letter.style.fontVariationSettings = `"wght" ${weight}`
    })
}

function resetPosterTypography(poster) {
    poster.querySelectorAll(".variable-letter").forEach((letter) => {
        letter.style.removeProperty("font-variation-settings")
    })
}

function resetOriginalWord(word) {
    word.style.removeProperty("transform")
    word.classList.remove("is-visible")
}

function showPhotoPreview(page, interaction, photo, pointerX, pointerY) {
    previewImage.src = `assets/softair/originals/${photo.file}`
    if (interaction.wordElement) {
        interaction.wordElement.classList.add("is-visible")
        photoPreview.append(interaction.wordElement)
        if (Number.isFinite(pointerX) && Number.isFinite(pointerY)) {
            animateOriginalWord(interaction.wordElement, pointerX, pointerY)
        }
    }
    photoPreview.classList.add("is-visible")
}

function hidePhotoPreview(page, interaction) {
    photoPreview.classList.remove("is-visible")
    previewImage.removeAttribute("src")
    if (interaction.wordElement) {
        page.append(interaction.wordElement)
        resetOriginalWord(interaction.wordElement)
    }
}

for (let number = 1; number <= 22; number += 1) {
    const page = document.createElement("section")
    page.className = "reference-page"
    page.dataset.page = String(number)
    page.setAttribute("aria-label", `Seite ${number} von 22: ${pageDescriptions[number - 1]}`)

    const pageText = window.softairPageText.find((entry) => entry.page === number)
    pageText?.blocks.forEach((fragment) => {
        if (number >= 8 && number <= 15 && fragment.x < 0.23) return
        page.append(createReferenceText(fragment))
    })

    if (number === 5) {
        const poster = document.createElement("div")
        poster.className = "stolen-nostalgia"
        poster.setAttribute("aria-label", "STOLEN NOSTALGIA")
        poster.setAttribute("role", "img")
        ;["STOLEN", "NOSTALGIA"].forEach((word) => {
            const line = document.createElement("span")
            line.className = "stolen-nostalgia__line"
            line.setAttribute("aria-hidden", "true")
            Array.from(word).forEach((character) => {
                const letter = document.createElement("span")
                letter.className = "stolen-letter variable-letter"
                letter.textContent = character
                line.append(letter)
            })
            poster.append(line)
        })
        poster.addEventListener("pointermove", (event) => {
            if (event.pointerType === "mouse" || event.pointerType === "pen") {
                updatePosterTypography(poster, event.clientX, event.clientY)
            }
        })
        poster.addEventListener("pointerleave", () => resetPosterTypography(poster))
        page.append(poster)
    }

    const interaction = interactivePages.get(number)
    if (interaction) {
        if (interaction.word) {
            interaction.wordElement = number === 20
                ? createAnimatedWord("REAL", "animated-word--real")
                : createOriginalWord(interaction.word, interaction.className, number)
            page.append(interaction.wordElement)
        }

        interaction.photos.forEach((photo) => {
            const [x, y, width, height] = photo.position
            const originalSource = `assets/softair/originals/${photo.file}`
            const hotspot = document.createElement("a")
            hotspot.className = "reference-photo"
            hotspot.href = originalSource
            hotspot.target = "_blank"
            hotspot.rel = "noopener"
            hotspot.dataset.original = originalSource
            hotspot.style.left = `${x}%`
            hotspot.style.top = `${y}%`
            hotspot.style.width = `${width}%`
            hotspot.style.height = `${height}%`
            hotspot.setAttribute("aria-label", `${photo.alt} — Originalfoto öffnen`)

            const image = document.createElement("img")
            image.src = originalSource
            image.alt = photo.alt
            image.loading = "lazy"
            image.decoding = "async"
            hotspot.append(image)

            hotspot.addEventListener("pointerenter", (event) => {
                if (event.pointerType !== "mouse" && event.pointerType !== "pen") return
                showPhotoPreview(page, interaction, photo, event.clientX, event.clientY)
            })
            hotspot.addEventListener("pointermove", (event) => {
                if (event.pointerType !== "mouse" && event.pointerType !== "pen") return
                animateOriginalWord(interaction.wordElement, event.clientX, event.clientY)
            })
            hotspot.addEventListener("pointerleave", () => {
                if (hotspot.matches(":focus-visible")) return
                hidePhotoPreview(page, interaction)
            })
            hotspot.addEventListener("focus", () => {
                showPhotoPreview(page, interaction, photo, window.innerWidth / 2, window.innerHeight / 2)
            })
            hotspot.addEventListener("blur", () => hidePhotoPreview(page, interaction))
            hotspot.addEventListener("keydown", (event) => {
                if (event.key !== "Escape") return
                hidePhotoPreview(page, interaction)
                hotspot.blur()
            })

            page.append(hotspot)
        })
    }

    if (number === 21) {
        page.append(createAnimatedWord("HONEST", "animated-word--honest"))
    }

    if (number === 1 || number === 2 || number === 3) {
        const landingTitle = document.createElement(number === 1 ? "h1" : "div")
        const titleVariant = number === 2
            ? " landing-word--pink"
            : number === 3
                ? " landing-word--dark-overlay"
                : ""
        landingTitle.className = `landing-word${titleVariant}`
        if (number === 1) {
            landingTitle.setAttribute("aria-label", "SoftAir")
        } else {
            landingTitle.setAttribute("aria-hidden", "true")
        }
        Array.from("softair").forEach((character) => {
            const letter = document.createElement("img")
            letter.className = `landing-letter landing-letter--${character}`
            letter.src = `assets/softair/landing-letters/${character}.png`
            letter.alt = ""
            letter.draggable = false
            landingTitle.append(letter)
        })
        landingTitle.addEventListener("pointermove", (event) => {
            if (event.pointerType === "mouse" || event.pointerType === "pen") {
                updateLandingArtwork(landingTitle, event.clientX, event.clientY)
            }
        })
        landingTitle.addEventListener("pointerleave", () => resetLandingArtwork(landingTitle))
        page.append(landingTitle)
    }

    collage.append(page)
}

document.fonts.ready.then(layoutEssayText)
window.addEventListener("resize", () => {
    window.requestAnimationFrame(layoutEssayText)
})
