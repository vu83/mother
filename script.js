// 第一頁：禮物邏輯
const gift = document.getElementById('gift-box');
gift.onclick = function() {
    if (gift.classList.contains('opened')) return;
    gift.classList.add('shaking');
    
    setTimeout(() => {
        gift.classList.remove('shaking');
        gift.classList.add('opened');
        document.querySelector('.gift-lid').style.transform = 'translateY(-120px) rotate(15deg)';
        document.querySelector('.gift-lid').style.opacity = '0';
        document.querySelector('.bow').style.transform = 'translateY(-120px) scale(1.5)';
        document.querySelector('.bow').style.opacity = '0';
        
        spawnRibbons();
        document.getElementById('txt-celebrate').classList.add('show');
        
        setTimeout(() => { document.getElementById('arrow1').style.display = 'block'; }, 5000);
    }, 1200);
};

function spawnRibbons() {
    for (let i = 0; i < 60; i++) {
        const r = document.createElement('div');
        r.className = 'ribbon';
        r.style.left = '50%'; r.style.top = '50%';
        r.style.backgroundColor = `hsl(${Math.random() * 50 + 330}, 80%, 65%)`;
        document.getElementById('page1').appendChild(r);
        
        const angle = Math.random() * Math.PI * 2;
        const dist = 150 + Math.random() * 300;
        const x = Math.cos(angle) * dist;
        const y = Math.sin(angle) * dist - 150;
        
        r.animate([
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1) rotate(${Math.random()*360}deg)`, opacity: 0 }
        ], { duration: 2500, easing: 'ease-out', fill: 'forwards' });
    }
}

// 轉場邏輯
function triggerStorm(callback) {
    const layer = document.getElementById('transition-layer');
    const fruits = ['🍎', '🍓', '🍇', '🍊', '🍉', '🍒', '🍑', '🍍'];
    
    for (let i = 0; i < 150; i++) {
        const f = document.createElement('div');
        f.className = 'fruit';
        f.innerText = fruits[Math.floor(Math.random() * fruits.length)];
        
        // 修復 3：初始座標設在畫面外 (-150px)
        f.style.top = '-150px'; 
        f.style.left = Math.random() * 100 + 'vw';
        f.style.animationDelay = Math.random() * 0.8 + 's';
        f.style.animationDuration = (Math.random() * 1 + 0.6) + 's';
        layer.appendChild(f);
    }

    setTimeout(() => {
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        callback();
    }, 800);

    setTimeout(() => { layer.innerHTML = ''; }, 3000);
}

// 第二頁：信封飛入
function goPage2() {
    triggerStorm(() => {
        const p2 = document.getElementById('page2');
        p2.classList.add('active');
        const envFly = document.getElementById('envelope-fly');
        
        setTimeout(() => {
            envFly.classList.add('fly-in');
            
            setTimeout(() => {
                p2.classList.add('letter-open'); 
                setTimeout(() => {
                    document.getElementById('arrow2').style.display = 'block';
                }, 10000);
            }, 1800);
        }, 100);
    });
}

// 第三頁：康乃馨與影片
function goPage3() {
    triggerStorm(() => {
        const p3 = document.getElementById('page3');
        p3.classList.add('active');
        const bundle = document.getElementById('flower-bundle');
        
        for (let i = 0; i < 30; i++) {
            const f = document.createElement('div');
            f.className = 'carnation-flower';
            f.style.left = `calc(50vw + ${(Math.random() - 0.5) * 100}px)`;
            f.style.top = `calc(50vh + ${(Math.random() - 0.5) * 100}px)`;
            bundle.appendChild(f);
            
            f.animate([
                { transform: 'translate(-50%, -50%) scale(0) rotate(0)', opacity: 0 },
                { transform: `translate(-50%, -50%) scale(${Math.random()*0.5 + 0.8}) rotate(${Math.random()*45}deg)`, opacity: 1 }
            ], { duration: 1000, delay: Math.random() * 500, fill: 'forwards', easing: 'ease-out' });
        }

        setTimeout(() => {
            const flowers = document.querySelectorAll('.carnation-flower');
            flowers.forEach(f => {
                const angle = Math.random() * Math.PI * 2;
                const dist = 500 + Math.random() * 300;
                const tx = Math.cos(angle) * dist;
                const ty = Math.sin(angle) * dist;
                
                const currentScale = f.style.transform.match(/scale\(([^)]+)\)/) ? f.style.transform.match(/scale\(([^)]+)\)/)[1] : 1;

                f.animate([
                    { transform: `translate(-50%, -50%) scale(${currentScale})`, opacity: 1 },
                    { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0.3) rotate(${Math.random()*180}deg)`, opacity: 0 }
                ], { duration: 2500, easing: 'ease-in', fill: 'forwards' });
            });

            setTimeout(() => {
                document.getElementById('video-wrapper').classList.add('show');
            }, 1000);
        }, 3000);
    });
}