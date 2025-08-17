// STATUS: Completed
/* COMMENT: I'm faily confident with this problem. I was only one step wrong, 
which was in the case of initializing the variables to 0, there would be cases 
where the if statement won't run (e.x. if num = 1 > highestNum = 0). I didn't 
think about that gap in logic in my initial solution. */

// In this little assignment you are given a string of space separated numbers, 
// and have to return the highest and lowest number.

// Examples:
// highAndLow("1 2 3 4 5"); // return "5 1"
// highAndLow("1 2 -3 4 5"); // return "5 -3"
// highAndLow("1 9 3 4 -5"); // return "9 -5"

// Notes:
// All numbers are valid Int32, no need to validate them.
// There will always be at least one number in the input string.
// Output string must be two numbers separated by a single space, and highest number is first.

// PSEUDOCODE:
// 1. Make a function that takes in a string of numbers
// 2. Initiate two variables: highest num and lowest num
// 3. Turn the string into an aray
// 4. Loop through the array
// 5. Find the highest num and lowest num
// 6. Combine the variables
// 7. Return it

function highAndLow(numbers) {
    let highestNum = 0;
    let lowestNum = 0;
    const numArr = numbers.split(' ');
    for (let i = 0; i < numArr.length; i++) {
        // console.log(`${numArr[i]}; Highest Num: ${highestNum}; Lowest Num: ${lowestNum}`)
        const num = Number.parseInt(numArr[i]);
        if (num > highestNum || highestNum === 0) {
            // console.log(`${numArr[i]} > ${highestNum}`)
            highestNum = num;
        }
        if (num < lowestNum || lowestNum === 0) {
            // console.log(`${numArr[i]} < ${lowestNum}`)
            lowestNum = num;
        }
    }
    const output = `${highestNum} ${lowestNum}`;
    return output;
}

console.log(highAndLow("8 3 -5 42 -1 0 0 -9 4 7 4 -4")); // "42 -9"
console.log(highAndLow("1 2 3")); // "3 1"
console.log(highAndLow("1 2 3 4 5")); // return "5 1"
console.log(highAndLow("1 2 -3 4 5")); // return "5 -3"
console.log(highAndLow("1 9 3 4 -5")); // return "9 -5"