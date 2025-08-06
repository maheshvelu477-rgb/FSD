const readline=require("readline");
const prime=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
  function Prime(callback){
        prime.question("Enter the number: ", (n)=>{
        callback(n)
        prime.close();
    })
   }
  module.exports={Prime}