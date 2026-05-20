// lesson - 76
// Callback Functions

const getTodos = (callback) => {
    const request = new XMLHttpRequest()
    // Complexitiy is 5 Everything is cool!
    request.addEventListener('readystatechange', () =>{
        // console.log(request, request.readyState);
        if (request.readyState === 4 && request.status === 200){
            callback(undefined,request.responseText)
        } else if (request.readyState === 4) {
            callback("Ma'lumotni olishini iloji yuq !!!", undefined)
        }  
    })
    request.open('GET', 'https://jsonplaceholder.typicode.com/todos/')
    request.send
}


console.log('1');
console.log('2');

// async
// Complexitiy is 3 Everything is cool!
getTodos((err,data) => {
    console.log('callback function ishga tushdi !!!');
    if (err) {
        console.log(err);
    } else {
        console.log(data);
    }
})

console.log('3');
console.log('4');