// Warp Speed Starfield - Flying Through Space Universe
let warpCanvas, warpCtx;
let warpStars = [];
let animationId;
let warpSpeed = 5;

/**
 * Initialize warp speed starfield background
 */
function initWarpSpeedBackground() {
    warpCanvas = document.getElementById('warp-canvas');
    if (!warpCanvas) return;
    
    warpCtx = warpCanvas.getContext('2d');
    
    // Set canvas size
    resizeWarpCanvas();
    
    // Create warp stars
    createWarpStars();
    
    // Start warp animation
    animateWarpSpeed();
}

/**
 * Resize canvas to fit window
 */
function resizeWarpCanvas() {
    if (!warpCanvas) return;
    
    warpCanvas.width = window.innerWidth;
    warpCanvas.height = window.innerHeight;
}

/**
 * Create stars for warp speed effect
 */
function createWarpStars() {
    warpStars = [];
    const starCount = 800;
    
    for (let i = 0; i < starCount; i++) {
        warpStars.push({
            x: (Math.random() - 0.5) * 2000,
            y: (Math.random() - 0.5) * 2000,
            z: Math.random() * 2000,
            prevX: 0,
            prevY: 0
        });
    }
}

/**
 * Animate warp speed effect
 */
function animateWarpSpeed() {
    // Clear canvas with deep space black
    warpCtx.fillStyle = '#000000';
    warpCtx.fillRect(0, 0, warpCanvas.width, warpCanvas.height);
    
    const centerX = warpCanvas.width / 2;
    const centerY = warpCanvas.height / 2;
    
    warpStars.forEach(star => {
        // Store previous position for trail effect
        star.prevX = star.x / star.z * centerX + centerX;
        star.prevY = star.y / star.z * centerY + centerY;
        
        // Move star towards viewer (warp speed)
        star.z -= warpSpeed;
        
        // Reset star when it passes the viewer
        if (star.z <= 0) {
            star.x = (Math.random() - 0.5) * 2000;
            star.y = (Math.random() - 0.5) * 2000;
            star.z = 2000;
        }
        
        // Calculate 3D projection
        const x = star.x / star.z * centerX + centerX;
        const y = star.y / star.z * centerY + centerY;
        
        // Calculate star size based on distance (closer = bigger)
        const size = (1 - star.z / 2000) * 3;
        const opacity = 1 - star.z / 2000;
        
        // Only draw stars within screen bounds
        if (x >= 0 && x <= warpCanvas.width && y >= 0 && y <= warpCanvas.height) {
            warpCtx.save();
            
            // Draw motion trail for warp effect
            if (star.prevX && star.prevY) {
                warpCtx.globalAlpha = opacity * 0.5;
                warpCtx.strokeStyle = '#ffffff';
                warpCtx.lineWidth = size * 0.5;
                warpCtx.beginPath();
                warpCtx.moveTo(star.prevX, star.prevY);
                warpCtx.lineTo(x, y);
                warpCtx.stroke();
            }
            
            // Draw star point
            warpCtx.globalAlpha = opacity;
            warpCtx.fillStyle = '#ffffff';
            warpCtx.shadowBlur = size * 2;
            warpCtx.shadowColor = '#ffffff';
            warpCtx.beginPath();
            warpCtx.arc(x, y, size, 0, Math.PI * 2);
            warpCtx.fill();
            
            warpCtx.restore();
        }
    });
    
    animationId = requestAnimationFrame(animateWarpSpeed);
}

/**
 * Handle window resize
 */
function handleWarpResize() {
    resizeWarpCanvas();
    createWarpStars();
}

// Initialize warp speed background after splash screen
$(document).ready(function() {
    $('body').css('overflow', 'hidden');
    $('html').css('overflow', 'hidden');

    $('#enterSite').click(function() {
        const name = $('#visitorName').val().trim();
        if(name) {
            sessionStorage.setItem('visitorName', name);
            $('.splash-screen').fadeOut(500, function() {
                $('body').css('overflow', 'visible');
                $('html').css('overflow', 'visible');
                initWarpSpeedBackground();
            });
        }
    });

    $('#visitorName').keypress(function(e) {
        if(e.which == 13) {
            $('#enterSite').click();
        }
    });
    
    $(window).resize(function() {
        handleWarpResize();
    });
});

$(document).ready(function(){
    $(window).scroll(function(){
        if(this.scrollY > 20){
            $('.navbar').addClass("sticky");
        }else{
            $('.navbar').removeClass("sticky");
        }
        
        if(this.scrollY > 500){
            $('.scroll-up-btn').addClass("show");
        }else{
            $('.scroll-up-btn').removeClass("show");
        }
    });

    $('.scroll-up-btn').click(function(){
        $('html').animate({scrollTop: 0});
        $('html').css("scrollBehavior", "auto");
    });

    $('.navbar .menu li a').click(function(){
        $('html').css("scrollBehavior", "smooth");
    });

    $('.menu-btn').click(function(){
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");
    });

    var typed = new Typed(".typing", {
        strings: ["Computer Science Student", "Full-Stack Developer", "Software Developer", "IoT Innovator"],
        typeSpeed: 150,
        backSpeed: 100,
        backDelay: 1000,
        loop: true,
        smartBackspace: true,
        showCursor: true, 
        cursorChar: '/',
        autoInsertCss: true
    });

    var typed2 = new Typed(".typing-2", {
        strings: ["Computer Science Student", "Full-Stack Developer", "Software Developer", "IoT Innovator"],
        typeSpeed: 150,
        backSpeed: 100,
        backDelay: 1000,
        loop: true,
        smartBackspace: true,
        showCursor: true,
        cursorChar: '/',
        autoInsertCss: true
    });

    $('.carousel').owlCarousel({
        margin: 20,
        loop: true,
        autoplay: true,
        autoplayTimeout: 2000,
        autoplayHoverPause: true,
        responsive: {
            0:{
                items: 1,
                nav: false
            },
            600:{
                items: 2,
                nav: false
            },
            1000:{
                items: 3,
                nav: false
            }
        }
    });

    $('.primary-skill').on('click keypress', function(e) {
        if(e.type === 'click' || e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const $subSkills = $(this).find('.sub-skills');
            if($subSkills.hasClass('show')) {
                $subSkills.removeClass('show');
                $(this).attr('aria-expanded', 'false');
            } else {
                $('.sub-skills.show').removeClass('show');
                $('.primary-skill').attr('aria-expanded', 'false');
                $subSkills.addClass('show');
                $(this).attr('aria-expanded', 'true');
            }
        }
    });

    $('.primary-skill').on('mouseenter', function() {
        $('.sub-skills.show').removeClass('show');
        $('.primary-skill').attr('aria-expanded', 'false');

        const $subSkills = $(this).find('.sub-skills');
        $subSkills.addClass('show');
        $(this).attr('aria-expanded', 'true');
    });

    $('.primary-skill').on('mouseleave', function() {
        const $subSkills = $(this).find('.sub-skills');
        $subSkills.removeClass('show');
        $(this).attr('aria-expanded', 'false');
    });

    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        const name = $('#name').val();
        const email = $('#email').val();
        const subject = $('#subject').val();
        const message = $('#message').val();
        
        const btn = $('.send-btn');
        const originalText = btn.html();
        
        btn.html('<i class="fas fa-check"></i> Message Received!');
        btn.css('background', 'linear-gradient(135deg, #28a745, #20c997)');
        $('#contactForm')[0].reset();
        
        setTimeout(() => {
            btn.html(originalText);
            btn.css('background', 'linear-gradient(135deg, crimson, #ff6b6b)');
        }, 3000);
    });

    $('.row[data-tooltip="Click to copy"]').on('click', function() {
        const text = $(this).find('.sub-title').text();
        navigator.clipboard.writeText(text).then(() => {
            const tooltip = $(this).attr('data-tooltip');
            $(this).attr('data-tooltip', 'Copied!');
            setTimeout(() => {
                $(this).attr('data-tooltip', tooltip);
            }, 2000);
        });
    });
});

// Cleanup
$(window).on('beforeunload', function() {
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
});
