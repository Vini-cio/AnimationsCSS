// Teclado mecánico compacto (60 %) con distribución española.
// Cada tecla: [código de KeyboardEvent.code, texto, ancho en unidades (1 = tecla normal), clase extra]

const LAYOUT = [
    [['Escape', 'Esc', 1, 'accent'], ['Digit1', '1'], ['Digit2', '2'], ['Digit3', '3'], ['Digit4', '4'], ['Digit5', '5'],
        ['Digit6', '6'], ['Digit7', '7'], ['Digit8', '8'], ['Digit9', '9'], ['Digit0', '0'], ['Minus', "'"], ['Equal', '¡'],
        ['Backspace', '⌫', 2, 'mod']],
    [['Tab', 'Tab', 1.5, 'mod'], ['KeyQ', 'Q'], ['KeyW', 'W'], ['KeyE', 'E'], ['KeyR', 'R'], ['KeyT', 'T'], ['KeyY', 'Y'],
        ['KeyU', 'U'], ['KeyI', 'I'], ['KeyO', 'O'], ['KeyP', 'P'], ['BracketLeft', '`'], ['BracketRight', '+'],
        ['Backslash', 'Ç', 1.5, 'mod']],
    [['CapsLock', 'Bloq', 1.75, 'mod'], ['KeyA', 'A'], ['KeyS', 'S'], ['KeyD', 'D'], ['KeyF', 'F'], ['KeyG', 'G'],
        ['KeyH', 'H'], ['KeyJ', 'J'], ['KeyK', 'K'], ['KeyL', 'L'], ['Semicolon', 'Ñ'], ['Quote', '´'],
        ['Enter', 'Intro', 2.25, 'accent']],
    [['ShiftLeft', 'Mayús', 2.25, 'mod'], ['KeyZ', 'Z'], ['KeyX', 'X'], ['KeyC', 'C'], ['KeyV', 'V'], ['KeyB', 'B'],
        ['KeyN', 'N'], ['KeyM', 'M'], ['Comma', ','], ['Period', '.'], ['Slash', '-'], ['ShiftRight', 'Mayús', 2.75, 'mod']],
    [['ControlLeft', 'Ctrl', 1.25, 'mod'], ['MetaLeft', '◆', 1.25, 'mod'], ['AltLeft', 'Alt', 1.25, 'mod'],
        ['Space', '', 6.25, 'space'], ['AltRight', 'Alt Gr', 1.25, 'mod'], ['MetaRight', '◆', 1.25, 'mod'],
        ['ContextMenu', '☰', 1.25, 'mod'], ['ControlRight', 'Ctrl', 1.25, 'mod']],
]

const keysBox = document.querySelector('.keyboard__keys')
const screenText = document.querySelector('.screen__text')
const keys = new Map()

for (const row of LAYOUT) {
    for (const [code, label, width = 1, kind = ''] of row) {
        const key = document.createElement('span')
        key.className = `key ${kind}`.trim()
        key.style.gridColumn = `span ${width * 4}`   // 4 columnas del grid por unidad
        key.textContent = label
        key.dataset.code = code
        keysBox.append(key)
        keys.set(code, key)
    }
}

// Texto de la pantalla: empieza con un mensaje y se reemplaza al escribir.
let typed = null
const MAX = 34

function write(code, char) {
    if (typed === null) typed = ''
    if (code === 'Backspace') typed = typed.slice(0, -1)
    else if (code === 'Enter') typed = ''
    else if (char) typed = (typed + char).slice(-MAX)
    screenText.textContent = typed || ' '
}

function press(code) {
    const key = keys.get(code)
    if (!key) return
    key.classList.add('down')
    // La ola de luz: las teclas vecinas se iluminan un instante.
    key.classList.remove('ripple')
    void key.offsetWidth
    key.classList.add('ripple')
}

const release = (code) => keys.get(code)?.classList.remove('down')

document.addEventListener('keydown', (e) => {
    if (!keys.has(e.code)) return
    if (['Tab', 'Space', 'Quote', 'Slash', 'Backspace'].includes(e.code)) e.preventDefault()
    press(e.code)
    write(e.code, e.key.length === 1 ? e.key : '')
})

document.addEventListener('keyup', (e) => release(e.code))
window.addEventListener('blur', () => keys.forEach((k) => k.classList.remove('down')))

// También se puede "teclear" con el ratón.
keysBox.addEventListener('pointerdown', (e) => {
    const key = e.target.closest('.key')
    if (!key) return
    press(key.dataset.code)
    const label = key.dataset.code === 'Space' ? ' ' : key.textContent
    write(key.dataset.code, label.length === 1 ? label.toLowerCase() : '')
    const up = () => { release(key.dataset.code); document.removeEventListener('pointerup', up) }
    document.addEventListener('pointerup', up)
})
