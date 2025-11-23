function asyncFunc() {
    return new Promise((resolve, reject) => {
        setTimeout (() => {
            console.log("Sayali");
            resolve("Name found Successfully");
        }, 4000);
    });
}

function asyncFunc2() {
    return new Promise((resolve, reject) => {
        setTimeout (() => {
            console.log("Rajwade");
            resolve("Surname found Successfully");
        }, 4000);
    });
}

function asyncFunc3() {
    return new Promise((resolve, reject) => {
        setTimeout (() => {
            console.log("Sanjay");
            resolve("Middle found Successfully");
        }, 4000);
    });
}

//PROMISE CHAINING 
console.log("Fetching Name.....")
asyncFunc().then((res) =>{
    // console.log(res);

    setTimeout (() =>{
            console.log("Fetching Surname.....");
    }, 1000);
        asyncFunc2().then((res) =>{
        // console.log(res);

    setTimeout(() =>{
            console.log("Fetching MiddleName.....")
        },1000);
        asyncFunc3().then((res) =>{

        });
});
});





