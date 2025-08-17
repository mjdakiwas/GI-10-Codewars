// STATUS: Completed
/* COMMENT: This question was really easy and I didn't struggle at all. */

// There was a test in your class and you passed it. Congratulations!
// But you're an ambitious person. 
// You want to know if you're better than the average student in your class.
// You receive an array with your peers' test scores. 
// Now calculate the average and compare your score!
// Return true if you're better, else false!

// Note:
// Your points are not included in the array of your class's points. 
// Do not forget them when calculating the average score!

// PSEUDOCODE:
// 1. Make a function that takes in two parameters: an array of my classmates' scores and my score.
// 2. Calculate the average of my classmates' scores:
// 3. Initiate a variable that's a integer
// 4. Loop through the array
// 5. Get the sum of my classmates' scores by adding each element of the array into the variable
// 6. Loop ends
// 7. Divide the sum by the array's length
// 8. If my score is more than that divided value, return true
// 9. Else, return false


function betterThanAverage(classPoints, yourPoints) {
    let classPointsSum = 0;
    for (let i = 0; i < classPoints.length; i++) {
        classPointsSum += classPoints[i];
    }
    const classPointsAve = classPointsSum / classPoints.length;
    return yourPoints > classPointsAve;
}

console.log(betterThanAverage([2, 3], 5)) // true
console.log(betterThanAverage([100, 40, 34, 57, 29, 72, 57, 88], 75)) // true
console.log(betterThanAverage([12, 23, 34, 45, 56, 67, 78, 89, 90], 9)) // false
console.log(betterThanAverage([41, 75, 72, 56, 80, 82, 81, 33], 50)) // false
console.log(betterThanAverage([29, 55, 74, 60, 11, 90, 67, 28], 21)) // false
console.log(betterThanAverage([50, 50, 50], 50)) // false