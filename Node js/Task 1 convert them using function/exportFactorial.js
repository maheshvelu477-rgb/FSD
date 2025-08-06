const readline=require("readline");
const fact=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
function Factorial(callback){
    fact.question("Enter a number: " , (number)=>{
        callback(number);
        fact.close();
    })
}
module.exports={Factorial}