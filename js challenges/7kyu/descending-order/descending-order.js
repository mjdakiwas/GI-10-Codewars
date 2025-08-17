// STATUS: Completed
/* COMMENT: I struggled a lot doing this problem. I did't understand how to 
manually sort the array---which is called bubble sort. I believe this is due 
to not fully understanding the logic behind what should be iterated over 
(ex. array length? array.length - 1? array.length - i - 1?) and how nested loops 
will impact that depending on my intentions. Other than that, I knew what I 
wanted to do, I just struggle implementing it. */

// Your task is to make a function that can take any non - negative integer as an argument 
// and return it with its digits in descending order.
// Essentially, rearrange the digits to create the highest possible number.

// Examples:
// Input: 42145 Output: 54421
// Input: 145263 Output: 654321
// Input: 123456789 Output: 987654321

// PSEUDOCODE:
// 1. Create a function that takes in a non-negative integer
// 2. Turn the integer into a string to parse
// 3. Loop though the string and turn it into an array
// 4. Organize the elements in the array in descending order
// 5. Change the array back into a number
// 6. Return the number

function descendingOrder(n) {
    const input = n.toString();
    const output = input.split('');
    console.log(output);

    // bubble sort
    for (let i = 0; i < output.length - 1; i++) {
        for (let j = 0; j < output.length - i - 1; j++) {
            if (output[j] < output[j + 1]) {
                [output[j], output[j + 1]] = [output[j + 1], output[j]];
            }
        }
    }

    const num = Number.parseInt(output.join(''));
    return num;
}

console.log(descendingOrder(0)); // 0
console.log(descendingOrder(1)); // 1
console.log(descendingOrder(111)); // 111
console.log(descendingOrder(15)); // 51
console.log(descendingOrder(1021)); // 2110
console.log(descendingOrder(123456789)); // 987654321
console.log(descendingOrder(987654321)); // 987654321



//////////////// Scratchpad ////////////////

// PSEUDOCODE:
// 1. Create a function that takes in a non-negative integer
// 2. Loop through the integer
// 3. Find the highest number
// 4. Put the highest number to the front
// 5. Repeat steps 3 and 4 for the rest of the integer until lowest number at the end
// 6. Return the integer with descending order

// Attempt 1
// function descendingOrder(n) {
//     let num = n.toString(); // can't loop through a number so turning into a string
//     let descendingNum = []; // initiating an array which will hold the numbers in order
//     for (let i = 0; i < num.length; i++) {
//         // console.log(num[i]);
//         descendingNum.push(num[i]); // separating the parameter into the array as individual numbers
//     }
//     // console.log(descendingNum);

//     let higherNumber = 0;
//     let lowerNumber = 0;
//     for (let j = 0; j < descendingNum.length; j++) { // parsing through the now separated input as an array
//         console.log(descendingNum);
//         if (descendingNum[j] >= descendingNum[j - 1]) { // check if the current number is bigger or equal to the number before it
//             // console.log(descendingNum[j]);
//             // console.log(descendingNum[j - 1]);
//             higherNumber = Number.parseInt(descendingNum[j]); // if true, save the current number as the higher number
//             lowerNumber = Number.parseInt(descendingNum[j - 1]); // if true, save the previous number as the lower number
//             console.log(`${higherNumber} >= ${lowerNumber}`);
//         }
//         descendingNum[j - 1] = higherNumber; // reassign the foremost position with the higher number
//         descendingNum[j] = lowerNumber; // reassign the latermost position with the lower number
//     }
///////////
// let higherNum = ''; // initiate variables to save element value to later switch positions
// let lowerNum = '';
// for (let j = 0; j < output.length; j++) {
//     console.log(output);
//     // console.log(output[j]);
//     // console.log(output[j - 1]);
//     // console.log(higherNum);
//     // console.log(lowerNum);
//     // ISSUE: Error in this logic is that the moving of element is only based on next to each other
//     // e.x. 1234 -> 2134 -> 2314 -> 2341 => what would be returned
//     // How to make so that once the 1 reaches the end as the lowest number, process starts again
//     if (output[j - 1] === undefined) { // edge case where the prev element doesn't exist, i.e. current element is the first element of the array
//         // console.log(`${output[j - 1]} === undefined => `);
//         higherNum = output[j];
//         console.log(higherNum);
//     } else if (output[j] >= output[j - 1]) { // if the current element is larger than the previous element
//         console.log(`Current: ${output[j]}; Prev: ${output[j - 1]}`);
//         higherNum = output[j];
//         lowerNum = output[j - 1];
//         output[j - 1] = higherNum; // switch positions of higher num to be before the lower num
//         output[j] = lowerNum;
//         // console.log(`${higherNum} >= ${lowerNum}`);
//         console.log(`Current: ${output[j]}; Prev: ${output[j - 1]}`);
//     }
// }
// else if (output[j] <= output[j - 1]) {
//     higherNum = output[j - 1];
//     lowerNum = output[j];
//     output[j] = higherNum; // switch positions of higher num to be before the lower num
//     output[j - 1] = lowerNum;
// }
// console.log(`${output[j - 1]} is now ${higherNum}`);
// console.log(`${output[j]} is now ${lowerNum}`);



//     // console.log(descendingNum);
//     descendingNum.join(); // join the array together (however using this method defaultly adds , separator between the elements)
//     return Number.parseInt(descendingNum); // since there's commas, this will probably return NaN
// }