var fs=require("fs");
fs.unlink("delete.txt", function(err){
    if(err){
        console.log(err);
    }
    console.log("File deleted successfully")
})