// STATUS: Completed
/* COMMENT: This problem was fairly easy in my opinion. I didn't struggle to 
logically work through how to approach the problem, however I did noticed that 
I initially misunderstood it. So, my only comment is that I should have taken 
more time to understand the component of the problem. */

// Given an array(arr) as an argument complete the function countSmileys that
// should return the total number of smiling faces.
// Rules for a smiling face:
// Each smiley face must contain a valid pair of eyes. Eyes can be marked as : or ;
// A smiley face can have a nose but it does not have to. Valid characters for a nose are - or ~
// Every smiling face must have a smiling mouth that should be marked with either ) or D
// No additional characters are allowed except for those mentioned.
// Valid smiley face examples: :) : D; -D : ~)
// Invalid smiley faces: ; ( :> :} :]

// Examples:
// countSmileys([':)', ';(', ';}', ':-D']);       // should return 2;
// countSmileys([';D', ':-(', ':-)', ';~)']);     // should return 3;
// countSmileys([';]', ':[', ';*', ':$', ';-D']); // should return 1;

// Note
// In case of an empty array return 0. You will not be tested with invalid input
// (input will always be an array).Order of the face(eyes, nose, mouth) 
// elements will always be the same.

// PSEUDOCODE:
// 1. Make a function that takes in an array
// 2. Iniatiate a variable that house the count of smiley faces
// 3. If array empty, return 0
// 4. Loop through the array
// 5. If eyes, nose (if exist), and mouth are valid, count += 1
// 6. Return count

function countSmileys(arr) {
    let count = 0;
    if (arr.length === 0) return 0
    arr.forEach(element => {
        const smileyFace = element.split('');
        let isValid = false;
        if (smileyFace[0] === ':' || smileyFace[0] === ';') {
            if (smileyFace[1] === '-' || smileyFace[1] === '~') {
                if (smileyFace[2] === ')' || smileyFace[2] === 'D') {
                    isValid = true;
                }
            } else if (smileyFace[1] === ')' || smileyFace[1] === 'D') {
                isValid = true;
            }
        }
        if (isValid) count += 1;
    });
    return count;
}

console.log(countSmileys([])); // 0
console.log(countSmileys([':D', ':~)', ';~D', ':)'])); // 4
console.log(countSmileys([':)', ':(', ':D', ':O', ':;'])); // 2
console.log(countSmileys([';]', ':[', ';*', ':$', ';-D'])); // 1