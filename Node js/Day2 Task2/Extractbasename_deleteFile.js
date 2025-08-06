let fs=require("fs");
let p=require("path");
let clc=require("cli-color");
let path="C:/Users/Hp/OneDrive/Desktop/FSD/Node js/deletefile.js";
 
let extractfile=p.basename(path);

fs.unlink(extractfile,(err)=>
    {
   if(err){
    console.log(err)
   }
   else{
    console.log(clc.green(`${extractfile} has been deleted successfully`))
   }
})