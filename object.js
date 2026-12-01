// Objects

// Section 1: What is an Object

// An object stores related data in key-value pairs

const person = {
  name: "Alice",
  age: 28,
  isPremium: true,
};

console.log(person); // log the entire object
console.log(person.age); // dot notation
console.log(person["name"]); // bracklet notation

// Dot vs bracket:
// - Use dot when you know the key name at the code time: person.name
// - Use brackets when the key is dynamic or not valid a identifier: person[key]

// Section 2: Creating, Modifying and Deleting in an Object

person.country = "Norway"; // Create a new key-value pair
person.isPremium = false; // Modifiying an existing key's value
delete person.age; // deletes a key-value pair from the object

console.log(person);

// Section 3: Looping trough an object using `for in` loop

const user = {
  name: "Monkey-D-Luffy",
  age: 67,
  location: "Stavanger",
  hoobies: "gaming",
};

for (let key in user) {
  console.log(key); // key
  console.log(user[key]); // Value
}

// Section 4: Nested Objects and Arrays

const userData = {
  firstName: "Monkey",
  lastName: "Luffy",
  age: 33,
  isPremium: true,
  hobbies: ["Golf", "Hiking", "Cinema"],
  address: {
    streetName: "Solskinnsgaten",
    streetNumber: 38,
    postCode: 4050,
  },
  fullName: function () {
    return `${this.firstName} ${this.lastName}`;
  },
};

console.log(userData);
console.log(userData.isPremium);
console.log(userData.hobbies[2]);
console.log(userData.address.postCode);
console.log(userData.fullName());

// Section 5: Array of Objects

const products = [
  {
    productName: "Shirt",
    productId: 5,
    stock: 32,
  },
  {
    productName: "Pants",
    productId: 6,
    stock: 5,
  },
  {
    productName: "Socks",
    productId: 10,
    stock: 22,
  },
];

console.log(products[1].productName);
console.log(products[2].productId);


for (let product of products) {
console.log(product.productName);
}