// Path module
let p =require("path");
let pa="C:\Users\Hp\OneDrive\Desktop\FSD\Node js\delete file more than one\file2.txt"

console.log(p.basename(pa)); // display last portion of the path
console.log(p.dirname(pa));  // Displays the folder
console.log(p.extname(pa));  // displays the extention file
console.log(p.join("/Users", "HP","Documents")); // combine and from a path
console.log(p.parse(pa));  // return the object which displays all the details