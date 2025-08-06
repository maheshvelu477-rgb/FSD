// 1.  Factorial

// const readline1=require("readline");
// const r1=readline1.createInterface({
//     input:process.stdin,
//     output:process.stdout
// })
// r1.question("Enter the number: ", (n)=>{
//     const num= parseInt(n);
//     let result=1;
//     if (num<0){
//         console.log("Not defined for negative number");
//     }
//     else{
//         for(let i=2; i<=num; i++){
//             result *= i;
//         }
//         console.log(`Factorial of ${num} is ${result}`);
//     }
// })


// 2. Prime number

// const readline2=require("readline");
// const A1=readline2.createInterface({
//     input:process.stdin,
//     output:process.stdout
// })
// A1.question("Enter the number: ", (n)=>{
//     n=parseInt(n);
//     let prime=true;
//     if(n<2){
//         prime=false
//     }
//     for(let i=2; i<n; i++){
//         if(n%i === 0){
//             prime=false;
//             break;
//         }
//     }
//     if (prime){
//         console.log(`${n} is a prime number`);
//     }
//     else{
//         console.log(`${n} is not a prime number`);
//     }
//     A1.close();
// })


// 3. Sum of the numbers

// const readline3=require("readline");
// const Sum=readline3.createInterface({
//     input:process.stdin,
//     output:process.stdout
// })
// Sum.question("Enter a number : ", (n)=>{
//     const n1=parseInt(n);
//     let number=0;
//     for(let i=1; i<=n1; i++){
//         number +=i;
//      }
//     console.log(number);
//     Sum.close();
//  })


// 4. Palindrome

// const readline4=require("readline");
// const Palindrome=readline4.createInterface({
//     input:process.stdin,
//     output:process.stdout
// })
// Palindrome.question("Enter a word: " , (word)=>{
//     reversed=word.split("").reverse().join("");  // Important

//     if(word===reversed){
//         console.log(`${word} is a palindrome`)
//     }
//     else{
//         console.log(`${word} is not palindrome`)
//     }
//     Palindrome.close();
// })


// 5. Fibnocci Series

const readline5=require("readline");
const Fibonacci=readline5.createInterface({
    input:process.stdin,
    output:process.stdout
})
Fibonacci.question("Enter a number: ", (n)=>{
    let a=0,b=1;

    for(let i=0; i<n; i++){
        console.log(a);
        let next=a+b;
        a=b;
        b=next;
    }
    Fibonacci.close();
})
 