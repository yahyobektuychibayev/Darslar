// lesson 67
// new Date

const today = now.getDate() < 10 ? '0' + now.getDate() : now.getDate()
const month = now.getMonth() < 10 ? '0' + now.getMonth() : now.getMonth()
const year = now.getFullYear() 

const month = [ 
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'November',
    'December'
]

console.log('Today:', today);
console.log('Month:', months[month]);
console.log('Year:', year);

// time

const hour = now.getHours() < 10 ? '0' + now.getHours() : now.getHours()
const minute = now.getMinute() < 10 ? '0' + now.getMinute() : now.getMinute()
const second = now.getSecond() < 10 ? '0' + now.getSecond() : now.getSecond()

console.log(`${hour}:${minute}${second}`);
