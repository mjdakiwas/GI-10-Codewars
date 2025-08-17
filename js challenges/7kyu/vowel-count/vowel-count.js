// STATUS: Completed
/* COMMENT: This problem was really easy and I didn't struggle. */

// Return the number(count) of vowels in the given string.
// We will consider a, e, i, o, u as vowels for this Kata(but not y).
// The input string will only consist of lower case letters and / or spaces.

// PSEUDOCODE:
// 1. Make a function that takes in a string
// 2. Turn the string into an array
// 3. Create an array containing the vowels
// 4. Initiate a counter variable that hold the number of vowels in the string
// 5. Loop through the string turned array
// 6. If current element is in the vowels array, counter variable increase 1
// 7. Return counter


// function getCount(str) {
//     const vowels = ['a', 'e', 'i', 'o', 'u'];
//     const strArr = [];
//     for (let i = 0; i < str.length; i++) { // instead of loop, can use .split() to turn a string into an array
//         strArr.push(str[i]);
//     }

//     let counter = 0;
//     strArr.forEach((element) => {
//         vowels.forEach((vowel) => {
//             if (element === vowel) counter += 1;
//         })
//     })

//     return counter;
// }

function getCount(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    const strArr = str.toLowerCase().split('');

    let counter = 0;
    strArr.forEach((element) => {
        vowels.forEach((vowel) => {
            if (element === vowel) counter += 1;
        })
    })

    return counter;
}

console.log(getCount("abracadabra")); // 5
console.log(getCount("hello")); // 2
console.log(getCount("world")); // 1