// lesson - 77
// JSON Data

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
}

[
    {
        "text": "play piano", "author": "Ahror"
    },
    {
        "text": "go to market", "author": "Sardor"
    },
    {
        "text": "cleaning rooms", "author": "Donyor"
    }
]