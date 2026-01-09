// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.
let str = 'hello';

function reverseString(str) {
  return str.split('').reverse().join('');
}

let rev = reverseString(str);
//console.log(rev);

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

const vowelCount = (inputStr) => {
  const vowels = 'aeiouAEIOU';
  let count = 0;

  for (let char of inputStr) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
};

let count = vowelCount('Programming is fun');
//console.log(count);

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

const palindromeCheck = (inputStr) => {
  const reversedStr = inputStr.split('').reverse().join('');
  return inputStr === reversedStr;
};

let isPalindrome = palindromeCheck('madam');
//console.log(isPalindrome);

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.              //return Math.max(...numArray);

const findMaxNumber = (numArray) => {
  let max = numArray[0];
  for (let i = 1; i < numArray.length; i++) {
    if (numArray[i] > max) {
      max = numArray[i];
    }
  }
  return max;
};
let maxNumber = findMaxNumber([3, 5, 7, 9, 8]);
//console.log(maxNumber);

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

let Input = [1, 2, 2, 3, 4, 4, 2, 5, 3, 2];

const removeDuplicates = (numArray) => {
  //return [...new Set(numArray)];
  let uniqueArray = [];
  for (let num of numArray) {
    if (!uniqueArray.includes(num)) {
      uniqueArray.push(num);
    }
  }
  return uniqueArray;
};
let uniqueNumbers = removeDuplicates(Input);
//onsole.log(uniqueNumbers);

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

const sumOfArray = (numArray) => {
  let sum = 0;
  for (let num of numArray) {
    sum += num;
  }
  return sum;
};

let totalSum = sumOfArray([1, 2, 3, 4, 5]);
//console.log(totalSum);

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

const findEven = (arr) => {
  let evenArray = [];
  for (let num of arr) {
    if (num % 2 === 0) {
      evenArray.push(num);
    }
  }
  return evenArray;
};

let evenNumbers = findEven([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
//console.log(evenNumbers);

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

const capitalizeFirstLetter = (inputStr) => {
  let words = inputStr.split(' ');
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  return words.join(' ');
};

let capitalizedStr = capitalizeFirstLetter('hello world from javascript');
//console.log(capitalizedStr);

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

const factorial = (num) => {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
};

let fact = factorial(5);
//console.log(fact);

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

// Example:

// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself

let arr = [];
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    //console.log('pingPong');
    arr.push('pingPong');
  } else if (i % 3 === 0) {
    ///console.log('ping');
    arr.push('ping');
  } else if (i % 5 === 0) {
    // console.log('pong');
    arr.push('pong');
  } else {
    //console.log(i);
    arr.push(i);
  }
}

console.log(arr.join(', '));
