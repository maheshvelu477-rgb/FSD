const readline=require("readline");
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
rl.question("Enter the number: ", (n)=>{
    const num=parseInt(n);
    if(num%2==0){
        console.log(`${num} is Even`);
    }
    else{
        console.log(`${num} is Odd`);
    }
    rl.close();
});