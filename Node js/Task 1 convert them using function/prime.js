const {Prime}=require('./exportprime.js');
Prime((n)=>{
    n=parseInt(n)
    let prime=true;

    if(n<2){
        prime=false;
    }
    
    for(let i=2; i<=n; i++){
        if(n%i===0){
            prime=false;
        }
    }

    if(prime){
        console.log(`${n} is prime number`);
    }
    else{
        console.log(`${n} is not prime number`);
    }

})