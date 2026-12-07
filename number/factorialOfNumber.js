/*
# Find the factorial of the number

def : product of all number from 1 to that numbers
  - 5! = 1*2*3*4*5 = 120
  - for -ve number factorial is not possible
*/
function findFactorialOfNumber(num) {
  let fact = 1;

  if (num < 0) {
    return null;
  }

  for (let i = 1; i <= num; i++) {
    fact *= i;
  }
  return fact;
}
console.log(findFactorialOfNumber(5));
