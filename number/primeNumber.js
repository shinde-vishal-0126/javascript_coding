/*
# How to find the give number is prime number of not in give array

def: primise number is whole number grather then 1  that has only two factors (1 & itself ) thos which are divisible by itself or one
  - 2,3,5,7,11,13,19 (thos are prime number which number are divisible by itself & 1 )
  - prime number of -ve number are not possible
  -  1 only has one factor (itself), so it counts as neither prime nor composite.
  - 2 is the only even prime: Every other even number can be divided by 2, giving it extra factors.

*/

// Check a Single Prime Number
let num = 5;
function findPrimeNumber(num) {
    if (num < 1) {
        return "less then 1 not a prime number";
    } else if (num === 1) {
        return "1 not a prime number not composite number";
    }
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}
console.log(findPrimeNumber(num));


// Time complexity =  O(n);
// Space Complexity = O(1)
