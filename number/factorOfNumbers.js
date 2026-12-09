/*
# Find factor of the given numbers.

*/


let num = 12;
function findFactor(num) {

    let factor = []

    for (let i = 1; i <= num; i++) {

        if (num % i === 0) {
            factor.push(i)
        }
    }
    return factor
}

console.log(findFactor(num))



// optimized approach
// You have to check number upto the square root of the given number

function findFactorialNumber(num) {

    let factor = [];

    for (let i = 1; i * i <= num; i++) {

        if (num % i === 0) {
            factor.push(i)

            if (i !== num / i) {
                factor.push(num / i)
            }
        }
    }
    return factor.sort((a, b) => a - b);


}
console.log(findFactorialNumber(36))
