/**
 * Array mein 2nd largest (dusra sabse bada) number dhoondhna.
 *
 * IDEA (soch):
 *  - Do variables rakhenge: largest (sabse bada) aur secondLargest (dusra sabse bada).
 *  - Array ke har number ko ek-ek karke check karenge:
 *      1. Agar number largest se BADA hai:
 *         -> purana largest ab secondLargest ban jaayega
 *         -> naya number largest ban jaayega
 *      2. Warna agar number secondLargest se bada hai AUR largest ke barabar NAHI hai:
 *         -> yeh number naya secondLargest ban jaayega
 *
 * Time : O(n)  -> array mein sirf ek baar ghoomte hain
 * Space: O(1)  -> sirf 2-3 variables, koi naya array nahi
 */
function findSecondLargest(arr) {
  // 2nd largest ke liye kam se kam 2 elements chahiye.
  // [] ya [7] jaise array mein 2nd largest ho hi nahi sakta, isliye null.
  if (arr.length < 2) return null;

  // Dono variables -Infinity se shuru karte hain.
  // -Infinity har number se chhota hota hai (negative numbers se bhi).
  // Agar 0 se shuru karte, to [-5, -2, -9] mein galat answer aata.
  let largest = -Infinity;
  let secondLargest = -Infinity;

  // Array ke har element par loop chalao
  for (let i = 0; i < arr.length; i++) {
    const num = arr[i]; // current number

    // CONDITION 1: kya current number abhi tak ke largest se bada hai?
    if (num > largest) {
      // Haan, naya sabse bada number mila.
      // Purana largest ab dusre number par aa jaayega.
      // DHYAAN DO: pehle secondLargest update karna hai, phir largest.
      // Agar ulta kiya to purana largest ki value kho jaayegi.
      secondLargest = largest;
      largest = num;
    }
    // CONDITION 2: yeh sirf tab check hoti hai jab CONDITION 1 false ho.
    // Do cheezein DONO sach honi chahiye (&& = AND):
    //   (a) num > secondLargest -> number current 2nd largest se bada hai
    //   (b) num !== largest     -> number largest ke barabar nahi hai (duplicate nahi hai)
    else if (num > secondLargest && num !== largest) {
      // Number largest se chhota hai par secondLargest se bada,
      // to yeh naya secondLargest hai.
      secondLargest = num;
    }
    // Agar dono conditions false hain -> number kisi kaam ka nahi, kuch mat karo.
  }

  // Agar secondLargest abhi bhi -Infinity hai,
  // matlab saare elements same the (jaise [4, 4, 4]), to 2nd largest nahi hai.
  // Warna secondLargest return karo.
  return secondLargest === -Infinity ? null : secondLargest;
}

console.log(findSecondLargest([5, 2, 9, 1, 7, 3])); // 7
console.log(findSecondLargest([10, 10, 9])); // 9    (duplicate handle hua)
console.log(findSecondLargest([-5, -2, -9])); // -5   (negative numbers bhi chalte hain)
console.log(findSecondLargest([4, 4, 4])); // null (sab same, 2nd largest nahi)
console.log(findSecondLargest([7])); // null (sirf ek element)

// 2nd approach

let arr = [5, 2, 9, 1, 7, 3];
function findSecondLargestValue(arr) {
  // 2 se kam elements -> 2nd largest nahi ho sakta
  if (arr.length < 2) return null;
  // Step 1: sabse bada number nikalo
  const firstLargestValue = Math.max(...arr);
  // Step 2: largest ki SAARI copies hatao (duplicates bhi)
  // filter naya array deta hai, original arr nahi badalta ✅
  const rest = arr.filter((num) => num !== firstLargestValue);
  // Step 3: agar kuch nahi bacha (jaise [4, 4, 4]) -> null
  if (rest.length === 0) return null;
  // Step 4: bache hue mein sabse bada = 2nd largest
  return Math.max(...rest);
}

console.log(findSecondLargestValue(arr)); // 7
console.log(findSecondLargestValue([10, 10, 9])); // 9
console.log(findSecondLargestValue([4, 4, 4])); // null
console.log(arr); // [5, 2, 9, 1, 7, 3] ✅ original same

// # using 2 pointer
function findSecondLargest(arr) {
  // Agar array me 2 se kam elements hain, toh second largest nahi ho sakta
  if (arr.length < 2) {
    return null;
  }
  // We use -Infinity (minus infinity) so that any number in your array—even negative numbers or 0—is guaranteed to be larger than the initial starting value.
  let largest = -Infinity;
  let secondLargest = -Infinity;
  // Two pointers: ek start (0) se, ek end (arr.length - 1) se
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    let candidates;
    // Proper if...else condition dono pointers ke liye
    if (left === right) {
      // Jab array ki length odd ho aur dono pointers beech me ek hi element par mil jayein
      candidates = [arr[left]];
    } else {
      // Jab left aur right alag-alag positions par hon
      candidates = [arr[left], arr[right]];
    }

    // Candidates ko check karke largest aur secondLargest update karo
    for (let num of candidates) {
      if (num > largest) {
        secondLargest = largest; // Purana largest ab secondLargest ban gaya
        largest = num;
      } else if (num > secondLargest && num < largest) {
        secondLargest = num;
      }
    }

    // Dono pointers ko andar ki taraf move karo
    left++;
    right--;
  }

  // Agar saare numbers same the (e.g. [5, 5, 5]), toh null return karo
  if (secondLargest === -Infinity) {
    return null;
  } else {
    return secondLargest;
  }
}

// Example Test Cases:
// let arr1 =;
console.log(findSecondLargest(arr1)); // Output: 34

// let arr2 = [-10, -5, -20, -2];
console.log(findSecondLargest(arr2)); // Output: -5

/*
Shuruat mein:
• largest = -Infinity, secondLargest = -Infinity
• left = 0, right = 4

Iteration 1 (left = 0, right = 4)

• Condition 0 <= 4 True hai.
• left !== right, toh cordinate = [arr[0], arr[4]] \(\rightarrow \) [10, 15]
• Inner loop (num in [10, 15]):
	• num = 10: 10 > -Infinity (True) \(\rightarrow \) secondLargest = -Infinity, largest = 10
	• num = 15: 15 > 10 (True) \(\rightarrow \) secondLargest = 10, largest = 15
• Pointers update: left = 1, right = 3

Iteration 2 (left = 1, right = 3)

• Condition 1 <= 3 True hai.
• left !== right, toh cordinate = [arr[1], arr[3]] \(\rightarrow \) [5, 8]
• Inner loop (num in [5, 8]):
	• num = 5: 5 > 15 (False), 5 > 10 (False) \(\rightarrow \) Koi change nahi.
	• num = 8: 8 > 15 (False), 8 > 10 (False) \(\rightarrow \) Koi change nahi.
• Pointers update: left = 2, right = 2

Iteration 3 (left = 2, right = 2)

• Condition 2 <= 2 True hai.
• left === right (Odd length array ka middle element), toh cordinate = [arr[2]] \(\rightarrow \) [20]
• Inner loop (num in [20]):
	• num = 20: 20 > 15 (True) \(\rightarrow \) secondLargest = 15, largest = 20
• Pointers update: left = 3, right = 1

Iteration 4 (left = 3, right = 1)

• Condition 3 <= 1 False \(\rightarrow \) Loop ruk jayega.

Final Return

• secondLargest ki value 15 hai (jo -Infinity nahi hai), isliye function 15 return karega.

*/
