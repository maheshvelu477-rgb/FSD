const readline=require("readline");
var figlet=require("figlet");
var cli=require("cli-color")
const input=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
input.question("Enter your name: ", function (n){
    figlet(n, function(err, data){
        if (err){
        console.log("something Error")
        return;
        }
        console.log(cli.green(data))
        input.close();
    })
    if(n ==""){
        console.log("Enter a valid name")
    }
    input.close();
 })
