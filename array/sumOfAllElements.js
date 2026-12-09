/*
# Sum of all elements in the give array
*/
let arr = [1,3,4,5,2,3,7];

// TC : O(n)
// SC : O(1)
function findSum(){
  let sum = 0
  for(let i = 0 ; i< arr.length ; i ++){
    sum += arr[i]
  }
  return sum;
}

console.log(findSum(arr))
