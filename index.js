
const array = [37, 48, 52, 23, 17, 61]

const border = 150

//Keressük meg a 50-nél nagyobb első számot
const num = array.find(e => e > border)
console.log('Első előfordulás:', num)

const index = array.findIndex(e => e > border)
console.log('Első előfordulás indexe:', index)

const lastNum = array.findLast(e => e > border)
console.log('Utolsó előfordulás:', lastNum)

const lastIndex = array.findLastIndex(e => e > border)
console.log('Utolsó előfordulás indexe:', lastIndex)

const result = array.indexOf(52)
console.log(`Keresem ezt ${border}. Eredmény:`, result)