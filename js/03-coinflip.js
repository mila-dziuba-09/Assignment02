let coinFlip = Math.round(Math.random())   // 0 = heads, 1 = tails
let choice = prompt(`Make your choice. Heads or Tails?`).toLowerCase()

// console.log(coinFlip)

if (choice === 'heads') {
    if (coinFlip === 0) {
        alert(`The flip was heads and you chose heads...you win!`) // 4. Выпал орел, и вы выбрали орел... Вы выиграли!
    } else {
        alert(`The flip was tails but you chose heads...you lose!`)  // 6. При подбрасывании выпала решка, но вы выбрали орел... вы проиграли!
    }
} else if (choice === 'tails') {
    if (coinFlip === 1) {
        alert(`The flip was tails and you chose tails...you win!`)  // 7. При подбрасывании монеты выпала решка, и вы выбрали решку... вы выиграли!
    } else {
        alert(`The flip was heads but you chose tails...you lose!`)  // 5. Выпал орел, но вы выбрали решку... вы проиграли!
    }
} else {
    alert(`Error. You haven't made your choice.`)
}

