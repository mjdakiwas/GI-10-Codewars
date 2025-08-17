// STATUS: Completed
/* COMMENT: My initial logic was to alter the original array with .pop(), 
however, that altered the array as I parse through it and messed up the logic 
behind what I was doing. However, my approach was basically correct. I need to 
remember not to alter the array in anyway as I loop through it. */

// In this kata you will create a function that takes a list of 
// non - negative integers and strings and returns a new list with the strings filtered out.

// Examples:
// filter_list([1, 2, 'a', 'b']) == [1, 2]
// filter_list([1, 'a', 'b', 0, 15]) == [1, 0, 15]
// filter_list([1, 2, 'aasf', '1', '123', 123]) == [1, 2, 123]

// PSEUDOCODE:
// 1. Make a function that takes in an array
// 2. Loop through the array
// 3. Check if the current element is a string
// 4. If it's a string, remove it from the array
// 5. Else, continue
// 6. Return the array

function filter_list(l) {
    const output = []; // initialize an array which will house the return output
    for (let i = 0; i < l.length; i++) { // parsing through the array parameter
        if (l[i] !== l[i].toString()) { // strict comparison of data type => checking if current element is not the same data type as it's string equivalent
            output.push(l[i]); // if the element is not strictly the same, i.e., it does not have the same data type as itself turned into a string, then add the element to the output array
        }
    }
    return output;
}

function filter_list(l) {
    const output = [];
    l.forEach(element => { // Mitchell suggested I start using .forEach(callback) when parsing through arrays
        if (element !== element.toString()) {
            output.push(element);
        }
    });
    return output;
}


console.log(filter_list([1, 2, 'a', 'b'])) // [1, 2]
console.log(filter_list([1, 'a', 'b', 0, 15])) // [1, 0, 15]
console.log(filter_list([1, 2, 'aasf', '1', '123', 123])) // [1, 2, 123]


///////// Scratchpad /////////
// console.log(l[i]);
// console.log(l[i].toString());
// let number1 = 1;
// let number2 = 2;
// console.log(1 === number1.toString()); // false
// console.log(2 === number2.toString()); // false
// console.log('a' === 'a'.toString()); // true
// console.log('b' === 'b'.toString()) // true
// if (l[i] === l[i].toString()) {
//     l.pop(i); // can't work since pop is altering the array as I parse, which is a big no no => REMEMBER: DO NOT alter the array as you parse through it
// }