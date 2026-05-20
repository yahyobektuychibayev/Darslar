// lesso - 57
// KeyboardEvent

// Complexity is 3 Everything is cool!
document.addEventListener('keyup', (e) => {
    if (e.key == 'm' && e.ctrlKey) console.log('GOOOL !!!')
    //  console.log('Code', e.code);
    //  console.log('Key', e.key);
    //  console.log('keyCode', e.keyCode);
})
