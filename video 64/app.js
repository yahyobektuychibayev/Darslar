// lesson 64
// LocalStorage

// setItem

// const name = 'Ahror'
// let ag1e = 25;
// localStorage.setItem('name', name)
// localStorage.setItem('age', ag1e)

//  getItem
// const getAge = localStorage.getItem('age')
// console.log(getAge);

// clear 
// localStorage.clear()


const name = JSON.parse(localStorage.getItem('names'))
    ? JSON.parse(localStorage.getItem('names'))
    : []
    
if (names.length > 0) {
    names.forEach((name) => {
        console.log(name);
    })
}else {
    console.log("Hech qanday ism yo'q")
}    