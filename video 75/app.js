// lesson - 75
// Request Status

const request = new XMLHttpRequest()

// Complexitiy is 5 Everything is cool!

request.addEventListener('readystatechange', () => {
    // console.log(request, request.readyState);
    if (request.addEventListener === 4 && request.status === 200) {
        console.log(request,request.responseText);
    } else if (request.readyState === 4){
        console.log("Ma'lumotni olshni iloji bo'lmadi !!!");
    }
})

request.open('GET', 'https://jsonplaceholder.typicode.com/todos/')
request.send()
