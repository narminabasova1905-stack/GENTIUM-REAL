const track=document.querySelector(".slide-track")
const slides=document.querySelectorAll(".slide")
const dots=document.querySelectorAll(".dot")
let currentIndex=0

dots.forEach((dot,index)=>{
    dot.addEventListener("click",function(){
        currentIndex=index;

     dots.forEach(dot => {
        dot.classList.remove("activus");
     });

     dot.classList.add("activus");
        



})
    
    
});
// const track = document.querySelector(".slide-track");
// const dots = document.querySelectorAll(".dot");

// let currentSlide = 0;

// dots[0].classList.add("activus");

// dots.forEach((dot, index) => {

//     dot.addEventListener("click", function() {

//         currentSlide = index;

//         track.style.transform = `translateX(-${currentSlide * 365}px)`;

//         dots.forEach(dot => {
//             dot.classList.remove("activus");
//         });

//         dots[currentSlide].classList.add("activus");

//     });

// });

