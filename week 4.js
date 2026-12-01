// Loops

// A loop is a way to repeat code without writing it multiple times.

// Section 1: Why we use loops.

const names = ["Tom", "Eric", "Jessica"];

// D.R.Y - Don't Repeat Yourself!

console.log(`Hei ${names[0]}`);
console.log(`Hei ${names[1]}`);
console.log(`Hei ${names[2]}`);

// Section 2: "For loop"

// Where does the loop start? / When does the loop end? / What changes between each loop?
for (let i = 0; i < 3; i++) {
  console.log(i);
}

// Dynamic, loops however many times equal to the length of the name array. Fixes issues with undefined if we had too few names in the array and issues with never hitting names if we had too many in the array.

for (let i = 0; i < names.length; i++) {
  console.log(`Hei ${names[i]}`);
}

for (let i = 10; i > 0; i -= 2) {
  console.log(i);
}

// Combining loops with function and methods

function greetEveryone(nameArray) {
  for (let i = 0; i < nameArray.length; i) {
    const cleanedName = nameArray[i].trim().charAt(0).toUppercase();
    +nameArray[i].trim().slice(1).toLowerCase();
    console.log(cleanedName);
  }
}

const people = ["aLICe", " BOB ", " ChaRLIe ", "DeBBY"];

greetEveryone(people);

// Section 3: The "For of" loops over an array from start to finish.

const colors = ["Red", "Green", "Blue"];

for (let color of colors) {
  console.log(color);
}

const artists = ["Queen", "The beatles", "Tool", "Beastie Boys", "Tool"];

const uniqueArtist = [];
for (let artist of artists) {
  if (!uniqueArtist.includes(artist)) {
    uniqueArtist.push(artist);
  }

  console.log(uniqueArtist);
}

//The "While" loop

// useful when we don't know how many loops are needed

let count = 1;
$;

while (count >= 0) {
  console.log(count);
  count++;
}

const secretNum = Math.floor(Math.random() * 10) + 1;
let guess = 0;

while (guess !== secretNum) {
  guess++;
  console.log(`Guessing: ${guess}`);

  if (guess === secretNum) {
    console.log(`You win! The number was: ${secretNum}`);
  }
}

// Section 5: Filling an empty array using a loop

// Goal: Generate 10 random numbers between 1-20

function makeRandomArray(arreyLength) {
  const results = [];

  // a loop that runs 10 times and generates a ranNUm between 1-20 then pushes that number to the results

  for (let i = 0; i < arreyLength; i++) {
    const ranNUm = Math.floor(Math.random() * 20) + 1;
    results.push(ranNUm);
  }

  return results;
}

console.log(makeRandomArray(50, 10));
console.log(makeRandomArray(5, 2000));

// 1. We decide how many numbers in the array- 10, 20, 50, 100
// 2. We decide what the numbers are between 1-100, 1-10, 1-6 etc

//Section 6: Finding the biggest number in an array

function findBiggest(numbers) {
  let biggestNum = 0;

  // Loop over an array of numbers

  for (let number of numbers) {
    console.log(number);
    if (number > biggestNum) {
      biggestNum = number;
    }
    console.log(biggestNum);
  }

  return biggestNum;
}

console.log(findBiggest([1, 4, 5, 6, 7, 10, 100]));
