let btn1 = document.querySelector("#btn1");

// btn1.onclick = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX, evt.clientY );
// };

// btn1.addEventListener("click", (evt) =>{
//     console.log("Btn1 was clicked - handler1");
//     console.log(evt);
//     console.log(evt.type);

// });

// btn1.addEventListener("click", () =>{
//     console.log("Btn1 was clicked - handler2");
// });

// let div = document.querySelector("#div");
// div.onmouseover = (evt) =>{
//  console.log("I am inside div container");
//  console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX, evt.clientY );
// };

//REMOVE EVENTLISTENERS
btn1.addEventListener("click", () =>{
    console.log("Btn1 was clicked - handler1");
});

btn1.addEventListener("click", () =>{
    console.log("Btn1 was clicked - handler2");
});

//REMOVED HANDLER3
const handler3 = () =>{
    console.log("Btn1 was clicked - handler3"); 
}
btn1.addEventListener("click", handler3);


btn1.addEventListener("click", () =>{
    console.log("Btn1 was clicked - handler4");
});

btn1.removeEventListener("click" , handler3);


