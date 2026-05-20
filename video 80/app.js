// lesson - 80 
// Promise chaining

getTodos('./todos/ahror.json')
    .then((data) => {
        console.log(data);
        return getTodos('./todos/doniyor.json')
    })
    .then((data) => {
        console.log(data);
        return getTodos('./todos/sardorrr.json')
    }) 
    .then((data) => {
        console.log(data);  
    })
    .catch((err) => {
        console.log(err);
    })