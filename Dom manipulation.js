//  Dom Manipulation

//  Section 1 - What is DOM?

// The DOM (Document Object Model) is how JavaScript interface with HTML on a webpage
// it turns you're HTML into a structure of objects you can access and change using JS

//  Section 2 - Targeting existing HTML elments in in javascripts

const button = document.getElementById("my-button"); //target element with id "my-button"
const heading = document.querySelector("hi"); // target all elements
const items = document.querySelectorAll(".list-items"); // target all elements "list-item" class
console.log(button);
console.log(heading);
console.log(items);

// Section 3 - Changing text ir HTML content using Javascript

// textContent sets or gets the plain text inside an element (can't include HTML tags)
heading.textContent = "Welcome to the DOM lessons";

// innerHTML sets or gets the HTML inside an element (can include HTML tags)

// ⚠️ Security Warning:
// Be careful when using innerHTML with content that comes from the user or an external source.
// As a general rule, always use textContent where possible.
// It can create a security risk called XSS (Cross-Site Scripting).
// Always use textContent if you're not intentionally adding HTML tags.

// Section 4 - Changing styles using JS

heading.style.fontSize = "36px";
heading.style.textTransform = "uppercase";
heading.style.color = "blue";

// Section 5 - Creating and add Elements to JS

// 3 step process
// 1. create the elements bake the cake
// 2. give it some flavor icing on top
// 3. place it on the page take it out of the kitchen

// 1. create a new p element
const newParagraph = document.createElement("p");

//  2. Give it some flavor (textContent, class)
newParagraph.textContent = "I'm a brand new paragraph made using JS";
newParagraph.classList.add("blue-paragraph");

// 3. Place it on the page
document.body.appendChild(newParagraph);

// 📌 append vs appendChild:
// - appendChild() only accepts **DOM nodes** (elements)
// - append() can accept **DOM nodes OR text**, and also multiple things at once

// 1. create the image tag
const image = document.createElement("img");

// 2. add attribute and class
image.setAttribute("src", "./image/moon.jpg");
image.alt = "The coolest moon that you've ever seen";
Image.classList.add("moon-image");

// 3. append to our document

document.body.append(image);

// Placing at the top instead of the buttom
const firstParagraph = document.createElement("p");
firstParagraph.textContent = "I was added to the top!";
document.body.prepend(firstParagraph);

// Insert an element in the middle using insertBefore
const midParagraph = document.createElement("p");
midParagraph.textContent = "I'm in the middle";
document.body.insertBefore(midParagraph, button);


// 📌 Summary of placement methods:
// append() → adds to the end
// prepend() → adds to the beginning
// insertBefore(newNode, referenceNode) → inserts before a specific node

// 🧠 What is a DOM node?
// A DOM node is any single part of the document tree:
// - An element (like <p> or <div>)
// - A text node (plain text)
// - A comment node (<!-- like this -->)
// Most of the time, when you're working with elements, you're using element nodes.

// Add a new lis