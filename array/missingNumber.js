/*
# missing number in the given array
*/

/**
 * 1 se n tak ke array mein missing number dhoondhna (SUM FORMULA).
 *
 * Time : O(n)  -> array ka sum nikalne ke liye ek loop
 * Space: O(1)
 */
function findMissingNumber(arr) {
    // Ek number missing hai, isliye n = array length + 1
    const n = arr.length + 1;
    // 1 se n tak ka total sum (agar koi missing na hota)
    // n = 6 -> 6 * 7 / 2 = 21
    const expectedSum = (n * (n + 1)) / 2;

    // Array ke saare numbers ka actual sum
    // 1 + 2 + 4 + 5 + 6 = 18
    let actualSum = 0;

    for (let i = 0; i < arr.length; i++) {
        actualSum += arr[i];
    }

    // Farak = missing number -> 21 - 18 = 3
    return expectedSum - actualSum;
}
console.log(findMissingNumber([1, 2, 4, 5, 6])); // 3
console.log(findMissingNumber([2, 3, 4, 5])); // 1  (pehla missing)
console.log(findMissingNumber([1, 2, 3, 4])); // 5  (aakhri missing)
console.log(findMissingNumber([5, 3, 1, 2])); // 4  (unsorted bhi chalega ✅)

/**
 * XOR method se missing number.
 * Fayda: bade numbers par sum overflow ka darr nahi.
 *
 * Time : O(n)
 * Space: O(1)
 */
function findMissingNumber(arr) {
    const n = arr.length + 1;
    let xor = 0;

    // Here perform like this operation in binary format
    // Step (i)	Calculation	Binary Math	xor Result
    // 1	0 ^ 1	000 ^ 001 = 001	1
    // 2	1 ^ 2	001 ^ 010 = 011	3
    // 3	3 ^ 3	011 ^ 011 = 000	0
    // 4	0 ^ 4	000 ^ 100 = 100	4
    // 5	4 ^ 5	100 ^ 101 = 001	1
    // 6	1 ^ 6	001 ^ 110 = 111	7
    // 7	7 ^ 7	111 ^ 111 = 000	0

    // 1 se n tak saare numbers XOR karo
    for (let i = 1; i <= n; i++) {
        xor ^= i;
    }

    // Array ke saare numbers XOR karo
    // Jo dono jagah hain woh cancel ho jaayenge (a ^ a = 0)
    for (let i = 0; i < arr.length; i++) {
        xor ^= arr[i];

        // Index (i) | arr[i] | Calculation | Binary Math     | xor Result
        // 0         | 1      | 0 ^ 1       | 000 ^ 001 = 001 | 1
        // 1         | 2      | 1 ^ 2       | 001 ^ 010 = 011 | 3
        // 2         | 4      | 3 ^ 4       | 011 ^ 100 = 111 | 7
        // 3         | 5      | 7 ^ 5       | 111 ^ 101 = 010 | 2
        // 4         | 6      | 2 ^ 6       | 010 ^ 110 = 100 | 4
        // 5         | 7      | 4 ^ 7       | 100 ^ 111 = 011 | 3  <-- Final Answer
    }

    // Sirf missing number bacha
    return xor;
}

console.log(findMissingNumber([1, 2, 4, 5, 6])); // 3

/**
 * Ek se zyada missing numbers dhoondhna.
 * Time : O(n), Space: O(n)
 */
function findAllMissingNumbers(arr) {
    const set = new Set(arr); // fast lookup ke liye
    const max = Math.max(...arr); // range kahan tak hai
    const missing = [];

    for (let i = 1; i <= max; i++) {
        if (!set.has(i)) {
            // i array mein nahi hai
            missing.push(i);
        }
    }
    return missing;
}

console.log(findAllMissingNumbers([1, 2, 4, 6, 7, 9])); // [3, 5, 8]



//
function findMultipleMissing(arr) {
    let missing = [];
    
    let left = 0;
    let right = 1;

    while (right < arr.length) {
        // Check if there is a gap between adjacent numbers
        if (arr[right] - arr[left] > 1) {
            for (let num = arr[left] + 1; num < arr[right]; num++) {
                missing.push(num);
            }
        }
        left++;
        right++;
    }

    return missing;
}

// Note: Avoid putting numbers inside square brackets in text prompts if testing, here is the array:
let arr = new Array(1, 2, 4, 7, 8, 11);
console.log(findMultipleMissing(arr));
// Output: [ 3, 5, 6, 9, 10 ]
