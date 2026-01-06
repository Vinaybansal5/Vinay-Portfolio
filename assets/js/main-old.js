const header = document.getElementById('header');
window.addEventListener('scroll', function () {
    if (window.scrollY > 100) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', function () {
        navLinks.forEach(link => link.classList.remove('active'));
        this.classList.add('active');
    });
});
// Stikcy and active js end
const texts = ["HTML", "CSS", "BOOTSTRAP", "JAVA SCRIPT", "JQUERY", "WORDPRESS", "SHOPIFY","TAILWIND","REACT.JS"];
let index = 0;
let textIndex = 0;
let currentText = "";
const speed = 100;
const backSpeed = 40;
const loopDelay = 2000; // Delay before starting the next text
const textElement = document.querySelector(".change-text");
function typeText() {
    if (textIndex < texts[index].length) {
        currentText += texts[index].charAt(textIndex);
        textElement.textContent = currentText;
        textIndex++;
        setTimeout(typeText, speed);
    } else {
        setTimeout(deleteText, loopDelay);
    }
}
function deleteText() {
    if (textIndex > 0) {
        currentText = currentText.slice(0, -1);
        textElement.textContent = currentText;
        textIndex--;
        setTimeout(deleteText, backSpeed);
    } else {
        index = (index + 1) % texts.length;
        setTimeout(typeText, speed);
    }
}
typeText();
// Banner text typing animation end

const serviceItems = document.querySelectorAll('.service-item');
serviceItems.forEach(item => {
    item.addEventListener('mouseenter', function () {
        document.querySelector('.service-item.current')?.classList.remove('current');
        item.classList.add('current');
    });
});

// service on hover active class add end
document.querySelectorAll('.image-side').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element
    const y = e.clientY - rect.top;  // y position within the element

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 15;
    const rotateY = (x - centerX) / 15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
});
// recent-work section on hover image perspective code end
// services section js code end
document.addEventListener('DOMContentLoaded', () => {
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor__follower');
let [mouseX, mouseY, targetX, targetY] = [0, 0, 0, 0];
const speed = 0.1;
document.addEventListener('mousemove', e => {
targetX = e.clientX + window.scrollX;
targetY = e.clientY + window.scrollY;
});
document.addEventListener('scroll', () => {
targetX = window.scrollX + window.innerWidth / 2;
targetY = window.scrollY + window.innerHeight / 2;
});
document.addEventListener('click', () => {
follower.classList.add('blink');
setTimeout(() => follower.classList.remove('blink'), 500);
});
function animateCursor() {
mouseX += (targetX - mouseX) * speed;
mouseY += (targetY - mouseY) * speed;
cursor.style.transform = `translate(${mouseX - 17}px, ${mouseY - 17}px)`;
follower.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
requestAnimationFrame(animateCursor);
}
animateCursor();
});
// cursor js code end

document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.querySelectorAll(".count-number").forEach(el => {
        let end = +el.textContent.replace('%','');
        let count = 0;
        let inc = Math.ceil(end / 50); // speed
        let interval = setInterval(() => {
          count += inc;
          if (count >= end) {
            el.textContent = end + "%";
            clearInterval(interval);
          } else {
            el.textContent = count + "%";
          }
        }, 50);
      });

      // Optional: unobserve if you want one-time trigger only
      // observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  const section = document.querySelector(".skills-wrapper");
  if (section) observer.observe(section);
});

// skills number counter js end
document.addEventListener('DOMContentLoaded', function () {
const elements = document.querySelectorAll('.scrollText');
let lastScrollY = window.scrollY;
const positions = new Map();
elements.forEach(el => positions.set(el, 100)); // Start from 100%
function updateBackgroundPositions() {
const currentScrollY = window.scrollY;
const delta = currentScrollY - lastScrollY;
elements.forEach(el => {
let bgPosX = positions.get(el) || 100;
bgPosX -= delta * 0.1; // Adjust speed here
bgPosX = Math.max(0, Math.min(100, bgPosX));
el.style.backgroundPositionX = `${bgPosX}%`;
positions.set(el, bgPosX);
});
lastScrollY = currentScrollY;
}
window.addEventListener('scroll', updateBackgroundPositions);
});
// main heading animation css end