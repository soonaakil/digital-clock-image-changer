
// setInterval(() => {
//     let h1 = document.querySelector('h1');
//     let nowTime = new Date();
    
//     let timeObj = {
//         timeZone: 'Asia/Kolkata',
//         hours: '2-digit',
//         minuts: '2-digit',
//         seconds: '2-digit',
//     }
    
//     h1.innerHTML = nowTime.toLocaleTimeString('en-US', timeObj);
// }, 1000);

let setTime = setInterval(() => {
    let h1 = document.querySelector('h1');
    let sound = document.querySelector('audio');
    let nowTime = new Date();
    
    let timeObj = {
        timeZone: 'Asia/Kolkata',
        hours: '2-digit',
        minuts: '2-digit',
        seconds: '2-digit',
    }
    
    h1.innerHTML = nowTime.toLocaleTimeString('en-US', timeObj);
    sound.play();
}, 1000);

// setTimeout(() => {
//     clearInterval(setTime);
// }, 10000);

