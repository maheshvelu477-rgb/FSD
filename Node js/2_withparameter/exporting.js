const readline=require('readline');
const r1=readline.createInterface({
    input:process.stdin,
    output:process.stdout
});
function add(callback){ //with parameter
    r1.question("enter your name: ", (name)=>{
        callback(name); // with return
        r1.close();
    }); 
}
module.exports={add};