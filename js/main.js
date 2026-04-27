// let nextDom = document.getElementById('next');
// let prevDom = document.getElementById('prev');
// let carouselDom = document.querySelector('.carousel');
// let listDom = carouselDom.querySelector('.list');
// let thumbnailBorderDom = document.querySelector('.thumbnail');
// let thumbnailItemsDom = thumbnailBorderDom.querySelector('.thumbnail__item');
// let timeDom = document.querySelector(' .time');
// thumbnailItemsDom.appendChild(thumbnailBorderDom[0])
// let timeRunning = 3000; //3cek
// let timeAutoNext = 7000; //7cek

// nextDom.onclick = function() {
//     showSlider('next');
// }
// prevDom.onclick = function() {
//     showSlider('prev');
// }

// let runTimeOut; // функция js
// let runNextAuto = setTimeout(() => {
//     next.click();
// }, timeAutoNext );


// function showSlider(type) {
//     let SliderItemDom = listDom.querySelectorAll('.list__slide');
//     let thumbnailItemsDom = document.querySelectorAll('.thumbnail__item');
//     if (type === 'next') {
//         // === - строго равно 
//         listDom.appendChild(SliderItemDom[0]);
//         thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
//         carouselDom.classList.add('next');
//     } else {
//         listDom.prepend(SliderItemDom[SliderItemDom.length - 1]);
//         thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
//         carouselDom.classList.add('prev');
//     }

//     clearTimeout(runTimeOut);
//     runTimeOut = setTimeout(() => {
//         carouselDom.classList.remove('next');
//         carouselDom.classList.remove('prev');
//     }, timeRunning );

//     clearTimeout(runNextAuto);
//     runNextAuto = setTimeout(() => {
//         next.click();
//     }, timeAutoNext);

// }


let nextDom = document.getElementById('next');
let prevDom = document.getElementById('prev');
let carouselDom = document.querySelector('.carousel');
let listDom = carouselDom.querySelector('.list');
let thumbnailBorderDom = document.querySelector('.thumbnail');
let thumbnailItemsDom = carouselDom.querySelectorAll('.thumbnail__item'); // Исправлено
let timeDom = document.querySelector('.time'); // Убрал лишний пробел

// Удалите эту строку: thumbnailItemsDom.appendChild(thumbnailBorderDom[0])

let timeRunning = 3000;
let timeAutoNext = 7000;

nextDom.onclick = function() {
    showSlider('next');
}
prevDom.onclick = function() {
    showSlider('prev');
}

let runTimeOut;
let runNextAuto = setTimeout(() => {
    nextDom.click(); // Исправлено
}, timeAutoNext);

function showSlider(type) {
    let SliderItemDom = listDom.querySelectorAll('.list__slide');
    
    if (type === 'next') {
        listDom.appendChild(SliderItemDom[0]);
        thumbnailBorderDom.appendChild(thumbnailItemsDom[0]);
        carouselDom.classList.add('next');
    } else {
        listDom.prepend(SliderItemDom[SliderItemDom.length - 1]);
        thumbnailBorderDom.prepend(thumbnailItemsDom[thumbnailItemsDom.length - 1]);
        carouselDom.classList.add('prev');
    }

    clearTimeout(runTimeOut);
    runTimeOut = setTimeout(() => {
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    }, timeRunning);

    clearTimeout(runNextAuto);
    runNextAuto = setTimeout(() => {
        nextDom.click(); // Исправлено
    }, timeAutoNext);
}