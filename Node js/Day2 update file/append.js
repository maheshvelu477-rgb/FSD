var fs=require("fs");
fs.appendFile("update.txt", "This content is just updated in existing content using appendFile.", function(err){
    if (err){
        console.log(err)
    }
    console.log("Updated successfully");
})