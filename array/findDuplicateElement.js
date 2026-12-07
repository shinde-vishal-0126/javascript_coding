/*
# find the duplicate element in the given array ?
  1. using set() :  o(n)
  2. using : 2 pointer (forst need to sort the array )  : o(n log n)
*/

const arr = [1, 2, 3, 2, 4, 5, 3, 1];

const seen = new Set();
const duplicates = new Set();

for (const item of arr) {
    if (seen.has(item)) {
        duplicates.add(item);
    } else {
        seen.add(item);
    }
}
console.log([...duplicates]);
console.log([...duplicates]);




// using 2 pointer
function findDuplicate(arr) {
    // First sort the element
    let sorted = [...arr].sort((a, b) => {
        return a - b;
    });

    console.log("sorted", sorted);

    let duplicate = [];
    console.log(duplicate.at(-1));

    // defined 2 pointer
    let i = 0;
    let j = 1;

    while (i < sorted.length) {
        if (sorted[i] === sorted[j]) {
            // Array sorted hai, isliye jo duplicate abhi add kiya tha woh hamesha duplicate ke last mein hoga. Isliye sirf last element (at(-1)) check karna kaafi hai.
            if (duplicate.at(-1) != sorted[i]) {
                duplicate.push(sorted[i]);
            }
            j++;
        } else {
            i = j;
            j++;
        }
    }
    // console.log(duplicate.at(-1));
    return duplicate;
}

console.log(findDuplicate(arr));



// duplicate using 2 for loop


function duplicateForLoop(arr) {
    let duplicate = []
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) {
                duplicate.push(arr[i])
            }
        }
    }
    return duplicate;
}
console.log(duplicateForLoop(arr))
