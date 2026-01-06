// ===== Sticky header & active nav link =====
const header = document.getElementById('header');
const navLinks = document.querySelectorAll('.nav-link');
const shortLinks = document.querySelectorAll('.short-links a');
window.addEventListener('scroll', () => {
  const pos = window.scrollY + 150;
  header.classList.toggle('sticky', window.scrollY > 100);
  navLinks.forEach(l => {
    const section = document.querySelector(l.getAttribute('href'));
    if(section) l.classList.toggle('active', section.offsetTop <= pos && section.offsetTop + section.offsetHeight > pos);
  });
shortLinks.forEach(l => {
    const section = document.querySelector(l.getAttribute('href'));
    if(section) l.classList.toggle('highlight', section.offsetTop <= pos && section.offsetTop + section.offsetHeight > pos);
  });
});
navLinks.forEach(l => l.addEventListener('click', () => {
  navLinks.forEach(x => x.classList.remove('active'));
  l.classList.add('active');
}));
shortLinks.forEach(l => l.addEventListener('click', () => {
  shortLinks.forEach(x => x.classList.remove('highlight'));
  l.classList.add('highlight');
}));

// ===== Banner text typing animation =====
const texts = ["HTML","CSS","BOOTSTRAP","JAVA SCRIPT","JQUERY","WORDPRESS","SHOPIFY","TAILWIND","REACT.JS"];
let idx = 0, tIdx = 0, current = "";
const speed = 100, backSpeed = 40, loopDelay = 2000;
const textEl = document.querySelector(".change-text");

function typeText() {
    if(tIdx < texts[idx].length) {
        current += texts[idx][tIdx++];
        textEl.textContent = current;
        setTimeout(typeText, speed);
    } else setTimeout(deleteText, loopDelay);
}

function deleteText() {
    if(tIdx > 0) {
        current = current.slice(0, -1);
        textEl.textContent = current;
        tIdx--;
        setTimeout(deleteText, backSpeed);
    } else {
        idx = (idx + 1) % texts.length;
        setTimeout(typeText, speed);
    }
}
typeText();

// ===== Services hover active class =====
document.querySelectorAll('.service-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        document.querySelector('.service-item.current')?.classList.remove('current');
        item.classList.add('current');
    });
});

// ===== Recent work card tilt effect =====
document.querySelectorAll('.image-side').forEach(card => {
    card.addEventListener('mousemove', e => {
        const {left, top, width, height} = card.getBoundingClientRect();
        const x = e.clientX - left - width / 2;
        const y = e.clientY - top - height / 2;
        card.style.transform = `perspective(1000px) rotateX(${-y/15}deg) rotateY(${x/15}deg) scale3d(1.03,1.03,1.03)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)';
    });
});

// ===== Custom cursor animation =====
document.addEventListener("DOMContentLoaded", () => {
    const box = document.querySelector(".cursor"),
          dot = document.querySelector(".cursor__follower");

    let x = innerWidth/2, y = innerHeight/2, tx=x, ty=y, s=0.12;

    document.addEventListener("mousemove", e => { tx=e.clientX; ty=e.clientY; });
    document.addEventListener("click", () => { dot.classList.add("blink"); setTimeout(()=>dot.classList.remove("blink"),500); });

    (function loop(){
        x += (tx-x)*s; y += (ty-y)*s;

        box.style.transform = `translate(${x}px,${y}px)`;
        dot.style.transform = `translate(${x}px,${y}px)`; // fixed center of box

        requestAnimationFrame(loop);
    })();
});

// ===== Skills number counter on scroll =====
document.addEventListener('DOMContentLoaded', () => {
    const skillsSection = document.querySelector(".skills-wrapper");
    if (!skillsSection) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.querySelectorAll(".count-number").forEach(el => {
                const end = parseInt(el.dataset.value);
                let count = 0;
                const inc = Math.ceil(end / 50);

                el.textContent = "0%";

                const interval = setInterval(() => {
                    count += inc;
                    if (count >= end) {
                        el.textContent = end + "%";
                        clearInterval(interval);
                    } else {
                        el.textContent = count + "%";
                    }
                }, 30);
            });

            observer.unobserve(entry.target); // animation sirf ek baar
        });
    }, { threshold: 0.4 });

    observer.observe(skillsSection);
});


// ===== ScrollText background animation =====
document.addEventListener("DOMContentLoaded", () => {
    const els = document.querySelectorAll(".scrollText");

    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;

            const el = e.target;
            const letters = el.textContent.replace(/\s+/g, "").length || 1;
            let step = 0;

            el.style.backgroundPositionX = "100%";

            const timer = setInterval(() => {
                step++;
                el.style.backgroundPositionX =
                    `${100 - (step / letters) * 100}%`;

                if (step >= letters) {
                    clearInterval(timer);
                    el.style.backgroundPositionX = "0%";
                }
            }, 40); // 🔥 slow & visible

            io.unobserve(el); // only once
        });
    }, { threshold: 0.4 });

    els.forEach(el => io.observe(el));
});

// ===== Scroll ring, scroll-to-top, music toggle & mobile menu close =====
document.addEventListener('DOMContentLoaded', () => {
    const scrollBox = document.querySelector(".scroll-ring");
    window.addEventListener('scroll', () => {
        const deg = (scrollY / (document.body.scrollHeight - innerHeight)) * 360;
        document.documentElement.style.setProperty("--progress", deg + "deg");
        scrollBox.style.cursor = scrollY > 100 ? "pointer" : "default";
    });
    scrollBox.addEventListener('click', () => window.scrollTo({top: 0, behavior: "smooth"}));
    const musicBtn = document.getElementById("musicBtn");
    const musicAudio = document.getElementById("myAudio");
    musicBtn?.addEventListener('click', () => {
        musicAudio.paused ? musicAudio.play() : musicAudio.pause();
        musicBtn.className = musicAudio.paused ? "fa-solid fa-play" : "fa-solid fa-pause";
        musicBtn.title = musicAudio.paused ? "Play Music" : "Pause Music";
    });
    const musicBox = document.getElementById("musicBox");
    const musicIcon = document.getElementById("musicIcon");
    const musicPlayer = document.getElementById("musicPlayer");
    musicBox?.addEventListener("click", () => {
        if (musicPlayer.paused) {
            musicPlayer.play().then(() => musicIcon.classList.add("animate"));
        } else {
            musicPlayer.pause();
            musicIcon.classList.remove("animate");
        }
    });
    const offcanvasEl = document.getElementById("offcanvasNavbar");
    offcanvasEl?.querySelectorAll(".nav-link").forEach(link =>
        link.addEventListener("click", () => bootstrap.Offcanvas.getInstance(offcanvasEl)?.hide())
    );
});

// Right click and devloper mode off js

document.addEventListener("contextmenu",e=>e.preventDefault());
document.addEventListener("dragstart",e=>e.preventDefault());
document.addEventListener("selectstart",e=>e.preventDefault());
document.addEventListener("keydown",e=>{
if(e.key==="F12")e.preventDefault();
if(e.ctrlKey&&e.shiftKey&&["I","J","C"].includes(e.key.toUpperCase()))e.preventDefault();
if(e.ctrlKey&&["U","S","P"].includes(e.key.toUpperCase()))e.preventDefault();
});

let shown=false;
const block=()=>{
    if(shown) return;
    shown=true;
    alert("⚠️ Warning!\nDeveloper mode is not allowed on this website.");
    location.replace("about:blank#blocked");
};

setInterval(()=>{
if(window.outerWidth-window.innerWidth>160||window.outerHeight-window.innerHeight>160)block();
},500);

setInterval(()=>{
let t=Date.now(); debugger;
if(Date.now()-t>100)block();
},1000);
