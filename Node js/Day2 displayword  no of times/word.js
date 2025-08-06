var fs=require("fs");
var word="Hello";
var times=10;
var texttoWrite=Array(times).fill(word).join("_");
fs.writeFile('./word.txt', texttoWrite, function(err){
    if(err){
        console.log(err)
    }
    else{
    console.log("Text written to file successfully")
    }
})