document.addEventListener('DOMContentLoaded', function() {

    const grid = document.getElementById('grid');
    const workspace = document.getElementById('workspace');
    const dashboardSection = document.getElementById('dashboard');
    const cards = [];

    if (grid) {
        const emojis = ['🔥', '🌙', '⭐', '☀️', '🌀', '🌈', '💎', '🎯', '✨', '🌊', '🍃', '🎨'];
        const labels = ['Fire', 'Moon', 'Star', 'Sun', 'Vortex', 'Rainbow', 'Diamond', 'Target', 'Sparkle', 'Wave', 'Leaf', 'Art'];

        for (let i = 0; i < 12; i++) {
            const card = document.createElement('div');
            card.className = 'card-3d';
            card.innerHTML =`
                <span class="icon">${emojis[i % emojis.length]}</span>
                <span class="label">${labels[i % labels.length]}</span>
                <span class="glow-border"></span>`
            ;
            grid.appendChild(card);
            cards.push(card);
        }
    }

    let mouseX = 0, mouseY = 0;
    let currentX = 0, currentY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    });

    function updateCards() {
        currentX += (mouseX - currentX) * 0.08;
        currentY += (mouseY - currentY) * 0.08;

        cards.forEach((card, index) => {
            const offsetX = (index % 4) * 0.06 - 0.12;
            const offsetY = Math.floor(index / 4) * 0.06 - 0.12;

            const rotateX = currentY * 25 + offsetY * 8;
            const rotateY = currentX * 25 + offsetX * 8;
            const translateZ = (Math.sin(currentX * 2 + index) * 0.2 + 0.8) * 15;

            card.style.transform =`
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateZ(${translateZ}px)
                scale(${1 + (Math.sin(currentX + index) * 0.02)})
            `;

            const r = 249 - Math.abs(currentY) * 80;
            const g = 115 + Math.abs(currentX) * 80;
            const b = 22 + Math.abs(currentY) * 40;
            card.style.boxShadow =` 0 20px 50px rgba(${r}, ${g}, ${b}, 0.15)`;
        });

        requestAnimationFrame(updateCards);
    }

    updateCards();

    document.addEventListener('mouseleave', () => {
        mouseX = 0;
        mouseY = 0;
    });

    // أزرار التفاعل
    const exploreBtn = document.getElementById('exploreBtn');
    const dashboardBtn = document.getElementById('dashboardBtn');
    const backBtn = document.getElementById('backBtn');

    if (exploreBtn) {
        exploreBtn.addEventListener('click', function() {
            alert('🚀 Welcome to the 3D Universe! Move your mouse and enjoy.');
        });
    }

    if (dashboardBtn && workspace && dashboardSection) {
        dashboardBtn.addEventListener('click', function() {
            workspace.style.display = 'none';
            dashboardSection.style.display = 'block';
        });
    }

    if (backBtn && workspace && dashboardSection) {
        backBtn.addEventListener('click', function() {
            dashboardSection.style.display = 'none';
            workspace.style.display = 'block';
        });
    }

});