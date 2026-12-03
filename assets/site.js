
'use strict';

// Optional Google Analytics integration
const GA4_ID = '';

if (/^G-[A-Z0-9]+$/.test(GA4_ID)) {
    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
        window.dataLayer.push(arguments);
    };

    window.gtag('js', new Date());
    window.gtag('config', GA4_ID);

    const script = document.createElement('script');
    script.async = true;
    script.src =
        'https://www.googletagmanager.com/gtag/js?id=' +
        encodeURIComponent(GA4_ID);

    document.head.append(script);
}

// Analytics event tracking
function track(name, params = {}) {
    if (typeof window.gtag === 'function') {
        window.gtag('event', name, params);
    }
}

// Mobile navigation
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navlinks');

function closeMenu() {
    if (!menu || !nav) return;

    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
    nav.classList.remove('open');
}

if (menu && nav) {
    menu.addEventListener('click', () => {
        const open =
            menu.getAttribute('aria-expanded') !== 'true';

        menu.setAttribute('aria-expanded', String(open));
        menu.setAttribute(
            'aria-label',
            open ? 'Close menu' : 'Open menu'
        );

        nav.classList.toggle('open', open);
    });

    nav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', e => {
        if (!e.target.closest('.header')) closeMenu();
    });
}

// Automatically update copyright year
document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
});

// Website click tracking
document.addEventListener('click', e => {
    const a = e.target.closest('a');

    if (!a) return;

    const href = a.getAttribute('href') || '';

    const event =
        a.dataset.event ||
        (href.startsWith('https://wa.me/')
            ? 'whatsapp_click'
            : href.startsWith('mailto:')
            ? 'email_click'
            : href.startsWith('/contact/')
            ? 'contact_click'
            : href.startsWith('/work/')
            ? 'portfolio_click'
            : href.startsWith('/services/')
            ? 'service_click'
            : '');

    if (event) {
        track(event, {
            page_path: location.pathname
        });
    }
});

// Scroll reveal animations
if (
    !matchMedia('(prefers-reduced-motion: reduce)').matches &&
    'IntersectionObserver' in window
) {
    document.documentElement.classList.add('motion-ready');

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('pending');
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            rootMargin: '0px 0px 30px 0px',
            threshold: 0.06
        }
    );

    document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top > innerHeight) {
            el.classList.add('pending');
            observer.observe(el);
        }
    });
}

// OUROV enquiry form
const form = document.querySelector('#enquiryForm');

if (form) {
    const serviceMap = {
        'branding-agency-mumbai':
            'Brand strategy & identity',

        'graphic-design-agency-mumbai':
            'Graphic design & social creative',

        'ui-ux-design-agency-mumbai':
            'UI/UX & digital experience',

        'web-development-agency-mumbai':
            'Website & app development'
    };

    const selected = new URLSearchParams(
        location.search
    ).get('service');

    if (serviceMap[selected]) {
        form.elements.service.value = serviceMap[selected];
    }

    const status = document.querySelector('#formStatus');

    const submit = form.querySelector('[type=submit]');

    const whatsapp = document.querySelector('#sendWhatsApp');

    // Prepare enquiry details
    function plain() {
        const f = new FormData(form);

        return [
            'Hello OUROV, I would like to discuss a project.',
            'Name: ' + (f.get('name') || ''),
            'Email: ' + (f.get('email') || ''),
            'Phone: ' + (f.get('phone') || ''),
            'Service: ' + (f.get('service') || ''),
            'Details: ' + (f.get('message') || '')
        ].join('\n');
    }

    // WhatsApp enquiry URL
    function wa() {
        return (
            'https://wa.me/917738433653?text=' +
            encodeURIComponent(plain())
        );
    }

    // WhatsApp submission
    if (whatsapp) {
        whatsapp.addEventListener('click', () => {
            track('whatsapp_click', {
                page_path: location.pathname
            });

            location.href = wa();
        });
    }

    // Track form interaction
    let started = false;

    form.addEventListener('input', () => {
        if (!started) {
            started = true;

            track('form_start', {
                page_path: location.pathname
            });
        }
    });

    // Direct FormSubmit submission
    // Avoids AJAX and CORS-related errors
    form.action = 'https://formsubmit.co/hello@ourov.in';

    form.method = 'POST';

    form.addEventListener('submit', e => {
        // Spam protection
        if (
            form.elements._honey &&
            form.elements._honey.value
        ) {
            e.preventDefault();
            return;
        }

        // Configure reply-to email
        let reply = form.querySelector(
            'input[name="_replyto"]'
        );

        if (!reply) {
            reply = document.createElement('input');
            reply.type = 'hidden';
            reply.name = '_replyto';

            form.append(reply);
        }

        reply.value = form.elements.email.value;

        if (status) {
            status.textContent =
                'Opening our secure enquiry service to complete your submission…';
        }

        track('form_submit_attempt', {
            page_path: location.pathname
        });
    });

    // Restore form state when returning to the page
    window.addEventListener('pageshow', () => {
        if (submit) {
            submit.disabled = false;
        }

        if (status) {
            status.textContent = '';
        }
    });
}
