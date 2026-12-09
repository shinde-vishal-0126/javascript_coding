/*

# How to check two array are equal or not

*/


let arr1 = [1, 2, 3, 4];
let arr2 = [1, 2, 3, 4];


// TC : O(n)
// SC : O(1)
function checkEqualOrNot(arr1, arr2) {

    if (arr1.length !== arr2.length) {
        return false
    }

    for (let i = 0; i < arr1.length; i++) {

        if (arr1[i] !== arr2[i]) {

            return false
        }
    }

    return true
}

console.log(checkEqualOrNot(arr1, arr2))





// another method every() method
// TC : O(n)
// SC : O(1)

function compareArray(arr1, arr2) {

    return arr1.length === arr2.length && arr1.every((value, index) => {
        return value === arr2[index]
    })

}

console.log(compareArray(arr1, arr2))


// if order does not matter then first sort the elements
// TC : O(n log n)
// SC : O(n)

function compareArrayUnordered(arr1, arr2) {

    if (arr1.length !== arr2.length) {
        return false
    }


    let sort1 = [...arr1].sort((a, b) => a - b);
    let sort2 = [...arr2].sort((a, b) => a - b);


    return sort1.every((value, index) => {
        return value === sort2[index]
    })
}

console.log(compareArrayUnordered([1, 2, 3, 4], [4, 3, 2, 1]))
