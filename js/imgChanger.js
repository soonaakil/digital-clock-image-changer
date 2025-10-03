// const img2 = document.querySelector('.ban2');
const banDiv = document.querySelector('.banners');
const img = document.querySelector('.ban');
const banName = document.querySelector('.banName');

let prevSrc = img.src;
let prevName = banName.innerText;

img.addEventListener('mouseover', ()=> {
    img.src = "images/banner2.jpg";
    banName.innerText = "Hi Chef";
    banDiv.style.border = '2px solid #333';
    // banName.style.border = '2px solid #333';
})
img.addEventListener('mouseleave', ()=> {
    img.src = prevSrc;
    banName.innerText = prevName;
    banDiv.style.border = '2px solid orange';
    // banName.style.border = '2px solid orange';
})


// img.addEventListener('mouseover', ()=> {
//     img2.style.display = 'block';
//     banDiv.style.border = '2px solid #333';
//     img.style.display = 'none';
//     btn.innerText = 'Hi Chef';
// })

// img.addEventListener('mouseleave', ()=> {
//     img2.style.display = 'none';
//     img.style.display = 'block';
//     banDiv.style.border = '2px solid orange';
//     btn.innerText = 'Chef';
// })
