
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// ===============================
// NAVBAR ACTIVE ON SCROLL
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {
            link.classList.add("active");
        }
    });

});

const cards = document.querySelectorAll(".skill-card");

cards.forEach(card=>{

    const circle = card.querySelector(".progress-circle");
    const text = circle.querySelector("span");

    let interval;

    card.addEventListener("mouseenter",()=>{

        clearInterval(interval);

        let value=0;

        const target=Number(circle.dataset.percent);

        interval=setInterval(()=>{

            if(value>=target){

                clearInterval(interval);

            }else{

                value++;

                text.innerText=value+"%";

                circle.style.setProperty(
                    "--progress",
                    value*3.6+"deg"
                );

            }

        },12);

    });

    card.addEventListener("mouseleave",()=>{

        clearInterval(interval);

        text.innerText="0%";

        circle.style.setProperty(
            "--progress",
            "0deg"
        );

    });

});