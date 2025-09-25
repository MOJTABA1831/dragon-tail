// متغیرها
const width = window.innerWidth;
const height = window.innerHeight;
const N = 25; // تعداد قطعات
const radm = 100; // حداکثر زاویه
let rad = 0; // زاویه فعلی
let frm = 0; // فریم

// موقعیت ماوس
const pointer = { x: width / 2, y: height / 2 };

// ایجاد عناصر
const elems = [];
for (let i = 0; i < N; i++) {
    const elem = document.createElement('div');
    elem.style.backgroundImage = `url(https://i.postimg.cc/gJW5pQWS/d6318d4414a82fdbaa9a96ede50ecc53.jpg)`; // ← لینک تصویر شما
    elem.style.backgroundSize = 'cover';
    elem.style.width = '40px';
    elem.style.height = '40px';
    elem.style.position = 'absolute';
    elem.style.transformOrigin = 'center';
    elem.style.opacity = 0.9 - i * 0.04;
    document.getElementById('tail').appendChild(elem);
    elems.push({ x: width / 2, y: height / 2, element: elem });
}

// انیمیشن
function run() {
    requestAnimationFrame(run);
    const e = elems[0];
    const ax = (Math.cos(3 * frm) * rad * width) / height;
    const ay = (Math.sin(4 * frm) * rad * height) / width;
    e.x += (ax + pointer.x - e.x) / 10;
    e.y += (ay + pointer.y - e.y) / 10;
    for (let i = 1; i < N; i++) {
        const ep = elems[i - 1];
        const a = Math.atan2(e.y - ep.y, e.x - ep.x);
        e.x += (ep.x - e.x + (Math.cos(a) * (100 - i)) / 5) / 4;
        e.y += (ep.y - e.y + (Math.sin(a) * (100 - i)) / 5) / 4;
        const s = (162 + 4 * (1 - i)) / 50;
        e.element.style.transform = `translate(${(ep.x + e.x) / 2},${(ep.y + e.y) / 2}) rotate(${(180 / Math.PI) * a}) translate(${s},${s})`;
    }
    if (rad < radm) rad++;
    if (rad > 60) {
        pointer.x += (width / 2 - pointer.x) * 0.05;
        pointer.y += (height / 2 - pointer.y) * 0.05;
    }
    frm++;
}

// تعامل با ماوس
window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
});

run();