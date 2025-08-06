const readline=require("readline");
const clc=require("cli-color");

const input=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
input.question("enter a value: ", function(value){

   let time=parseInt(value)

    if(isNaN(time) || time < 1){
        console.log(clc.red("enter a valid number"));
        input.close();
        return;
      }
     console.log(clc.green("starting...\n"));
     input.close();
 
     const timer=setInterval(()=>{
        if(time>0){
           console.log(clc.yellow(`${time} seconds remaining`));
           time--;
        }
        else{
            clearInterval(timer)
            console.log(clc.cyan.bold("Times Up!"))
        }
    },1000)  // 1 second delay
     });