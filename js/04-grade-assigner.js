let customerNumber = Number(prompt(`Enter a number between 1 and 100`)) 
console.log(customerNumber)
if (customerNumber >=1 && customerNumber <=100) {
    if (customerNumber >= 90) {
        console.log(`You received an A`)
    } else if (customerNumber >= 80) {
        console.log(`You received a B`)
    } else if (customerNumber >= 70) {
        console.log(`You received a C`)
    } else if (customerNumber >= 60) {
        console.log(`You received a D`)
    } else {
        console.log(`You received an F`)
    }
} else {
    alert(`Only numbers between 1 and 100 are accepted`)
}
