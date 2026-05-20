// lesson - 78
// Callback Hell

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



getTodos('todos/ahror.json', (err, data) => {
    console.log(data);
    getTodos('todos/doniyor.json',  (err, data) => {
        console.log(data);
        getTodos('./todos/sardor.json', (err, data) => {
            console.log(data);
        })
    })
})