gsap.registerPlugin(ScrollTrigger);

// Spider-like cursor trail
const trail = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    gsap.to(trail, {
        x: mouseX - 10,
        y: mouseY - 10,
        duration: 0.08,
        ease: "power2.out"
    });
});

// Scroll animations (creep in)
document.addEventListener("DOMContentLoaded", () => {
    gsap.from(".hero h1", { opacity: 0, x: -50, duration: 1, ease: "back.out(1.2)" });
    gsap.from(".hero p", { opacity: 0, x: -40, duration: 1, delay: 0.2 });
    gsap.from(".hero-badge", { opacity: 0, scale: 0.5, duration: 0.6, delay: 0.4 });
    
    gsap.utils.toArray(".web-card").forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 50,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power2.out"
        });
    });
});

// Web-like particle system (spider's web)
const canvas = document.getElementById("web-canvas");
const ctx = canvas.getContext("2d");

let width, height;
let points = [];
let connections = [];

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initWeb();
}

function initWeb() {
    points = [];
    connections = [];
    const numPoints = 60;
    for (let i = 0; i < numPoints; i++) {
        points.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.2
        });
    }
    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const dx = points[i].x - points[j].x;
            const dy = points[i].y - points[j].y;
            const dist = Math.hypot(dx, dy);
            if (dist < 120) {
                connections.push({ i, j, dist });
            }
        }
    }
}

function animateWeb() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    
    // Update points
    for (let p of points) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
    }
    
    // Draw connections (web threads)
    for (let conn of connections) {
        const p1 = points[conn.i];
        const p2 = points[conn.j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const currentDist = Math.hypot(dx, dy);
        if (currentDist < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.2 * (1 - currentDist / 150)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
        }
    }
    
    // Draw points (like spider eyes)
    for (let p of points) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(168, 85, 247, 0.6)";
        ctx.fill();
    }
    
    requestAnimationFrame(animateWeb);
}

window.addEventListener("resize", () => {
    resize();
    initWeb();
});
resize();
initWeb();
animateWeb();
// Click to copy email
const copyBtn = document.getElementById('copyEmailBtn');
const toast = document.getElementById('copyToast');

if (copyBtn) {
    copyBtn.addEventListener('click', () => {
        const email = 'williamnabulele1@gmail.com';
        navigator.clipboard.writeText(email).then(() => {
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 2000);
        });
    });
}