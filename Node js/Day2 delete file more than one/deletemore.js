var fs=require("fs")
var fileToDelete=["file1.txt","file2.txt","file3.txt"]
fileToDelete.forEach(function(file){
    fs.unlink(file, function(err){
        if(err){
            console.log(err)
        }
        else{
            console.log(`${file} deleted successfully`)
        }
    });
});