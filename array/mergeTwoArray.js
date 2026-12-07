/*
# Merge two array
*/

let arr = ['1', '2', '3', '5'];
let arr1 = ['11', '22', '33', '15'];

// concat method
let result = arr.concat(arr1);
console.log(result)
// TC : o(m+n)
// sc : o(n+m)



//spread operator
let res = [...arr, ...arr1];
console.log(res)


// using 2 pointer merge sorted array
// make sure both are are sorted


function mergeArray(arr, arr1) {

    let merged = [];

    let left = 0;
    let right = 0;

    while (left < arr.length && right < arr1.length) {

        if (arr[left] < arr1[right]) {

            merged.push(arr[left])
            left++;
        } else {
            merged.push(arr1[right])
            right++
        }
    }

    // add remaining element from the arr 1

    while (left < arr.length) {

        merged.push(arr[left])
        left++
    }

    // add remaining element form the arr 2
    while (right < arr1.length) {

        merged.push(arr1[right])
        right++
    }

    return merged
}

console.log(mergeArray(arr, arr1))
