// Tabla periódica: datos de los 118 elementos y su colocación en el grid.

const FAMILIES = {
    alk: 'Metales alcalinos',
    ae: 'Alcalinotérreos',
    tm: 'Metales de transición',
    pt: 'Otros metales',
    md: 'Metaloides',
    nm: 'No metales',
    hal: 'Halógenos',
    ng: 'Gases nobles',
    ln: 'Lantánidos',
    an: 'Actínidos',
}

// Símbolo, nombre y masa atómica (entre paréntesis, la del isótopo más estable).
const DATA = `H Hidrógeno 1.008|He Helio 4.0026|Li Litio 6.94|Be Berilio 9.0122|B Boro 10.81|C Carbono 12.011|
N Nitrógeno 14.007|O Oxígeno 15.999|F Flúor 18.998|Ne Neón 20.180|Na Sodio 22.990|Mg Magnesio 24.305|
Al Aluminio 26.982|Si Silicio 28.085|P Fósforo 30.974|S Azufre 32.06|Cl Cloro 35.45|Ar Argón 39.948|
K Potasio 39.098|Ca Calcio 40.078|Sc Escandio 44.956|Ti Titanio 47.867|V Vanadio 50.942|Cr Cromo 51.996|
Mn Manganeso 54.938|Fe Hierro 55.845|Co Cobalto 58.933|Ni Níquel 58.693|Cu Cobre 63.546|Zn Zinc 65.38|
Ga Galio 69.723|Ge Germanio 72.630|As Arsénico 74.922|Se Selenio 78.971|Br Bromo 79.904|Kr Kriptón 83.798|
Rb Rubidio 85.468|Sr Estroncio 87.62|Y Itrio 88.906|Zr Circonio 91.224|Nb Niobio 92.906|Mo Molibdeno 95.95|
Tc Tecnecio (98)|Ru Rutenio 101.07|Rh Rodio 102.91|Pd Paladio 106.42|Ag Plata 107.87|Cd Cadmio 112.41|
In Indio 114.82|Sn Estaño 118.71|Sb Antimonio 121.76|Te Telurio 127.60|I Yodo 126.90|Xe Xenón 131.29|
Cs Cesio 132.91|Ba Bario 137.33|La Lantano 138.91|Ce Cerio 140.12|Pr Praseodimio 140.91|Nd Neodimio 144.24|
Pm Prometio (145)|Sm Samario 150.36|Eu Europio 151.96|Gd Gadolinio 157.25|Tb Terbio 158.93|Dy Disprosio 162.50|
Ho Holmio 164.93|Er Erbio 167.26|Tm Tulio 168.93|Yb Iterbio 173.05|Lu Lutecio 174.97|Hf Hafnio 178.49|
Ta Tantalio 180.95|W Wolframio 183.84|Re Renio 186.21|Os Osmio 190.23|Ir Iridio 192.22|Pt Platino 195.08|
Au Oro 196.97|Hg Mercurio 200.59|Tl Talio 204.38|Pb Plomo 207.2|Bi Bismuto 208.98|Po Polonio (209)|
At Astato (210)|Rn Radón (222)|Fr Francio (223)|Ra Radio (226)|Ac Actinio (227)|Th Torio 232.04|
Pa Protactinio 231.04|U Uranio 238.03|Np Neptunio (237)|Pu Plutonio (244)|Am Americio (243)|Cm Curio (247)|
Bk Berkelio (247)|Cf Californio (251)|Es Einstenio (252)|Fm Fermio (257)|Md Mendelevio (258)|No Nobelio (259)|
Lr Laurencio (266)|Rf Rutherfordio (267)|Db Dubnio (268)|Sg Seaborgio (269)|Bh Bohrio (270)|Hs Hasio (277)|
Mt Meitnerio (278)|Ds Darmstatio (281)|Rg Roentgenio (282)|Cn Copernicio (285)|Nh Nihonio (286)|Fl Flerovio (289)|
Mc Moscovio (290)|Lv Livermorio (293)|Ts Teneso (294)|Og Oganesón (294)`

const ELEMENTS = DATA.split('|').map((s, i) => {
    const [symbol, name, mass] = s.trim().split(' ')
    const number = i + 1
    return { number, symbol, name, mass, family: familyOf(number), ...positionOf(number) }
})

function familyOf(z) {
    const groups = {
        alk: [3, 11, 19, 37, 55, 87],
        ae: [4, 12, 20, 38, 56, 88],
        md: [5, 14, 32, 33, 51, 52],
        nm: [1, 6, 7, 8, 15, 16, 34],
        hal: [9, 17, 35, 53, 85, 117],
        ng: [2, 10, 18, 36, 54, 86, 118],
        pt: [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116],
    }
    for (const [family, list] of Object.entries(groups)) if (list.includes(z)) return family
    if (z >= 57 && z <= 71) return 'ln'
    if (z >= 89 && z <= 103) return 'an'
    return 'tm'
}

// Fila y columna en el grid de 18 columnas. Lantánidos y actínidos van aparte, en las filas 9 y 10.
function positionOf(z) {
    if (z === 1) return { row: 1, col: 1 }
    if (z === 2) return { row: 1, col: 18 }
    const periods = [[3, 10, 2], [11, 18, 3], [19, 36, 4], [37, 54, 5], [55, 86, 6], [87, 118, 7]]
    const [start, , row] = periods.find(([a, b]) => z >= a && z <= b)
    const i = z - start
    if (row <= 3) return { row, col: i < 2 ? i + 1 : i + 11 }
    if (row <= 5) return { row, col: i + 1 }
    if (i < 2) return { row, col: i + 1 }
    if (i < 17) return { row: row + 3, col: i + 1 }   // 57-71 y 89-103, columnas 3 a 17
    return { row, col: i - 13 }                        // 72-86 y 104-118 (grupos 4 a 18)
}

// ---------- Pintar ----------

const table = document.querySelector('.table')
const legend = document.querySelector('.legend')
const detail = {
    box: document.querySelector('.detail'),
    number: document.querySelector('.detail__number'),
    symbol: document.querySelector('.detail__symbol'),
    name: document.querySelector('.detail__name'),
    meta: document.querySelector('.detail__meta'),
}

ELEMENTS.forEach((el, i) => {
    const cell = document.createElement('button')
    cell.className = `element ${el.family}`
    cell.style.gridArea = `${el.row} / ${el.col}`
    cell.style.setProperty('--i', i)          // retraso de la animación de entrada
    cell.innerHTML = `<small>${el.number}</small><b>${el.symbol}</b>`
    cell.title = el.name
    cell.addEventListener('mouseenter', () => show(el))
    cell.addEventListener('focus', () => show(el))
    table.append(cell)
})

// Marcadores en el hueco donde irían lantánidos y actínidos.
for (const [row, family, text] of [[6, 'ln', '57–71'], [7, 'an', '89–103']]) {
    const mark = document.createElement('span')
    mark.className = `element placeholder ${family}`
    mark.style.gridArea = `${row} / 3`
    mark.textContent = text
    table.append(mark)
}

function show(el) {
    detail.box.className = `detail ${el.family} filled`
    detail.number.textContent = el.number
    detail.symbol.textContent = el.symbol
    detail.name.textContent = el.name
    detail.meta.textContent = `${FAMILIES[el.family]} · masa ${el.mass}`
}

// Leyenda: al pasar por una familia, el resto de elementos se atenúa.
for (const [key, label] of Object.entries(FAMILIES)) {
    const li = document.createElement('li')
    li.className = key
    li.dataset.family = key
    li.textContent = label
    li.tabIndex = 0
    legend.append(li)
}

function highlight(family) {
    table.classList.toggle('highlighting', !!family)
    for (const cell of table.querySelectorAll('.element')) cell.classList.toggle('match', !!family && cell.classList.contains(family))
    for (const li of legend.children) li.classList.toggle('active', li.dataset.family === family)
}
legend.addEventListener('mouseover', (e) => highlight(e.target.closest('li')?.dataset.family))
legend.addEventListener('focusin', (e) => highlight(e.target.dataset.family))
legend.addEventListener('mouseleave', () => highlight(''))
legend.addEventListener('focusout', () => highlight(''))
