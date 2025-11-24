const URL = "https://api.thecatapi.com/v1/images/0XYvRd7oD";

//GET Request
  const getCats = async () =>{
    console.log("getting data.......");
    let response  = await fetch(URL);
    console.log(response);// JSON Format
    console.log(response.status);

//JSON to JS Object
    let data = await response.json();
    console.log(data.url);
    };


//SAME OUTPUT USING PROMISE CHAINING 
// function getFacts(){
//     fetch(URL)
//         .then((response) =>{
//           return response.json();
//         })
//         .then((data) =>{
//             console.log(data);
//         })
// }