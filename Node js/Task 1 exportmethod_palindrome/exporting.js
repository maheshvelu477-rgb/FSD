// exporting.js
function getcount(words) {
  let count = 0;
  words.forEach(word => {
    if (word === word.split("").reverse().join("")) {
      count++;
    }
  });
  return count;
}

export const  getPalindrome = (words)=> {
  return words.filter(word => word === word.split("").reverse().join(""));
}

export default getcount;
