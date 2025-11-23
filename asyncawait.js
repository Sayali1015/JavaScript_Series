
function api(){
    return new Promise((resolve, reject) => {
       setTimeout(() =>{
         console.log("weather data")
        resolve(200);
       }, 2000);
    });
}

async function getWeatherData() {
    await api();
    await api(); 

    
}

async function hello() { // async returns a promise compulsary
    console.log("hello");
}


//EXAMPLE 2
function getData(dataId){
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
            console.log("data", dataId);
            resolve("Success")
        },2000);
    })
};

//Async-Await
async function getAllData() {
    console.log("Getting data1......");
    await getData(1);
    console.log("Getting data2......");
    await getData(2);
    console.log("Getting data3......");
    await getData(3);
    console.log("Getting data4......");
    await getData(4);
    console.log("Getting data5......");
    await getData(5);
    console.log("Getting data6......");
    await getData(6);
    console.log("Getting data7......");
    await getData(7);
}

//IIFE (it is used when we have to excute for once only)
(async function() {
    console.log("Getting data1......");
    await getData(1);
    console.log("Getting data2......");
    await getData(2);
    console.log("Getting data3......");
    await getData(3);
    console.log("Getting data4......");
    await getData(4);
    console.log("Getting data5......");
    await getData(5);
    console.log("Getting data6......");
    await getData(6);
    console.log("Getting data7......");
    await getData(7);
})();