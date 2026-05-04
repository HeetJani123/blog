// ============================================
// SCROLLYTELLING - ENHANCED JAVASCRIPT
// ============================================

const DEBUG = false;
const scrollProgressBar = document.querySelector('.scroll-progress');
let currentSection = null;

const caseStudyWidget = document.getElementById('case-study-widget');
const caseStudyTitle = document.getElementById('case-study-title');
const caseStudySummary = document.getElementById('case-study-summary');
const caseStudyBody = document.getElementById('case-study-body');
const caseStudyClose = document.getElementById('case-study-close');

const caseStudyContent = {
    hiring: {
        title: 'Hiring in the real world',
        summary: 'This part connects to real hiring decisions, where speed, pressure, and first impressions can affect who gets selected.',
        body: `
            <ul>
                <li>In real hiring, companies often use quick filters to handle lots of applicants.</li>
                <li>That can save time, but it can also push out good people too early.</li>
                <li>One mistake in the screening stage can shape the whole hiring result.</li>
            </ul>
        `
    },
    funnel: {
        title: 'AI hiring funnels in practice',
        summary: 'This is like the screening tools companies use to sort applicants before a person even reads every application.',
        body: `
            <ul>
                <li>Many companies use resume filters or scoring systems to rank applicants.</li>
                <li>If those tools learn from old hiring patterns, they can repeat the same bias.</li>
                <li>A neat-looking funnel does not always mean the process is fair.</li>
            </ul>
        `
    },
    algorithm: {
        title: 'When automation hides bias',
        summary: 'This part shows what happens when a company trusts an AI tool too much and stops checking how it makes decisions.',
        body: `
            <ul>
                <li>Real AI tools can look objective even when the data behind them is not.</li>
                <li>If the model is trained on biased examples, the bias can show up again in new decisions.</li>
                <li>Companies need human review, not just a technical system.</li>
            </ul>
        `
    },
    accountability: {
        title: 'Who is still responsible?',
        summary: 'This section asks the same question real companies face: if AI helps make the choice, who is accountable when it goes wrong?',
        body: `
            <ul>
                <li>Automation does not remove responsibility from the company.</li>
                <li>Teams still need to test, review, and explain the system.</li>
                <li>Good hiring tools should support people, not hide behind them.</li>
            </ul>
        `
    }
};

function debugLog(message, data) {
    if (DEBUG) {
        console.log(`[DEBUG] ${message}`, data);
    }
}

function setScrollProgress() {
    if (!scrollProgressBar) {
        return;
    }

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;

    if (window.gsap) {
        gsap.to(scrollProgressBar, {
            scaleX: progress,
            duration: 0.15,
            ease: 'none',
            overwrite: true
        });
    } else {
        scrollProgressBar.style.transform = `scaleX(${progress})`;
    }
}

function updateBackgroundPanel(sectionName) {
    document.querySelectorAll('.background-item').forEach((item) => {
        item.classList.remove('active');
    });

    const bgElement = document.getElementById(`bg-${sectionName}`);
    if (bgElement) {
        bgElement.classList.add('active');
    }
}

function openCaseStudy(caseKey) {
    const content = caseStudyContent[caseKey];

    if (!content || !caseStudyWidget || !caseStudyTitle || !caseStudySummary || !caseStudyBody) {
        return;
    }

    caseStudyTitle.textContent = content.title;
    caseStudySummary.textContent = content.summary;
    caseStudyBody.innerHTML = content.body;
    caseStudyWidget.classList.add('is-open');
}

function closeCaseStudy() {
    if (caseStudyWidget) {
        caseStudyWidget.classList.remove('is-open');
    }
}

function initScrollama() {
    const scroller = scrollama();

    scroller
        .setup({
            step: '[data-section]',
            offset: 0.55,
            debug: false
        })
        .onStepEnter((response) => {
            currentSection = response.element.dataset.section;
            updateBackgroundPanel(currentSection);
        });

    window.addEventListener('resize', scroller.resize);

    setTimeout(() => {
        scroller.resize();
    }, 100);
}

function initScrollTriggerEffects() {
    if (!window.gsap || !window.ScrollTrigger) {
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.section').forEach((section) => {
        gsap.from(section, {
            opacity: 0,
            y: 28,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 78%',
                toggleActions: 'play none none reverse'
            }
        });
    });

    gsap.to('.header', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
    });

    ScrollTrigger.addEventListener('refresh', setScrollProgress);
}

function initParticles() {
    if (!window.tsParticles || !document.getElementById('particle-bg')) {
        return;
    }

    tsParticles.load('particle-bg', {
        fullScreen: {
            enable: false
        },
        background: {
            color: {
                value: 'transparent'
            }
        },
        fpsLimit: 60,
        interactivity: {
            events: {
                onHover: {
                    enable: true,
                    mode: 'grab'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    links: {
                        opacity: 0.18
                    }
                }
            }
        },
        particles: {
            color: {
                value: ['#93c5fd', '#c4b5fd', '#a7f3d0']
            },
            links: {
                color: '#93c5fd',
                distance: 140,
                enable: true,
                opacity: 0.12,
                width: 1
            },
            move: {
                enable: true,
                speed: 0.7,
                direction: 'none',
                outModes: {
                    default: 'out'
                }
            },
            number: {
                value: 36,
                density: {
                    enable: true,
                    area: 900
                }
            },
            opacity: {
                value: 0.22
            },
            size: {
                value: {
                    min: 1,
                    max: 3
                }
            }
        },
        detectRetina: true
    });
}

function initLottie() {
    const lottieTarget = document.getElementById('lottie-survival');
    if (!window.lottie || !lottieTarget) {
        return;
    }

    lottie.loadAnimation({
        container: lottieTarget,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: 'https://assets2.lottiefiles.com/packages/lf20_touohxv0.json'
    });
}

function optimizePerformance() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.scrollBehavior = 'auto';
        if (window.gsap && window.ScrollTrigger) {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        }
        AOS.init({ disable: true });
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Escape key functionality can go here
    }
});

document.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('focus', function () {
        this.style.outline = '2px solid #3498db';
        this.style.outlineOffset = '2px';
    });
    btn.addEventListener('blur', function () {
        this.style.outline = '';
    });
});

document.querySelectorAll('[data-case-study]').forEach((button) => {
    button.addEventListener('click', () => {
        openCaseStudy(button.dataset.caseStudy);
    });
});

if (caseStudyClose) {
    caseStudyClose.addEventListener('click', closeCaseStudy);
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeCaseStudy();
    }
});

window.addEventListener('scroll', setScrollProgress, { passive: true });

document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: false,
        offset: 100
    });

    initScrollama();
    initScrollTriggerEffects();
    initParticles();
    initLottie();
    optimizePerformance();
    setScrollProgress();

    debugLog('Page loaded and initialized', {
        scrollama: 'active',
        aos: 'active',
        gsap: !!window.gsap,
        particles: !!window.tsParticles,
        lottie: !!window.lottie
    });
});
