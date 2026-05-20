// lesson - 79
// Promise  

const internet = false

const getData = () => {
    return new Promise((resolve, reject) => {
        if (internet) {
            resolve('Some data 111')
        } else {
            reject('Some error')
        }
    })
}

getData()
    .then((data) => {
        console.log(data);
    })
    .catch((err) => {
        console.log(err);
    })