/*
# Find even & odd number form the give array .

*/

// using single for loop
let arr = [1, 2, 4, 5, 6, 8, 9, 23, 24];
let even = [];
let odd = [];
function findEvenOddNumbers(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            even.push(arr[i]);
        } else {
            odd.push(arr[i]);
        }
    }
    return {
        even,
        odd,
    };
}

console.log(findEvenOddNumbers(arr));

// using filer method
let even1 = arr.filter((ele) => ele % 2 === 0);
let odd1 = arr.filter((ele) => ele % 2 !== 0);
console.log(even1);
console.log(odd1);





// # find the cound of even & odd numbers form the given array
function evenOddCount(arr) {
    let evenCount = 0;
    let oddCount = 0;
    for (const ele of arr) {
        if (ele % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }
    return {
        evenCount,
        oddCount,
    };
}

console.log(evenOddCount(arr));
