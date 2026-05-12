// ===============================
// BLOCK 1 - CONSOLE EXPLORATION
// ===============================

console.log("Hello, world!");
console.log("Berin Arifi");

// Minutes in one week
console.log("Minutes in a week:");
console.log(7 * 24 * 60);

// Remainder of 123 divided by 10
console.log("Remainder of 123 divided by 10:");
console.log(123 % 10);


// ===============================
// BLOCK 2 - VARIABLES AND DATA TYPES
// ===============================

const firstName = "Berin";
const lastName = "Arifi";
const age = 21;
const city = "Skopje";

const fullName = firstName + " " + lastName;

const sentence = `My name is ${fullName}. I am ${age} years old and I live in ${city}.`;

console.log(sentence);
console.log("Characters in full name:");
console.log(fullName.length);

console.log("Does city include letter o?");
console.log(city.includes("o"));

console.log("Full name lowercase:");
console.log(fullName.toLowerCase());


// ===============================
// BLOCK 3 - FUNCTIONS
// ===============================

function greet(name) {
  return "Hello, " + name + "!";
}

console.log(greet("Berin"));
console.log(greet("the class"));

const double = (n) => n * 2;
console.log(double(5));

const add = (a, b) => a + b;
console.log(add(3, 7));

const isEven = (n) => n % 2 === 0;

console.log(isEven(4));
console.log(isEven(7));


// Temperature Converter

const celsiusToFahrenheit = (c) => c * 9 / 5 + 32;

const fahrenheitToCelsius = (f) => (f - 32) * 5 / 9;

console.log(celsiusToFahrenheit(0));     // 32
console.log(celsiusToFahrenheit(100));   // 212
console.log(fahrenheitToCelsius(98.6));  // 37

const describeTemp = (c) => {
  const f = celsiusToFahrenheit(c);
  return `${c}°C is ${f}°F`;
};

console.log(describeTemp(37));


// ===============================
// BLOCK 4 - CONDITIONALS AND LOOPS
// ===============================

function classify(number) {
  if (number > 0) {
    return "positive";
  } else if (number < 0) {
    return "negative";
  } else {
    return "zero";
  }
}

console.log(classify(42));
console.log(classify(-7));
console.log(classify(0));

// Multiplication table

const base = 3;

for (let i = 1; i <= 10; i++) {
  console.log(`${base} × ${i} = ${base * i}`);
}

// Bonus function

function multiTable(base) {
  for (let i = 1; i <= 10; i++) {
    console.log(`${base} × ${i} = ${base * i}`);
  }
}

multiTable(3);
multiTable(7);
multiTable(12);


// ===============================
// BLOCK 5 - FIZZBUZZ
// ===============================

function fizzBuzz(n) {
  if (n % 3 === 0 && n % 5 === 0) {
    return "FizzBuzz";
  } else if (n % 3 === 0) {
    return "Fizz";
  } else if (n % 5 === 0) {
    return "Buzz";
  } else {
    return n;
  }
}

for (let i = 1; i <= 30; i++) {
  console.log(fizzBuzz(i));
}


// Bonus: FizzBuzzWhizz

function fizzBuzzWhizz(n) {
  let result = "";

  if (n % 3 === 0) result += "Fizz";
  if (n % 5 === 0) result += "Buzz";
  if (n % 7 === 0) result += "Whizz";

  return result || n;
}

console.log(fizzBuzzWhizz(15));
console.log(fizzBuzzWhizz(21));
console.log(fizzBuzzWhizz(105));
console.log(fizzBuzzWhizz(11));


// ===============================
// SOLO EXERCISE 5.4 - PRIMETIME FIZZBUZZ
// ===============================

function isPrime(n) {
  if (n < 2) return false;

  for (let i = 2; i < n; i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}

function fizzPrime(n) {
  if (n % 3 === 0 && n % 5 === 0) {
    return "FizzBuzz";
  } else if (n % 3 === 0) {
    return "Fizz";
  } else if (n % 5 === 0) {
    return "Buzz";
  } else if (isPrime(n)) {
    return "Prime";
  } else {
    return n;
  }
}

for (let i = 1; i <= 30; i++) {
  console.log(fizzPrime(i));
}