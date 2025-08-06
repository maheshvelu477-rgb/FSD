let fs=require("fs");
let p=require("path");
let clc=require("cli-color");
let path = "C:/Users/Hp/OneDrive/Desktop/FSD/Node js";
let fullpath=p.join(path, "particularFolder")
let final=p.join(fullpath, "newfile.txt")


fs.mkdir(fullpath, (err)=>{
    if(err){
        console.log(err)
    }
    else{
        console.log(clc.green(`Folder created successfully`))
    }
})
fs.writeFile(final, "Hi, How are you?", function(data, err){
    if(err){
        console.log(err)
    }
    else {
        console.log(clc.green("file created successfully"));
    }

});