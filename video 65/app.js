// lesso - 65
// seTimout & setlnterval

const time = document.querySelector('.time');
const start = document.querySelector('.start');
const pause = document.querySelector('.pause');

let a = 0;



const timer = () => {
    let t =setInterval(() => {
        a++
        time.textContent = a;
    }, 1000)
}

const stop = () => {
setTimeout( () => {
    clearInterval(timer)
}, 10000)
}
start.addEventListener('click', timer)
pause.addEventListener('click', stop)

