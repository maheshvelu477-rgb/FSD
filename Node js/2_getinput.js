const readline=require("readline"); // "readline is a module"
const r1=readline.createInterface({    
    input:process.stdin,
    output:process.stdout
});
r1.question("Enter your name: ", (name)=>{
    console.log(`Hello, ${name} !`);
    r1.close();
})