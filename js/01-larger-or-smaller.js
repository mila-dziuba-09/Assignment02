let num1 = Number(prompt(`Enter first number`))
let num2 = Number(prompt(`Enter second number`))

if (num1 > num2) {
    document.write(`The first number is greater than the second.`)
} else if (num1 < num2) {
    document.write(`The second number is greater than the first.`)
} else {
    document.write(`You entered the same numbers.`)
}