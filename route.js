const columns = 12
const rows = 6
const start = 24
const goal = 35
const rough = new Set([15, 16, 17, 18, 27, 28, 29, 30, 39, 40, 41, 42])
const grid = document.querySelector('#route-grid')
const result = document.querySelector('#route-result')

function distance(a, b) {
  return Math.abs(a % columns - b % columns) + Math.abs(Math.floor(a / columns) - Math.floor(b / columns))
}

function findRoute(weighted) {
  const frontier = new Set([start])
  const costs = new Map([[start, 0]])
  const previous = new Map()
  const priority = cell => costs.get(cell) + distance(cell, goal)

  while (frontier.size) {
    const current = [...frontier].reduce((best, cell) => priority(cell) < priority(best) ? cell : best)
    if (current === goal) {
      const path = new Set([goal])
      for (let cell = goal; cell !== start;) {
        cell = previous.get(cell)
        path.add(cell)
      }
      return path
    }
    frontier.delete(current)
    for (const neighbor of [current - columns, current + columns, current - 1, current + 1]) {
      if (neighbor < 0 || neighbor >= columns * rows || distance(neighbor, current) !== 1) continue
      const cost = costs.get(current) + (weighted && rough.has(neighbor) ? 7 : 1)
      if (cost >= (costs.get(neighbor) ?? Infinity)) continue
      frontier.add(neighbor)
      costs.set(neighbor, cost)
      previous.set(neighbor, current)
    }
  }
  return new Set()
}

function render(weighted) {
  const path = findRoute(weighted)
  const terrainSteps = [...path].filter(cell => rough.has(cell)).length
  const steps = path.size - 1
  const fragment = document.createDocumentFragment()
  for (let cell = 0; cell < columns * rows; cell++) {
    const tile = document.createElement('span')
    tile.className = 'cell'
    if (rough.has(cell)) tile.classList.add('terrain')
    if (path.has(cell)) tile.classList.add('route')
    tile.textContent = cell === start ? 'S' : cell === goal ? 'G' : ''
    fragment.append(tile)
  }
  grid.replaceChildren(fragment)
  result.textContent = `${steps} moves · ${terrainSteps} costly tiles · weighted cost ${steps + terrainSteps * 6}`
}

for (const input of document.querySelectorAll('input[name="cost"]')) {
  input.addEventListener('change', () => render(input.value === 'weighted'))
}
render(true)
