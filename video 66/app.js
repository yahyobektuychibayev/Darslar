// lesson - 66
// Destructuring

const [olma, gilos, ...boshqaMevalar] = ['olma', 'gilos', 'uzum', 'nok']
// console.log(olma, gilos, boshqaMevalar);

const {name: ism, ...qolganMalumot } = {
    name: 'Akhror',
    age: '24',
    job: 'developer'
}

console.log(ism, qolganMalumot);
