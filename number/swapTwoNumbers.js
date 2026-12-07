/*
# swap 2 numbers
*/

let a = 10;
let b = 20;


console.log(a);
console.log(b);

// let temp = a;
// a = b;
// b = temp

// console.log(a);
// console.log(b);


// without using Thired variable used array destructuring
// [a, b] = [b, a]
// console.log(a, b)


// using addition & multiplication
a = a + b   // a =  10 + 20  : 30
b = a - b   // b = 30 - 20 : 10
a = a - b   //  a = 30 - 10 : 20
console.log(a, b)

// TC : O(1);
// SC : O(n);
