// ```js
// // A method in JavaScript is a built-in function that you use with a specific type of data, like strings, numbers or arrays. It lets you do something with that data—like change it, check it, copy or access part of it. Some methods alter the original piece of data, others don't alter the original!```

// Section 1: String Methodes

const text = "         Hello, Javascript World!           ";
console.log(text);
console.log(text.trim()); // remove whitespace from both ends of the string. Does not alter the original string.
console.log(text.toUpperCase()); // converts the string to all uppercase
console.log(text.toLowerCase()); // converts the string to all lowercase
console.log(text.indexOf("World")); // returns the index of the first instance of the start of the passed in string
console.log(text.slice(5, 10)); // slices out a pice of the string between the given indexes (start included, and excluded),
console.log(text.replace("World", "Universe")); // replaces the first instance of the string with this now string
console.log(text.replaceAll("World", "Galaxy")); // replaces all instance of the with the new string
console.log(text.charCodeAt(5)); // returns the unicode number for the character at the given index
console.log(text.repeat(3)); // reapets the string

console.log(text.length); // returns the lenght of the string (how many characters int total in the string)

// Section 1.1: Converting a string into Array
console.log(text.trim().split(" "));

// Section 1.2: Converting a String into a Number

let numberString = "123.45days";

console.log(Number(numberString)); // returns tyhe string as a number. If any part of the string is invalid, returns NaN (Not a Number)
console.log(parseInt(numberString)); // returns only the whole number ingore the invalid and decimals.
console.log(parseFloat(numberString)); // returns the number, including the decimal but stops when it gets to invalid characters

// Section 2: Array Methodes
const colors = ["Red", "Green", "Blue"];

console.log(colors.length); // returns the number of elements in the array. Starts at 1, not 0! we're  not checking the index! !

colors.push("Yellow"); // adds the passed in element to the end of the array
console.log(colors);
const poppedColor = colors.pop(); // removes the last element from the array, can be stored in a new variable if you want
console.log(poppedColor);
console.log(colors);
colors.unshift("Purple"); // adds the passed in element to the start of the array
console.log(colors);
colors.shift(); // removes the first element from the array, can be stored in a new veriable if you want
console.log(colors);
console.includes("Green"); // checks for element in the array, return true or false
const newColors = colors.toSpliced(1, 2, "Brown"); // replaces element(s). Does not alter the original array. Syntax: toSpliced(startIndex, amount, replacedWith)
console.log(newColors);
console.log(colors);
colors.splice(0, 1, "Orange", "Pink"); // Same as toSpliced, but alters orignal array
console.log(colors);

const unsortedNumbers = [4, 7, 3, 4, 3, 7, 5, 4, 8, 1];
const sortedNumbers = unsortedNumbers.toSorted(); // Sorts the array, does not alter original array
console.log(sortedNumbers);
unsortedNumbers.sort(); // Same as toSorted but alters the orginial array
console.log(unsortedNumbers);
console.log(colors.sort());
console.log(sortedNumbers[0]);
console.log(sortedNumbers.at(0)); // returns the element at the given index
console.log(sortedNumbers.at(-1)); // returns the last element in the array (increase number to go further)
const reversedNumbers = sortedNumbers.toReversed(); // reverse the array. does not alter the original
console.log(reversedNumbers);
sortedNumbers.reverse(); // same as .toReversed() but alters the original array

//Section 2.1 Converting an Array into a String
console.log(colors);
console.log(colors.join(" "));

// Section 3: Number Methods

const myNum = 3.837549;

console.log(myNum.toExponential()); // converts our number into exponential notation
console.log(myNum.toFixed(2)); // rounds our number to the nearest 2 decimal places AND conver
console.log(myNum.toString()); // converts the number into a string
