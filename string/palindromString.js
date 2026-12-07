/*
# Palindrom string OR palindrom
    - read for same backward or forward

*/


let str = 'vishal'

function palindrome(str) {
    let orgionalStr = str;
    let reverse = ''
    for (let i = str.length - 1; i >= 0; i--) {
        reverse = reverse + str[i]
    }

    if (orgionalStr === reverse) {
        return 'palindrome'
    } else {
        return 'not palindrom'
    }
}

console.log(palindrome(str))



// ! using 2 pointers


function reverseString1(str) {

    let left = 0
    let right = str.length - 1;

    while (left < right) {

        if (str[left] !== str[right]) {

            return false;
        }

        left++
        right--
    }

    return true
}

console.log(reverseString1(str))

// TC : O(n)
// SC : O(1)
