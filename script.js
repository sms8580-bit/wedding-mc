document.addEventListener('DOMContentLoaded', () => {

    /* ==================================================
       1. 배경 효과: 매우 느리고 은은한 꽃잎/빛 망울 (Canvas)
       ================================================== */
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        // 캔버스 크기 조절
        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resize);
        resize();

        // 파티클(꽃잎/빛 망울) 클래스
        class Particle {
            constructor() {
                this.init();
            }

            init() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 8 + 4; // 크기 4~12px
                this.speedX = (Math.random() - 0.5) * 0.2; // 매우 느린 가로 속도
                this.speedY = Math.random() * 0.3 + 0.1; // 천천히 내리는 속도
                this.opacity = Math.random() * 0.15 + 0.05; // 매우 희미하게 (0.05~0.2)
                this.rotation = Math.random() * 360;
                this.rotationSpeed = (Math.random() - 0.5) * 0.5;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.rotation += this.rotationSpeed;

                // 화면 밖으로 나가면 다시 위에서 시작
                if (this.y > height + 20) {
                    this.y = -20;
                    this.x = Math.random() * width;
                }
                if (this.x > width + 20) this.x = -20;
                else if (this.x < -20) this.x = width + 20;
            }

            draw() {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate((this.rotation * Math.PI) / 180);
                ctx.beginPath();

                // 꽃잎 모양 (타원형)
                ctx.ellipse(0, 0, this.size, this.size * 0.6, 0, 0, Math.PI * 2);

                // 따뜻한 핑크/베이지 톤의 파스텔 색상
                ctx.fillStyle = `rgba(215, 192, 174, ${this.opacity})`;
                ctx.fill();
                ctx.restore();
            }
        }

        // 초기 파티클 생성 (개수를 줄여서 여백 강조)
        function initParticles() {
            particles = [];
            const count = Math.floor((width * height) / 40000); // 화면 크기에 비례하여 조절
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        }

        initParticles();
        animate();
    }

    /* ==================================================
       2. 비디오 모달 로직: 갤러리 카드 클릭 시 영상 재생
       ================================================== */
    const videoModal = document.getElementById('videoModal');
    const modalVideo = document.getElementById('modalVideo');
    const mcCards = document.querySelectorAll('.mc-card');
    const closeModal = document.querySelector('.close-modal');

    if (videoModal && mcCards.length > 0) {
        mcCards.forEach(card => {
            card.addEventListener('click', () => {
                const videoSrc = card.getAttribute('data-video');
                if (videoSrc) {
                    modalVideo.querySelector('source').src = videoSrc;
                    modalVideo.load();
                    videoModal.style.display = 'flex';
                    modalVideo.play();
                }
            });
        });

        const closeFunc = () => {
            videoModal.style.display = 'none';
            modalVideo.pause();
            modalVideo.currentTime = 0;
            modalVideo.querySelector('source').src = "";
        };

        if (closeModal) {
            closeModal.addEventListener('click', closeFunc);
        }

        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                closeFunc();
            }
        });

        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && videoModal.style.display === 'flex') {
                closeFunc();
            }
        });
    }

    /* ==================================================
       3. 동영상 보호: 모든 비디오 요소에 대해 우클릭 방지
       ================================================== */
    document.querySelectorAll('video').forEach(video => {
        video.addEventListener('contextmenu', (e) => {
            e.preventDefault();
        });
    });
});
