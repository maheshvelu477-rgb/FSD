const {Factorial}=require('./exportFactorial.js');
Factorial((number)=>{
    const number1 = parseInt(number);
        let result =1;

        if (number1<0){
            console.log("Not defined")
        }
        else{
              for(let i=2; i<=number1; i++){
              result *=i
           }
           console.log(`${number1} factorial is ${result}`);
        }
})