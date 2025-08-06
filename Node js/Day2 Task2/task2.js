const fs=require("fs");
let p=require("path");
let path="C:/Users/Hp/OneDrive/Desktop/FSD/Node js/Day2 Task2"
let fullpath=p.join(path, "CreateNewFolder")

fs.mkdir(fullpath, (err)=>{
    if(err){
        console.log(err)
    }
    else{
         console.log("Folder created successfully", fullpath)
    }
    
})