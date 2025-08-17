// STATUS: Uncompleted

// Write a function that takes in a string of one or more words, and returns the same string,
// but with all words that have five or more letters reversed (Just like the name of this Kata).
// Strings passed in will consist of only letters and spaces.
// Spaces will be included only when more than one word is present.

// Examples:
// "Hey fellow warriors"  -- > "Hey wollef sroirraw"
// "This is a test        --> "This is a test" 
// "This is another test" -- > "This is rehtona test"

// PSEUDOCODE
// 1. Create a function that takes in a string that has one or more words
// 2. Loop through the string
// 3. Find all the words that have five or more letters
// 4. Reverse those words
// 5. Return the string

function spinWords(string) {
    const words = string.split(' '); // make an array of words in the string
    console.log(words);
    const longWords = []; // initiate an array which will house the words that are 5 letters or longer
    for (let i = 0; i < words.length; i++) { // parse through the array of words
        // console.log(words[i]);
        if (words[i].length >= 5) {
            longWords.push(words[i]); // if the word is 5 letters or longer add it to the corresponding empty array
        }
    }
    console.log(longWords);
    for (let j = 0; j < longWords.length; j++) { // parse through the array housing the >= 5 letters words
        console.log(longWords[j].length);
        let currentWord = longWords[j];
        let reversedWord = ''; // initiate a string that will house the reversed long word
        for (let k = currentWord.length - 1; currentWord.length - 1 > 0; k--) { // parse through a >= 5 letters word starting from it's last letter
            // console.log(currentWord[k]);
            reversedWord += currentWord[k]; // add the letter into the reverse word variable
        }
        // console.log(reversedWord);
    }
    // // console.log(longWords);
    // // put back reversed words into array in their prospective position --> how to do?
    // return words.join(' '); // join array
}

// console.log(spinWords("Welcome")); // Welcome
console.log(spinWords("Hey fellow warriors")); // "Hey wollef sroirraw"
// spinWords("This is a test"); // "This is a test")
// spinWords("This is another test"); // "This is rehtona test"
// spinWords("You are almost to the last test"); // "You are tsomla to the last test"
// spinWords("Just kidding there is still one more"); // "Just gniddik ereht is llits one more"
// spinWords("Seriously this is the last one"); // "ylsuoireS this is the last one"