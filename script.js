function randomColor() {
    const h = Math.random() * 360;
    const s = 40 + Math.random() * 50;
    const l = 10 + Math.random() * 80;
    return `hsl(${h}, ${s}%, ${l}%)`;
}

async function getRandomWords(count = 750) {
    try {
        const res = await fetch(`https://random-word-api.herokuapp.com/word?number=${count}`);
        const data = await res.json();
        return data;
    } catch (e) {
        console.error('API error, using fallback words');
        return Array(count).fill('ERROR');
    }
}

const canvas = document.getElementById('art');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = document.body.scrollHeight;

ctx.clearRect(0, 0, canvas.width, canvas.height);

for (let i = 0; i < 1500; i++) {
    ctx.fillStyle = randomColor();

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const r = Math.random() * 100;

    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
}

for (let i = 0; i < 1500; i++) {
    ctx.fillStyle = randomColor();

    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const w = Math.random() * 200;
    const h = Math.random() * 200;
    
    ctx.fillRect(x, y, w, h);
}

(async () => {
    ctx.font = '80px sans-serif';
    ctx.fillStyle = 'black';
    ctx.textAlign = 'center';

    const words = await getRandomWords(100);
    words.forEach(word => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        ctx.fillText(word, x, y);
    });
})();
