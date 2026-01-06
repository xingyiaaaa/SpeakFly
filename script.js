// 祥云圣火航空科技 - 网站交互脚本

document.addEventListener('DOMContentLoaded', function() {
    // ========== 移动端菜单切换 ==========
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // ========== 导航栏滚动效果 ==========
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ========== 按钮点击跳转（槽函数） ==========

    // 通用跳转处理器
    function handleNavigation(event) {
        const target = event.currentTarget;
        const action = target.dataset.action;
        const href = target.getAttribute('href');

        switch (action) {
            case 'scroll':
                // 平滑滚动到锚点
                if (href && href.startsWith('#')) {
                    event.preventDefault();
                    scrollToSection(href);
                }
                break;

            case 'video':
                // 打开视频弹窗
                event.preventDefault();
                openVideoModal();
                break;

            case 'external':
                // 新窗口打开外部链接
                event.preventDefault();
                window.open(href, '_blank');
                break;

            case 'download':
                // 触发下载
                // 不阻止默认行为
                break;

            default:
                // 默认行为：如果是锚点链接则平滑滚动
                if (href && href.startsWith('#')) {
                    event.preventDefault();
                    scrollToSection(href);
                }
        }
    }

    // 平滑滚动函数
    function scrollToSection(selector) {
        const target = document.querySelector(selector);
        if (target) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // 关闭移动端菜单
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');

            // 更新URL hash（可选）
            history.pushState(null, null, selector);
        }
    }

    // 绑定所有带href的链接
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', handleNavigation);
    });

    // ========== 视频弹窗功能 ==========
    const videoModal = document.getElementById('videoModal');
    const playVideoBtn = document.getElementById('playVideoBtn');
    const closeVideoBtn = document.getElementById('closeVideoBtn');
    const modalOverlay = videoModal ? videoModal.querySelector('.modal-overlay') : null;

    function openVideoModal() {
        if (videoModal) {
            videoModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // 禁止背景滚动
        }
    }

    function closeVideoModal() {
        if (videoModal) {
            videoModal.classList.remove('active');
            document.body.style.overflow = ''; // 恢复滚动

            // 暂停视频（如果有）
            const video = videoModal.querySelector('video');
            const iframe = videoModal.querySelector('iframe');
            if (video) video.pause();
            if (iframe) {
                // 重新加载iframe以停止视频
                const src = iframe.src;
                iframe.src = '';
                iframe.src = src;
            }
        }
    }

    // 绑定视频按钮事件
    if (playVideoBtn) {
        playVideoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openVideoModal();
        });
    }

    if (closeVideoBtn) {
        closeVideoBtn.addEventListener('click', closeVideoModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeVideoModal);
    }

    // ESC键关闭弹窗
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && videoModal && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });

    // ========== 图片加载处理 ==========

    // 当图片src设置后自动隐藏占位符
    function setupImageSlots() {
        document.querySelectorAll('.image-slot').forEach(slot => {
            const img = slot.querySelector('img');
            const placeholder = slot.querySelector('.image-placeholder');

            if (img && img.src && img.src !== window.location.href) {
                img.style.display = 'block';
                if (placeholder) placeholder.style.display = 'none';
            }

            // 监听图片加载
            if (img) {
                img.addEventListener('load', function() {
                    img.style.display = 'block';
                    if (placeholder) placeholder.style.display = 'none';
                });

                img.addEventListener('error', function() {
                    img.style.display = 'none';
                    if (placeholder) placeholder.style.display = 'flex';
                });
            }
        });
    }

    setupImageSlots();

    // ========== 动态设置图片的辅助函数 ==========
    // 可以在控制台调用：setImage('mainImage', 'path/to/image.jpg')
    window.setImage = function(slotId, imageSrc) {
        const slot = document.getElementById(slotId);
        if (slot) {
            const img = slot.querySelector('img');
            if (img) {
                img.src = imageSrc;
            }
        }
    };

    // ========== 滚动动画 ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // 观察需要动画的元素
    document.querySelectorAll('.stat-card, .solution-card, .industry-card, .about-stat, .image-slot, .tag').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // ========== 数字递增动画 ==========
    function animateNumbers() {
        const numbers = document.querySelectorAll('.stat-number, .about-stat .number');

        numbers.forEach(num => {
            const text = num.textContent;
            const match = text.match(/[\d.]+/);
            if (!match) return;

            const value = parseFloat(match[0]);
            const suffix = text.replace(match[0], '');
            const duration = 2000;
            const start = performance.now();

            const animate = (currentTime) => {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                const easeProgress = 1 - Math.pow(1 - progress, 4);
                const current = value * easeProgress;

                let displayValue;
                if (value >= 1000) {
                    displayValue = current.toFixed(0);
                } else if (value >= 100) {
                    displayValue = current.toFixed(0);
                } else {
                    displayValue = current.toFixed(1);
                }

                num.textContent = displayValue + suffix;

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    num.textContent = text;
                }
            };

            const numObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        requestAnimationFrame(animate);
                        numObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            numObserver.observe(num);
        });
    }

    animateNumbers();

    // ========== 特性标签点击 ==========
    document.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('click', function() {
            // 可以根据需要添加点击逻辑
            // 例如：跳转到对应的技术详情页
            const tagText = this.textContent;
            console.log('点击了标签:', tagText);

            // 示例：跳转到解决方案区域
            // scrollToSection('#solutions');
        });
    });

    // ========== 按钮动作注册表（便于扩展） ==========
    window.ButtonActions = {
        // 注册自定义按钮动作
        register: function(actionName, handler) {
            document.querySelectorAll(`[data-action="${actionName}"]`).forEach(btn => {
                btn.addEventListener('click', handler);
            });
        },

        // 触发跳转
        navigate: function(url, newTab = false) {
            if (newTab) {
                window.open(url, '_blank');
            } else {
                window.location.href = url;
            }
        },

        // 触发滚动
        scrollTo: function(selector) {
            scrollToSection(selector);
        }
    };

    console.log('网站初始化完成！');
    console.log('提示：使用 setImage("mainImage", "图片路径") 来设置图片');
});

// ========== 动态样式注入 ==========
const style = document.createElement('style');
style.textContent = `
    .navbar.scrolled {
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
    }

    .nav-menu.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: var(--nav-height);
        left: 0;
        right: 0;
        background: white;
        padding: 20px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }

    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }

    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }

    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }

    .animate-on-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .animate-on-scroll.animate-in {
        opacity: 1;
        transform: translateY(0);
    }

    /* 按钮点击反馈 */
    .btn-primary:active,
    .btn-secondary:active {
        transform: scale(0.98);
    }
`;
document.head.appendChild(style);
