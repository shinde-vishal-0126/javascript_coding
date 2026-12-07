/*
# How to reverse a string.

*/

// using 2 pointers
let str = "vishal";
//l
// r

function reverseString(str) {
    // Split() : Convert string into array.
    let arr = str.split("");
    console.log(str);


    // defined pointer left start from the zero &
    // right start from the length - 1
    let left = 0
    let right = str.length - 1;


    // check left is less then right
    while (left < right) {
        let temp = arr[left]
        arr[left] = arr[right]
        arr[right] = temp

        left++
        right--
    }

    return arr.join("")
}
console.log(reverseString(str))

// Time complexity : O(n)
// space complexity : O(n)



// For loop (backward for loop )

function reverseString1(str) {
    let reverse = ''
    for (let i = str.length - 1; i >= 0; i--) {
        reverse = reverse + str[i]
    }
    return reverse
}
console.log(reverseString1(str))



