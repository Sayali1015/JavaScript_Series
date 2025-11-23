//EXAMPLE OF CALLBACK WITH RESPOECT TO STNCHRONOUS
function sum (a, b){
    console.log(a+b);
}

function calculator (a, b, sumCallback){ // here sum function is passed in calculator function as an argument so sum become callback
    sumCallback (a,b)
}

calculator (1, 2, sum);

//EXAMPLE OF CALLBACK WITH RESPECT TO ASYNCHRONOUS 
 const hello = () => {
    console.log("Hello")
 };

 setTimeout(hello , 3000); // here hello is the function with is passed as argument in settimeout function.
