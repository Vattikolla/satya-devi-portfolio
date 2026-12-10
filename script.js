/* =========================
   LOADER
========================= */

window.addEventListener("load",()=>{

    const loader = document.getElementById("loader");

    setTimeout(()=>{

        if(loader){
            loader.style.display="none";
        }

    },1500);

});



/* =========================
   TYPING EFFECT
========================= */


const typingText = document.getElementById("typing");


const words = [

    "AI Student",

    "Python Developer",

    "Web Developer",

    "Software Engineer Aspirant"

];


let wordIndex = 0;

let charIndex = 0;

let deleting = false;



function typeEffect(){


    if(!typingText) return;


    let currentWord = words[wordIndex];


    if(!deleting){


        typingText.textContent =
        currentWord.substring(0,charIndex++);



        if(charIndex > currentWord.length){

            deleting=true;

            setTimeout(typeEffect,1000);

            return;

        }


    }

    else{


        typingText.textContent =
        currentWord.substring(0,charIndex--);



        if(charIndex < 0){

            deleting=false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex=0;

            }

        }


    }


    setTimeout(typeEffect,100);

}


typeEffect();





/* =========================
   MOBILE MENU
========================= */


const hamburger =
document.querySelector(".hamburger");


const navMenu =
document.querySelector(".nav-menu");



if(hamburger){


hamburger.addEventListener("click",()=>{


    navMenu.classList.toggle("active");


});


}





/* Close Menu After Click */


document.querySelectorAll(".nav-menu a")
.forEach(link=>{


    link.addEventListener("click",()=>{


        navMenu.classList.remove("active");


    });


});






/* =========================
   DARK / LIGHT MODE
========================= */


const themeBtn =
document.getElementById("theme-toggle");



if(themeBtn){


themeBtn.addEventListener("click",()=>{


    document.body.classList.toggle("light");


    const icon =
    themeBtn.querySelector("i");


    if(document.body.classList.contains("light")){


        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");


    }

    else{


        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");


    }



});


}







/* =========================
   ACTIVE NAV LINK
========================= */


const sections =
document.querySelectorAll("section");


const navLinks =
document.querySelectorAll(".nav-menu a");



window.addEventListener("scroll",()=>{


    let current="";


    sections.forEach(section=>{


        const sectionTop =
        section.offsetTop - 150;



        if(scrollY >= sectionTop){

            current = section.getAttribute("id");

        }


    });



    navLinks.forEach(link=>{


        link.classList.remove("active");



        if(link.getAttribute("href")
        === "#" + current){


            link.classList.add("active");


        }


    });



});







/* =========================
   BACK TO TOP BUTTON
========================= */


const topBtn =
document.getElementById("topBtn");



window.addEventListener("scroll",()=>{


    if(window.scrollY > 400){


        topBtn.style.display="block";


    }

    else{


        topBtn.style.display="none";


    }


});



if(topBtn){


topBtn.addEventListener("click",()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});


}






/* =========================
   SCROLL REVEAL ANIMATION
========================= */


const revealElements =
document.querySelectorAll(
".skill-card, .project-card, .certificate-card, .info-card"
);



window.addEventListener("scroll",()=>{


    revealElements.forEach(element=>{


        const position =
        element.getBoundingClientRect().top;



        if(position < window.innerHeight - 100){


            element.style.opacity="1";

            element.style.transform="translateY(0)";


        }



    });



});





/* Initial Animation Style */


revealElements.forEach(element=>{


    element.style.opacity="0";

    element.style.transform="translateY(40px)";

    element.style.transition="0.6s";


});