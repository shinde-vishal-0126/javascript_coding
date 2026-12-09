/*
# missing number in the given array
*/


// Method 1 : Sum formula
// TC : O(n)
// SC : O(1)
function findMissingNumber(arr) {
    const n = arr.length + 1;
    const expectedSum = (n * (n + 1)) / 2;

    let actualSum = 0;
    for (let i = 0; i < arr.length; i++) {
        actualSum += arr[i];
    }

    return expectedSum - actualSum;
}

console.log(findMissingNumber([1, 2, 4, 5, 6])); // 3



// Method 2 : XOR (a ^ a = 0)
// TC : O(n)
// SC : O(1)
function findMissingNumberXor(arr) {
    const n = arr.length + 1;
    let xor = 0;

    for (let i = 1; i <= n; i++) {
        xor ^= i;
    }

    for (let i = 0; i < arr.length; i++) {
        xor ^= arr[i];
    }

    return xor;
}

console.log(findMissingNumberXor([1, 2, 4, 5, 6])); // 3



// Method 3 : Two pointer (sorted array only)
// TC : O(n)
// SC : O(1)
function findMissingTwoPointer(arr) {
    if (arr[0] !== 1) return 1;

    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        if (arr[left + 1] - arr[left] > 1) return arr[left] + 1;
        if (arr[right] - arr[right - 1] > 1) return arr[right] - 1;
        left++;
        right--;
    }

    return arr.length + 1;
}

console.log(findMissingTwoPointer([1, 2, 4, 5, 6])); // 3



// Multiple missing numbers : using Set
// TC : O(n)
// SC : O(n)
function findAllMissingNumbers(arr) {
    const set = new Set(arr);
    const max = Math.max(...arr);
    const missing = [];

    for (let i = 1; i <= max; i++) {
        if (!set.has(i)) {
            missing.push(i);
        }
    }

    return missing;
}

console.log(findAllMissingNumbers([1, 2, 4, 6, 7, 9])); // [3, 5, 8]



// Multiple missing numbers : sorted array, check gap between neighbours
// TC : O(n)
// SC : O(1)
function findMultipleMissing(arr) {
    const missing = [];

    for (let i = 1; i < arr.length; i++) {
        for (let num = arr[i - 1] + 1; num < arr[i]; num++) {
            missing.push(num);
        }
    }

    return missing;
}

console.log(findMultipleMissing([1, 2, 4, 7, 8, 11])); // [3, 5, 6, 9, 10]
