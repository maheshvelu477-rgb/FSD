// getinput.js
import  getcounts, {getPalindrome } from "./exporting.js";

const Palind = ["mom", "level", "madam", "uma", "dad", "clock", "deed"];

// const Palindromes = getPalindrome(Palind);
// const counts = getcount(Palind);

console.log("Palindromes",getPalindrome(Palind));
console.log("Count",getcounts(Palind));