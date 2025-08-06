var fs=require("fs");
fs.writeFile("./write.txt", "Here, we can write the notes what we want to create or write in the text file. It can overwrite the exist file. Don't need to create a file", function(err){
    if(err){
        console.log(err)
    }
    console.log("Created successfully")
})