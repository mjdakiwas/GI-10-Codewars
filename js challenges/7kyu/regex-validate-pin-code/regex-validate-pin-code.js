// STATUS: Completed
/* COMMENT: This problem was fairly easy. The only issue I had was to search 
up the regex for digits. */

// ATM machines allow 4 or 6 digit PIN codes and PIN codes cannot 
// contain anything but exactly 4 digits or exactly 6 digits.
// If the function is passed a valid PIN string, return true, else return false.

// Examples:
// "1234" --> true
// "12345" --> false
// "a234" --> false

// PSEUDOCODE:
// 1. Make a function that takes in a string
// 2. Turn the string into an array
// 3. Loop through the array
// 4. Check if its length is 4 or 6
// 5. Check if it only contain numbers
// 6. If both conditions' are true, return true
// 7. Else return false

function validatePIN(pin) {
    const pinArr = pin.split('');
    const regex = /^\d+$/;
    let isOnlyDigits = true;
    pinArr.forEach(element => {
        if (regex.test(element) === false) {
            isOnlyDigits = false;
        }
    });

    if ((pin.length === 4 || pin.length === 6) && isOnlyDigits === true) {
        return true;
    }
    return false;
}


console.log(validatePIN("1")); // false
console.log(validatePIN("12")); // false
console.log(validatePIN("123")); // false
console.log(validatePIN("12345")); // false,
console.log(validatePIN("1234567")); // false
console.log(validatePIN("-1234")); // false
console.log(validatePIN("1.234")); // false
validatePIN("-1.234"); // false
validatePIN("00000000"); // false
validatePIN("a234"); // false
validatePIN(".234"); // false
console.log(validatePIN("1234")); // true
console.log(validatePIN("0000")); // true
validatePIN("1111"); // true
validatePIN("123456"); // true
validatePIN("098765"); // true
validatePIN("000000"); // true
validatePIN("123456"); // true
validatePIN("090909"); // true