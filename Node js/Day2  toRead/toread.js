// File system module
var file =require("fs") // fs=> file System
file.readFile("./ex.txt","UTF-8", function(err, data){
    if(err){
        console.log(err);
    }
    console.log(data.slice(0,7))
})