// STATUS: Completed
/* COMMENT: My initial logic appoaching the problem was one-step wrong. 
My initial solution only worked if the array started with 'a,' 
the begininng of the alphabet array. I need to review and practice understanding
what the loop is doing when iterating through different arrays. On the other hand, 
my approach was pretty much correct and I didn't struggle much. */

// Write a method that takes an array of consecutive (increasing) letters as 
// input and that returns the missing letter in the array.
// You will always get an valid array, and it will always be exactly one letter 
// missing. The length of the array will always be at least 2.
// The array will always contain letters in only one case.

// Examples:
// ['a', 'b', 'c', 'd', 'f'] -> 'e'
// ['O', 'Q', 'R', 'S'] -> 'P'

// PSEUDOCODE
// 1. Create a function that takes in an array of strings
// 2. Inialize an array containing the alphabet
// 3. Loop through 

function findMissingLetter(array) {
    const alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
    if (array[0] === array[0].toUpperCase()) {
        alphabet.forEach((element, index) => {
            // NOTE: reassigning element inside a forEach loop doesn't modify the array
            // element is a local variable so doing element = element.toUpperCase() would only 
            // reassign the local variable and not actually update the array
            alphabet[index] = element.toUpperCase();
        })
        console.log(alphabet);
    }

    const startIdx = alphabet.indexOf(array[0]);
    console.log(startIdx)
    let missingLetter = '';
    for (let i = 0; i < array.length; i++) {
        if (alphabet[startIdx + i] !== array[i]) {
            missingLetter = alphabet[startIdx + i];
            break;
        }
    }
    return missingLetter;
}

console.log(findMissingLetter(['a', 'b', 'c', 'd', 'f'])); // 'e'
console.log(findMissingLetter(['O', 'Q', 'R', 'S'])); // 'P'

///////////// Scratchpad /////////////
// for (let i = startIdx; i < alphabet.length; i++) {
//     for (let j = startIdx; j < array.length - i; j++) {
//          // WRONG LOGIC: array.length - i becomes negative or too small as i increases, so the loop often never runs
//         console.log('parsing through array')
//         console.log(`Alphabet: ${alphabet[i]}; Array: ${array[j]}`)
//         if (alphabet[i] !== array[j]) {
//             missingLetter = alphabet[i];
//         }
//     }
// }