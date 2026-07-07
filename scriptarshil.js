const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }

});
document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(15,23,42,.97)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.4)";
        header.style.padding = "15px 10%";

    }

    else {

        header.style.background = "rgba(15,23,42,.85)";
        header.style.boxShadow = "none";
        header.style.padding = "20px 10%";

    }

});
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        }

    });

});
window.addEventListener("scroll", () => {

    const logo = document.querySelector(".logo");

    if (window.scrollY < 50) {

        logo.style.color = "#fff";

    }

    else {

        logo.style.color = "#38bdf8";

    }

});
const words = [
    "Software Developer",
    "Web Developer",
    "Python Programmer",
    "C++ Developer",
    "Frontend Developer",
    "Problem Solver",
    "IoT Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    if (!typing) return;

    const currentWord = words[wordIndex];

    if (!deleting) {
        typing.textContent = currentWord.substring(0, charIndex++);
    } else {
        typing.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length + 1) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 300;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
const revealElements = document.querySelectorAll(
    ".service-card,.project-card,.skill-card,.timeline-item,.achievement-card,.certificate-card,.contact-box"
);

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const top = element.getBoundingClientRect().top;

        if (top < windowHeight - 120) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(60px)";
    card.style.transition = "0.8s ease";

});

window.addEventListener("scroll", reveal);
reveal();
const counters = document.querySelectorAll(".stat-box h2");

function counterAnimation() {

    counters.forEach(counter => {

        const target = parseInt(counter.innerText);

        if (isNaN(target)) return;

        let count = 0;

        const speed = target / 100;

        const updateCounter = () => {

            count += speed;

            if (count < target) {

                counter.innerText = Math.ceil(count) + "+";

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target + "+";

            }

        };

        updateCounter();

    });

}

let counterStarted = false;

window.addEventListener("scroll", () => {

    const stats = document.querySelector(".stats");

    if (!stats) return;

    if (
        window.scrollY >
            stats.offsetTop - window.innerHeight + 100 &&
        !counterStarted
    ) {

        counterStarted = true;

        counterAnimation();

    }

});
const progressBars = document.querySelectorAll(".progress span");

function animateSkills() {

    progressBars.forEach(bar => {

        const width = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {

            bar.style.width = width;

        }, 300);

    });

}

let skillsStarted = false;

window.addEventListener("scroll", () => {

    const skills = document.querySelector(".skills");

    if (!skills) return;

    if (
        window.scrollY >
            skills.offsetTop - window.innerHeight + 150 &&
        !skillsStarted
    ) {

        skillsStarted = true;

        animateSkills();

    }

});


const scrollBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        scrollBtn.style.opacity = "1";
        scrollBtn.style.visibility = "visible";

    }else{

        scrollBtn.style.opacity = "0";
        scrollBtn.style.visibility = "hidden";

    }

});

const themeBtn = document.createElement("div");

themeBtn.className = "theme-btn";

themeBtn.innerHTML = '<i class="fas fa-moon"></i>';

document.body.appendChild(themeBtn);

themeBtn.style.position = "fixed";
themeBtn.style.left = "25px";
themeBtn.style.bottom = "25px";
themeBtn.style.width = "55px";
themeBtn.style.height = "55px";
themeBtn.style.borderRadius = "50%";
themeBtn.style.display = "flex";
themeBtn.style.justifyContent = "center";
themeBtn.style.alignItems = "center";
themeBtn.style.cursor = "pointer";
themeBtn.style.background = "#38bdf8";
themeBtn.style.color = "#08111f";
themeBtn.style.fontSize = "22px";
themeBtn.style.zIndex = "1000";

let dark = true;

themeBtn.onclick = () => {

    if(dark){

        document.documentElement.style.setProperty("--bg-color","#ffffff");
        document.documentElement.style.setProperty("--second-bg","#f4f4f4");
        document.documentElement.style.setProperty("--card-bg","#ffffff");
        document.documentElement.style.setProperty("--white","#08111f");
        document.documentElement.style.setProperty("--text","#444");

        themeBtn.innerHTML='<i class="fas fa-sun"></i>';

    }else{

        document.documentElement.style.setProperty("--bg-color","#0f172a");
        document.documentElement.style.setProperty("--second-bg","#1e293b");
        document.documentElement.style.setProperty("--card-bg","#1a2335");
        document.documentElement.style.setProperty("--white","#ffffff");
        document.documentElement.style.setProperty("--text","#cbd5e1");

        themeBtn.innerHTML='<i class="fas fa-moon"></i>';

    }

    dark = !dark;

};

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

    e.preventDefault();

    const inputs=form.querySelectorAll("input, textarea");

    let valid=true;

    inputs.forEach(input=>{

        if(input.value.trim()===""){

            input.style.border="2px solid red";
            valid=false;

        }else{

            input.style.border="2px solid #38bdf8";

        }

    });

    if(valid){

        alert("✅ Thank you! Your message has been sent successfully.");

        form.reset();

        inputs.forEach(input=>{

            input.style.border="2px solid transparent";

        });

    }

});

}
window.addEventListener("load",()=>{

    const loader=document.createElement("div");

    loader.style.position="fixed";
    loader.style.inset="0";
    loader.style.background="#0f172a";
    loader.style.display="flex";
    loader.style.justifyContent="center";
    loader.style.alignItems="center";
    loader.style.color="#38bdf8";
    loader.style.fontSize="28px";
    loader.style.fontWeight="700";
    loader.innerHTML="Loading Portfolio...";

    document.body.appendChild(loader);

    setTimeout(()=>{

        loader.style.transition=".8s";
        loader.style.opacity="0";

        setTimeout(()=>{

            loader.remove();

        },800);

    },800);

});
console.log("%cWelcome to Arshil Thakur's Portfolio","color:#38bdf8;font-size:18px;font-weight:bold;");

console.log("%cDesigned with HTML, CSS & JavaScript","color:#ffffff;font-size:14px;");
window.onload=()=>{

    console.log("Portfolio Loaded Successfully 🚀");

};