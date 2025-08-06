var fs=require("fs");
fs.rename("given.txt","rename.txt", function(err){
    if (err){
        console.log(err)
    }
    console.log("Renamed successfully")
})