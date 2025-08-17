// STATUS: Uncompleted

// There is an array with some numbers. All numbers are equal except for one. Try to find it!
// findUniq([1, 1, 1, 2, 1, 1]) === 2
// findUniq([0, 0, 0.55, 0, 0]) === 0.55
// It’s guaranteed that array contains at least 3 numbers.
// The tests contain some very huge arrays, so think about performance.

// PSEUDOCODE:
// 1. Make a function that takes in an array of numbers
// 2. Initialize an object that tract elements and their number of appearance
// 3. Loop through the array
// 4. Increase an element's count everytime they appear
// 5. If element's count = 1 (unique), return it

function findUniq(arr) {
    let uniqueNum = 0;
    const counter = {};
    arr.forEach((count) => {
        counter[count] = (counter[count] || 0) + 1;
    });
    // console.log(counter);
    Object.entries(counter).forEach(([element, count]) => {
        if (count === 1) {
            uniqueNum = element;
        }
    })
    return Number.parseInt(uniqueNum);
}


console.log(findUniq([1, 0, 0])); // 1
console.log(findUniq([0, 1, 0])); // 1
console.log(findUniq([0, 0, 1])); // 1
console.log(findUniq([1, 1, 1, 2, 1, 1])); // 2
console.log(findUniq([1, 1, 2, 1, 1])); // 2
console.log(findUniq([3, 10, 3, 3, 3])); // 10