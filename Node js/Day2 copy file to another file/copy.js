const fs=require("fs");
// Source file
const sourceFile="owncreate.txt";
// Destination File
const destiFIle="createNewFile";
// Read the Source file
fs.readFile(sourceFile,"utf8", function(err, data){
    if(err){
        console.log(err);
        return;
    }
    // Write the data to the destination File
    fs.writeFile(destiFIle,data,(err)=>{
        if(err){
            console.log(err);
            return;
        }
        console.log("Content Copied successfully")
    });
});