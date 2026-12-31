
'use strict';

// ==========================================
// OUROV WEBSITE CONFIGURATION
// ==========================================

const WEB3FORMS_ACCESS_KEY =
    'ab8ecb70-458c-452c-9bbc-e91eaa353d9e';

const WEB3FORMS_ENDPOINT =
    'https://api.web3forms.com/submit';

const BUSINESS_EMAIL = 'hello@ourov.in';

const WHATSAPP_NUMBER = '917738433653';

const GA4_ID = 'G-5NCSWV0PSP';

// ==========================================
// GOOGLE ANALYTICS
// ==========================================

if (/^G-[A-Z0-9]+$/.test(GA4_ID)) {

    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
        window.dataLayer.push(arguments);
    };

    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, {
        page_location: location.origin + location.pathname,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
    });

    const script = document.createElement('script');

    script.async = true;

    script.src =
        'https://www.googletagmanager.com/gtag/js?id=' +
        encodeURIComponent(GA4_ID);

    document.head.append(script);
}

function track(name, params = {}) {

    if (typeof window.gtag === 'function') {

        window.gtag('event', name, params);

    }
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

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

        menu.setAttribute(
            'aria-expanded',
            String(open)
        );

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

// ==========================================
// COPYRIGHT YEAR
// ==========================================

document.querySelectorAll('[data-year]').forEach(el => {

    el.textContent = new Intl.DateTimeFormat('en-IN', { year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date());

});

// ==========================================
// WEBSITE CLICK TRACKING
// ==========================================

document.addEventListener('click', e => {

    const a = e.target.closest('a');

    if (!a) return;

    const href = a.getAttribute('href') || '';

    const event =
        a.dataset.event ||
        (
            href.startsWith('https://wa.me/')
            ? 'whatsapp_click'

            : href.startsWith('mailto:')
            ? 'email_click'

            : href.startsWith('/contact/')
            ? 'contact_click'

            : href.startsWith('/work/')
            ? 'portfolio_click'

            : href.startsWith('/services/')
            ? 'service_click'

            : ''
        );

    if (event) {

        track(event, {
            page_path: location.pathname
        });

    }

});

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

if (
    !matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches &&
    'IntersectionObserver' in window
) {

    document.documentElement.classList.add(
        'motion-ready'
    );

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove(
                        'pending'
                    );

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

// ==========================================
// WEB3FORMS ENQUIRY SYSTEM
// ==========================================

document.querySelectorAll('#enquiryForm').forEach(form => {

    const status =
        form.querySelector('#formStatus') ||
        document.querySelector('#formStatus');

    const submit =
        form.querySelector('[type="submit"]');

    const whatsapp =
        form.querySelector('#sendWhatsApp') ||
        document.querySelector('#sendWhatsApp');

    const sector = new URLSearchParams(location.search).get('industry');
    if (sector && /^[a-z-]{2,50}$/.test(sector)) {
        const field=document.createElement('input');
        field.type='hidden'; field.name='industry'; field.value=sector;
        form.appendChild(field);
    }
    const serviceMap = {

        'branding-agency-mumbai':
            'Brand strategy & identity',

        'graphic-design-agency-mumbai':
            'Graphic design & social creative',

        'ui-ux-design-agency-mumbai':
            'UI/UX & digital experience',

        'web-development-agency-mumbai':
            'Website & app development',
        "logo-design": "Logo design",
        "packaging-design": "Packaging & label design",
        "social-media-design": "Social media & ad creatives",
        "white-label-design": "White-label creative support",
        "ecommerce-website-development": "E-commerce website development",
        "d2c-branding": "D2C & startup branding"

    };

    const selected = new URLSearchParams(
        location.search
    ).get('service');

    if (
        Object.prototype.hasOwnProperty.call(serviceMap,selected) &&
        form.elements.service
    ) {

        form.elements.service.value =
            serviceMap[selected];

    }

    let isSubmitting = false;

    let started = false;

    const originalButtonText = submit
        ? submit.innerHTML
        : '';

    // Replace old form endpoint

    form.action = WEB3FORMS_ENDPOINT;

    form.method = 'POST';

    // Remove old FormSubmit hidden settings

    [
        '_captcha',
        '_next',
        '_template',
        '_subject',
        '_replyto',
        '_autoresponse',
        '_cc',
        'redirect'
    ].forEach(name => {

        form.querySelectorAll(
            '[name="' + name + '"]'
        ).forEach(el => el.remove());

    });

    // Configure Web3Forms hidden fields

    function setHidden(name, value) {

        let field = form.querySelector(
            'input[name="' + name + '"]'
        );

        if (!field) {

            field = document.createElement('input');

            field.type = 'hidden';

            field.name = name;

            form.appendChild(field);

        }

        field.value = value;

    }

    setHidden(
        'access_key',
        WEB3FORMS_ACCESS_KEY
    );

    setHidden(
        'subject',
        'New Project Enquiry | OUROV'
    );

    setHidden(
        'from_name',
        'OUROV Website'
    );

    // Honeypot spam protection

    if (!form.querySelector('[name="botcheck"]')) {

        const honeypot =
            document.createElement('input');

        honeypot.type = 'checkbox';

        honeypot.name = 'botcheck';

        honeypot.style.display = 'none';

        honeypot.tabIndex = -1;

        honeypot.setAttribute(
            'aria-hidden',
            'true'
        );

        form.appendChild(honeypot);

    }

    // Accessible status messages

    if (status) {

        status.setAttribute('aria-live', 'polite');

        status.setAttribute('role', 'status');

    }

    function showStatus(message, type) {

        if (!status) return;

        status.textContent = message;

        status.style.display = 'block';

        status.style.padding = '14px 16px';

        status.style.marginTop = '16px';

        status.style.borderRadius = '8px';

        status.style.fontSize = '14px';

        status.style.lineHeight = '1.6';

        status.style.fontWeight = '500';

        if (type === 'success') {

            status.style.background = '#e7f8ed';

            status.style.color = '#166534';

            status.style.border = '1px solid #bbf7d0';

        } else if (type === 'error') {

            status.style.background = '#fff0f0';

            status.style.color = '#991b1b';

            status.style.border = '1px solid #fecaca';

        } else {

            status.style.background = '#f1f1f1';

            status.style.color = '#333333';

            status.style.border = '1px solid #dddddd';

        }

    }

    // Prepare WhatsApp and email message

    function plain() {

        const f = new FormData(form);

        return [

            'Hello OUROV, I would like to discuss a project.',

            '',

            'Name: ' + (f.get('name') || ''),

            'Email: ' + (f.get('email') || ''),

            'Phone: ' + (f.get('phone') || ''),
            'Location: ' + (f.get('market') || 'Unspecified'),

            'Service: ' + (f.get('service') || ''),

            'Budget: ' + (f.get('budget') || 'Open'),
            'Timing: ' + (f.get('timeline') || 'Flexible'),
            'Sector: ' + (f.get('industry') || 'Unspecified'),
            'Details: ' + (f.get('message') || '')

        ].join('\n');

    }

    function wa() {

        return (
            'https://wa.me/' +
            WHATSAPP_NUMBER +
            '?text=' +
            encodeURIComponent(plain())
        );

    }

    function emailLink() {

        return (
            'mailto:' +
            BUSINESS_EMAIL +
            '?subject=' +
            encodeURIComponent(
                'New Project Enquiry | OUROV'
            ) +
            '&body=' +
            encodeURIComponent(plain())
        );

    }

    function showFallback(message) {

        showStatus(message, 'error');

        if (!status) return;

        const links = document.createElement('div');

        links.style.marginTop = '10px';

        const waLink = document.createElement('a');

        waLink.href = wa();
        waLink.addEventListener('click', () => { waLink.href = wa(); });

        waLink.target = '_blank';

        waLink.rel = 'noopener noreferrer';

        waLink.textContent = 'Send via WhatsApp';

        waLink.style.fontWeight = '700';

        waLink.style.textDecoration = 'underline';

        const separator =
            document.createTextNode('  |  ');

        const mailLink =
            document.createElement('a');

        mailLink.href = emailLink();
        mailLink.addEventListener('click', () => { mailLink.href = emailLink(); });

        mailLink.textContent = 'Send via Email';

        mailLink.style.fontWeight = '700';

        mailLink.style.textDecoration = 'underline';

        links.append(
            waLink,
            separator,
            mailLink
        );

        status.appendChild(links);

    }

    // WhatsApp enquiry button

    if (whatsapp) {

        whatsapp.addEventListener('click', e => {

            e.preventDefault();

            track('whatsapp_click', {

                page_path: location.pathname

            });

            window.location.href = wa();

        });

    }

    // Track form interaction

    form.addEventListener('input', () => {

        if (!started) {

            started = true;

            track('form_start', {

                page_path: location.pathname

            });

        }

    });

    // ======================================
    // MAIN FORM SUBMISSION
    // ======================================

    form.addEventListener('submit', async e => {

        e.preventDefault();

        // Prevent duplicate submission

        if (isSubmitting) return;

        // Native browser validation

        if (!form.checkValidity()) {

            form.reportValidity();

            return;

        }

        // Reject obvious bot submissions

        if (
            form.elements._honey &&
            form.elements._honey.value
        ) {

            return;

        }

        if (
            form.elements.botcheck &&
            form.elements.botcheck.checked
        ) {

            return;

        }

        // Collect form data

        const formData = new FormData(form);

        const payload = Object.fromEntries(
            formData.entries()
        );

        // Remove obsolete FormSubmit fields

        Object.keys(payload).forEach(key => {

            if (key.startsWith('_')) {

                delete payload[key];

            }

        });

        delete payload.redirect;

        payload.access_key =
            WEB3FORMS_ACCESS_KEY;

        payload.subject =
            'New Project Enquiry | OUROV';

        payload.from_name =
            'OUROV Website';

        payload.website_page = location.origin + location.pathname;
        // Capture only the referring OUROV section, never personal query strings.
        if (document.referrer) {
            try {
                const prior = new URL(document.referrer);
                if (prior.origin === location.origin &&
                    /^\/(services|industries|work|insights)\/([a-z0-9-]+\/)?$/.test(prior.pathname)) {
                    payload.previous_page = prior.pathname;
                }
            } catch { /* Referrer unavailable */ }
        }

        // Prepare loading state

        isSubmitting = true;

        if (submit) {

            submit.disabled = true;

            submit.textContent = 'Sending enquiry...';

            submit.style.opacity = '0.65';

            submit.style.cursor = 'wait';

        }

        form.setAttribute('aria-busy', 'true');

        showStatus(
            'Sending your enquiry securely. Please wait...',
            'loading'
        );

        track('form_submit_attempt', {

            page_path: location.pathname

        });

        // Limit request time to 15 seconds

        const controller = new AbortController();

        const timeout = setTimeout(() => {

            controller.abort();

        }, 15000);

        try {

            const response = await fetch(

                WEB3FORMS_ENDPOINT,

                {

                    method: 'POST',

                    headers: {

                        'Content-Type': 'application/json',

                        'Accept': 'application/json'

                    },

                    body: JSON.stringify(payload),

                    signal: controller.signal

                }

            );

            const result = await response.json();

            // Success only after API confirmation

            if (
                response.ok &&
                result.success === true
            ) {

                showStatus(

                    'Thank you! Your project enquiry has been submitted successfully. Our team will get in touch with you soon.',

                    'success'

                );

                track('generate_lead', {

                    method: 'web3forms',

                    service: payload.service || '',

                    page_path: location.pathname

                });

                form.reset();
                if (selected && form.elements.service && Object.prototype.hasOwnProperty.call(serviceMap, selected)) form.elements.service.value = serviceMap[selected];

                started = false;

            } else {

                console.error(
                    'Web3Forms rejected submission:',
                    response.status,
                    result.message
                );

                showFallback(

                    'We could not submit your enquiry. Your details have been saved in the form. Please try again or contact us directly.'

                );

                track('form_error', {

                    reason: 'api_error',

                    page_path: location.pathname

                });

            }

        } catch (error) {

            console.error(
                'OUROV enquiry submission error:',
                error
            );

            if (error.name === 'AbortError') {

                showFallback(

                    'The enquiry service is taking too long to respond. Delivery could not be confirmed. Please contact us via WhatsApp or email.'

                );

            } else {

                showFallback(

                    'Unable to connect to our enquiry service. Your details are still here. Please try again or contact us directly.'

                );

            }

            track('form_error', {

                reason:
                    error.name === 'AbortError'
                    ? 'timeout'
                    : 'network_error',

                page_path: location.pathname

            });

        } finally {

            clearTimeout(timeout);

            isSubmitting = false;

            form.setAttribute('aria-busy', 'false');

            if (submit) {

                submit.disabled = false;

                submit.innerHTML = originalButtonText;

                submit.style.opacity = '';

                submit.style.cursor = '';

            }

        }

    });

});

// ==========================================
// END OF OUROV WEBSITE SCRIPT
// ==========================================

document.querySelectorAll('.costbox').forEach(box => {
    const fields = Array.from(box.querySelectorAll('input'));
    const money = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
    const update = () => {
        const out = box.querySelector('output');
        if(fields.some(f => !f.validity.valid)) {
            out.textContent = 'Enter whole numbers from 0 to 99,999,999.';
            return;
        }
        const [a,b,c,d] = fields.map(f => f.valueAsNumber);
        const total = box.dataset.mode === 'logo-design' ? a+b+c+d : a*b+c*d;
        out.textContent = Number.isSafeInteger(total) ? 'Total: '+money.format(total) : 'Please reduce the amounts.';
    };
    box.addEventListener('input',update);
    box.hidden = false;
    update();
});
