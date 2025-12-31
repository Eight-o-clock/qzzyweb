// ==================== 页面加载完成后初始化 ====================
document.addEventListener('DOMContentLoaded', function() {
    // 初始化 Vanta.js 飞鸟动画背景（自然风格）
    initVantaBackground();

    // 添加滚动动画效果
    initScrollAnimations();

    // 添加卡片交互效果
    initCardInteractions();

    // 添加四叶草随机移动效果
    initCloverAnimation();
});

// ==================== 初始化 Vanta.js 背景动画（自然风格） ====================
function initVantaBackground() {
    // 确保 VANTA 已加载
    if (typeof VANTA !== 'undefined') {
        VANTA.BIRDS({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 0.80,  // 移动端降低规模以提升性能
            // 自然风格配色：深绿色背景，浅绿色鸟群
            backgroundColor: 0x0d1f1a,  // 深森林绿背景
            color1: 0x66bb6a,           // 主绿色
            color2: 0x81c784,           // 浅绿色
            colorMode: "lerp",
            birdSize: 1.00,
            wingSpan: 20.00,
            speedLimit: 4.00,
            separation: 45.00,
            alignment: 45.00,
            cohesion: 45.00,
            quantity: 2.50  // 降低数量以提升移动端性能
        });

        console.log('🌿 Vanta.js 飞鸟背景已加载 - 自然风格');
    } else {
        console.warn('Vanta.js 未能加载，将使用备用背景');
        // 备用自然风格渐变背景
        document.getElementById('vanta-bg').style.background =
            'linear-gradient(135deg, #1a3a2e 0%, #0d1f1a 100%)';
    }
}

// ==================== 四叶草动画增强 ====================
function initCloverAnimation() {
    const clovers = document.querySelectorAll('.clover-decoration');

    clovers.forEach((clover, index) => {
        // 为每个四叶草添加随机延迟和移动范围
        const randomDelay = Math.random() * 5;
        const randomDuration = 15 + Math.random() * 10;

        clover.style.animationDelay = `${randomDelay}s`;
        clover.style.animationDuration = `${randomDuration}s`;
    });
}

// ==================== 滚动动画 ====================
function initScrollAnimations() {
    // 创建 Intersection Observer 监听元素进入视口
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';

                // 为进入视口的元素添加淡入效果
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // 监听所有需要动画的元素
    const animatedElements = document.querySelectorAll(
        '.category-section, .work-card, .video-card'
    );

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// ==================== 卡片交互效果 ====================
function initCardInteractions() {
    const cards = document.querySelectorAll('.work-card');

    cards.forEach(card => {
        // 鼠标移动时的轻微倾斜效果
        card.addEventListener('mousemove', function(e) {
            // 在移动设备上跳过
            if (window.innerWidth < 768) return;

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // 更温和的倾斜效果，符合自然风格
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            card.style.transform = `
                translateY(-15px)
                scale(1.02)
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
            `;
        });

        // 鼠标离开时重置
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'translateY(0) scale(1) rotateX(0) rotateY(0)';
        });
    });

    // 视频卡片交互
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.01)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ==================== 平滑滚动 ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== 响应式调整 ====================
let resizeTimer;
window.addEventListener('resize', function() {
    // 防抖处理
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // 在移动设备上禁用某些复杂动画以提高性能
        if (window.innerWidth < 768) {
            document.querySelectorAll('.work-card').forEach(card => {
                // 移除3D倾斜效果
                card.style.transform = 'none';
            });
        }
    }, 250);
});

// ==================== 性能优化：移动端检测 ====================
function isMobileDevice() {
    return (typeof window.orientation !== "undefined") ||
           (navigator.userAgent.indexOf('IEMobile') !== -1) ||
           window.innerWidth < 768;
}

// 移动端性能优化
if (isMobileDevice()) {
    console.log('📱 检测到移动设备，启用性能优化模式');
    // 可以在这里添加更多移动端优化
}

// ==================== 错误处理 ====================
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.log('🖼️ 图片加载失败，使用备用图片');
    }
    if (e.target.tagName === 'IFRAME') {
        console.log('🎬 视频加载可能受限，请检查网络连接');
    }
});

// ==================== 控制台彩蛋 ====================
console.log('%c🌿 欢迎来到清蒸煮鱼的AI作品集！',
    'color: #66bb6a; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(102, 187, 106, 0.3);');
console.log('%c🐟 探索未知，用AI创造无限可能',
    'color: #81c784; font-size: 14px;');
console.log('%c🌱 这个网站使用了 Vanta.js、CSS3 动画等现代技术',
    'color: #98d8c8; font-size: 12px;');
console.log('%c💡 如果你对 AI 感兴趣，欢迎通过邮件或小红书联系我！',
    'color: #43a047; font-size: 12px;');

// ==================== 页面加载完成提示 ====================
window.addEventListener('load', function() {
    console.log('✅ 页面加载完成！所有资源已就绪。');
});
