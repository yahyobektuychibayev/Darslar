//  lesson 69
// Shallow copy & Deep copy 

let a = 2
let b = a
b = 7

console.log('a:', a);
console.log('b:', b);

//  reference 
const person = {
    name: 'Akhror',
    age: 25, 
}

const newPerson




// Spread operator - to'liq ma'lumotni nusxalash
const newPerson = {...person}

newPerson.name = 'Doniyor'
newPerson.age = 12

console.log('person:', person);
console.log('newPerson:', newPerson);



// chap tomonda kelsa bu rest operator qolgan ma'lumotni nusxalash
const [bir, ...qolgani] = [1, 2, 3]
console.log(qolgani);