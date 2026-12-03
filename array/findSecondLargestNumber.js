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
