gsap.registerPlugin(ScrollTrigger);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion) gsap.globalTimeline.timeScale(20);

/* ======== PRELOADER ======== */
let pct = 0;
const pInt = setInterval(() => {
    pct = Math.min(pct + Math.random() * 10 + 6, 100);
    document.getElementById('preN').innerHTML = Math.floor(pct) + '<em>%</em>';
    document.getElementById('preBar').style.width = pct + '%';
    if (pct >= 100) {
        clearInterval(pInt);
        setTimeout(() => {
            gsap.to('#pre', {
                yPercent: -102,
                duration: 0.9,
                ease: 'power4.inOut',
                onComplete: () => {
                    document.getElementById('pre').remove();
                    launchHero();
                }
            });
        }, 150);
    }
}, 30);

/* ======== HERO LAUNCH ======== */
function launchHero() {
    const el = document.getElementById('hName');
    const words = el.textContent.trim().split(' ');
    el.innerHTML = words.map(w =>
        `<span style="display:inline-block;white-space:nowrap">${w.split('').map(c =>
            `<span class="ch" style="opacity:0;transform:translateY(110%) rotate(5deg);display:inline-block">${c}</span>`
        ).join('')}</span>`
    ).join(' ');

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl
        .to('#hName .ch', { opacity: 1, y: 0, rotate: 0, duration: .8, stagger: .03 })
        .from('#hRole', { y: 28, opacity: 0, duration: .75 }, '-=.5')
        .from('#hDesc', { y: 22, opacity: 0, duration: .75 }, '-=.58')
        .from('#hBtns', { y: 20, opacity: 0, duration: .7 }, '-=.55')
        .from('#hSocs', { y: 18, opacity: 0, duration: .65 }, '-=.5')
        .fromTo('#hBlob', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power4.inOut' }, '-=.95')
        .from(['#hC1', '#hC2'], { opacity: 0, y: 18, duration: .6, stagger: .14 }, '-=.38');

    setTimeout(runFloatCounters, 1200);
}

function countUp(el) {
    const to = +el.dataset.count;
    gsap.to({ v: 0 }, {
        v: to,
        duration: 2,
        ease: 'power2.out',
        onUpdate: function () { el.textContent = Math.floor(this.targets()[0].v) + (el.dataset.suf || ''); },
        onComplete: () => { el.textContent = to + (el.dataset.suf || ''); }
    });
}

function runFloatCounters() {
    document.querySelectorAll('.hcv[data-count]').forEach(countUp);
}

/* ======== CURSOR ======== */
const cO = document.getElementById('cO'),
    cI = document.getElementById('cI');
let mX = 0, mY = 0, oX = 0, oY = 0;
document.addEventListener('mousemove', e => {
    mX = e.clientX;
    mY = e.clientY;
    cI.style.left = mX + 'px';
    cI.style.top = mY + 'px';
});
(function animCur() {
    oX += (mX - oX) * .1;
    oY += (mY - oY) * .1;
    cO.style.left = oX + 'px';
    cO.style.top = oY + 'px';
    requestAnimationFrame(animCur);
})();
document.addEventListener('mousedown', () => cO.classList.add('clk'));
document.addEventListener('mouseup', () => cO.classList.remove('clk'));
document.querySelectorAll('a,button,.pfcard,.svcard,.tlit,.educard,.chip').forEach(el => {
    el.addEventListener('mouseenter', () => cO.classList.add('hov'));
    el.addEventListener('mouseleave', () => cO.classList.remove('hov'));
});

/* ======== MOUSE PARALLAX (HERO) ======== */
if (!reduceMotion) {
    document.addEventListener('mousemove', e => {
        const xr = (e.clientX / window.innerWidth - .5) * 46;
        const yr = (e.clientY / window.innerHeight - .5) * 46;
        gsap.to('#o1', { x: xr * .52, y: yr * .52, duration: 1.8, ease: 'power2.out' });
        gsap.to('#o2', { x: -xr * .33, y: -yr * .33, duration: 2.2, ease: 'power2.out' });
        gsap.to('#o3', { x: xr * .88, y: yr * .88, duration: 1.4, ease: 'power2.out' });
        gsap.to('#hwm', { x: xr * .11, y: yr * .11, duration: 2.5, ease: 'power2.out' });
    });
}

/* ======== NAVBAR ======== */
$(window).on('scroll', function () {
    const st = $(this).scrollTop();
    st > 60 ? $('#nav').addClass('stuck') : $('#nav').removeClass('stuck');
    st > 300 ? $('#btt').addClass('on') : $('#btt').removeClass('on');
    $('section[id]').each(function () {
        if (st >= $(this).offset().top - 140) {
            $('.nlinks a').removeClass('act');
            $(`.nlinks a[href="#${$(this).attr('id')}"]`).addClass('act');
        }
    });
});
$('#btt').on('click', () => $('html,body').animate({ scrollTop: 0 }, 600));

/* ======== SMOOTH SCROLL ======== */
$('a[href^="#"]').not('[data-bs-toggle]').on('click', function (e) {
    const href = this.getAttribute('href');
    if (href.length < 2) return;
    const t = $(href);
    if (t.length) {
        e.preventDefault();
        $('html,body').stop().animate({ scrollTop: t.offset().top - 76 }, reduceMotion ? 0 : 680);
        $('#mob').removeClass('on');
    }
});

/* ======== MOBILE NAV ======== */
$('#hamBtn').on('click', () => $('#mob').addClass('on'));
$('#mobX, #mob a').on('click', () => $('#mob').removeClass('on'));

/* ======== THEME ======== */
let theme = 'light';
try {
    theme = localStorage.getItem('drTh') || (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
} catch (e) {
    theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}
setTheme(theme);

function setTheme(t) {
    $('html').attr('data-theme', t);
    theme = t;
    try { localStorage.setItem('drTh', t); } catch (e) { }
    t === 'dark' ? $('#thIco').removeClass('fa-sun').addClass('fa-moon') :
        $('#thIco').removeClass('fa-moon').addClass('fa-sun');
}
$('#thBtn').on('click', () => setTheme(theme === 'light' ? 'dark' : 'light'));

/* ======== GSAP SCROLL ANIMATIONS ======== */
gsap.fromTo('#abImg', { clipPath: 'inset(0 0 100% 0)' }, {
    clipPath: 'inset(0 0 0% 0)', duration: 1.4, ease: 'power4.inOut',
    scrollTrigger: { trigger: '#about', start: 'top 76%', once: true }
});

gsap.utils.toArray('#about .abbio').forEach((el, i) => {
    gsap.from(el, {
        y: 30, opacity: 0, duration: .9, ease: 'power3.out', delay: i * .1,
        scrollTrigger: { trigger: '#about', start: 'top 65%', once: true }
    });
});

ScrollTrigger.create({
    trigger: '#about', start: 'top 62%', once: true,
    onEnter: () => document.querySelectorAll('.counter[data-count]').forEach(countUp)
});

const fadeIn = (sel, opts) => gsap.utils.toArray(sel).forEach((el, i) => {
    gsap.from(el, Object.assign({
        opacity: 0, duration: .8, ease: 'power3.out', delay: i * .06,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    }, opts));
});
fadeIn('.tlit', { x: -35 });
fadeIn('.educard', { y: 22 });
fadeIn('.pfcard', { y: 40 });
fadeIn('.svcard', { y: 30 });
fadeIn('.skgroup', { y: 24 });

gsap.utils.toArray('.stitle').forEach(el => {
    gsap.from(el, {
        y: 48, opacity: 0, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 82%', once: true }
    });
});
gsap.utils.toArray('.stag').forEach(el => {
    gsap.from(el, {
        y: 18, opacity: 0, duration: .6, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true }
    });
});

gsap.utils.toArray('.bgn').forEach(el => {
    gsap.fromTo(el, { y: 50 }, {
        y: -50, ease: 'none',
        scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 2 }
    });
});

/* ======== SKILLS TABS ======== */
document.querySelectorAll('.sktab').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.sktab').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-selected', 'false'); });
        document.querySelectorAll('.skpanel').forEach(p => p.classList.remove('on'));
        this.classList.add('on');
        this.setAttribute('aria-selected', 'true');
        const panel = document.getElementById(`panel-${this.dataset.tab}`);
        panel.classList.add('on');
        gsap.from(panel.querySelectorAll('.skitem'), { y: 14, opacity: 0, duration: .45, stagger: .04, ease: 'power3.out' });
    });
});

/* ======== PORTFOLIO FILTER ======== */
document.querySelectorAll('.pfbtn').forEach(btn => {
    btn.addEventListener('click', function () {
        document.querySelectorAll('.pfbtn').forEach(b => b.classList.remove('on'));
        this.classList.add('on');
        const f = this.dataset.pf;
        document.querySelectorAll('.pfi').forEach(el => {
            const show = f === 'all' || el.dataset.cat === f;
            el.style.display = show ? '' : 'none';
            if (show) gsap.fromTo(el, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .4 });
        });
    });
});

/* ======== COPY BUTTONS ======== */
document.querySelectorAll('[data-copy]').forEach(b => {
    b.addEventListener('click', async () => {
        const t = b.innerHTML;
        try {
            await navigator.clipboard.writeText(b.dataset.copy);
            b.innerHTML = '<i class="fas fa-check"></i> Copiado';
        } catch (e) {
            b.innerHTML = 'Selecciona y copia';
        }
        setTimeout(() => { b.innerHTML = t; }, 1800);
    });
});

/* ======== MODAL: fix cursor ======== */
document.querySelectorAll('.modal').forEach(m => {
    m.addEventListener('show.bs.modal', () => document.body.style.cursor = 'auto');
    m.addEventListener('hidden.bs.modal', () => document.body.style.cursor = '');
});
