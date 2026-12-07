/*
# Find min & max value form the given array.
  1. using single for loop  (0(n))
*/

let arr = [1, 9, 87, 65, 655];

function findMinMax(arr) {
    let min = arr[0];
    let max = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return {
        min,
        max,
    };
}
console.log(findMinMax(arr));

// 2 pointer

/**
 * Find the minimum and maximum value in an array
 * using the TWO POINTER technique.
 *
 * IDEA:
 *  - One pointer (left) starts at the beginning of the array.
 *  - One pointer (right) starts at the end of the array.
 *  - In each step we check BOTH elements (arr[left] and arr[right]),
 *    update min and max, then move the pointers toward the middle.
 *  - When the pointers cross (left > right), every element has been checked.
 *
 * Time Complexity : O(n)  -> loop runs ~n/2 times, but checks 2 elements per step
 * Space Complexity: O(1)  -> only 4 variables, no extra array
 */
function findMinMax(arr) {
    // STEP 1: Edge case - empty array
    // An empty array has no min or max.
    // Also arr[0] would be undefined, so we return null early.
    if (arr.length === 0) return null;

    // STEP 2: Initialise min and max with the FIRST element
    // Why arr[0] and not 0?
    // If the array is [-5, -2, -9], starting max at 0 would give max = 0,
    // which is wrong because 0 is not in the array.
    // Starting with a real value from the array is always safe.
    let min = arr[0];
    let max = arr[0];

    // STEP 3: Set up the two pointers
    // left  -> first index (0)
    // right -> last index (length - 1)
    // Example: [5, 2, 9, 1, 7, 3]
    //           L              R
    let left = 0;
    let right = arr.length - 1;

    // STEP 4: Loop until the pointers cross each other
    // We use <= (not <) so that for ODD length arrays,
    // the MIDDLE element is also checked (when left === right).
    // Example: [4, 8, 1, 6, 3] -> middle element 1 is the min.
    // With "<" the loop would skip it and give the wrong answer (min = 3).
    while (left <= right) {
        // Compare 3 values: current min, left element, right element.
        // Math.min returns the smallest of them -> new min.
        min = Math.min(min, arr[left], arr[right]);

        // Same for max: Math.max returns the largest -> new max.
        max = Math.max(max, arr[left], arr[right]);

        // Move both pointers one step toward the middle.
        left++; // left moves forward  ->
        right--; // right moves backward <-
    }

    // STEP 5: Return both values as an object
    // { min, max } is shorthand for { min: min, max: max }
    return { min, max };
}

/*
 * DRY RUN: findMinMax([5, 2, 9, 1, 7, 3])
 *
 * index:  0  1  2  3  4  5
 * value:  5  2  9  1  7  3
 *
 * Start : min = 5, max = 5
 *
 * Step 1: left = 0, right = 5 -> check 5 and 3
 *         min = Math.min(5, 5, 3) = 3
 *         max = Math.max(5, 5, 3) = 5
 *
 * Step 2: left = 1, right = 4 -> check 2 and 7
 *         min = Math.min(3, 2, 7) = 2
 *         max = Math.max(5, 2, 7) = 7
 *
 * Step 3: left = 2, right = 3 -> check 9 and 1
 *         min = Math.min(2, 9, 1) = 1
 *         max = Math.max(7, 9, 1) = 9
 *
 * Now left = 3, right = 2 -> 3 <= 2 is false -> loop stops
 *
 * Result: { min: 1, max: 9 }   (6 elements checked in only 3 steps)
 *
 * Visual:
 *   [5, 2, 9, 1, 7, 3]
 *    L              R     step 1
 *       L        R        step 2
 *          L  R           step 3
 *          R  L           crossed -> stop
 */

/*
 * EDGE CASES:
 *   findMinMax([])            -> null
 *   findMinMax([7])           -> { min: 7, max: 7 }   (left = right = 0, one step)
 *   findMinMax([-5, -2, -9])  -> { min: -9, max: -2 } (works because we start from arr[0])
 *   findMinMax([4, 8, 1, 6, 3]) -> { min: 1, max: 8 } (middle element checked because of <=)
 */

console.log(findMinMax([5, 2, 9, 1, 7, 3])); // { min: 1, max: 9 }
console.log(findMinMax([4, 8, 1, 6, 3])); // { min: 1, max: 8 }
console.log(findMinMax([-5, -2, -9])); // { min: -9, max: -2 }
console.log(findMinMax([7])); // { min: 7, max: 7 }
console.log(findMinMax([])); // null
