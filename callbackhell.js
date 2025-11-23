function getData (dataId, getNextData){
    setTimeout(() =>{
        console.log("data" , dataId);
        if (getNextData){
            getNextData();
        }
    }, 2000);
}

//THIS CODE IS THE EXAMPLE OF CALLBACK HELL (NO A GOOD WAY OF PROGRAMMING)
console.log("getting data1.......")
getData(1, () => {
    console.log("getting data2........");
    getData(2, () => {
        console.log("getting data3........");
        getData(3, () => {
            console.log("getting data4.........");
            getData(4);
        });
    });
});