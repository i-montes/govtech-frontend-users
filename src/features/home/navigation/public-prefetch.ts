import { prefetch } from 'astro:prefetch';

const publicPages = new Set(['/', '/ayudas', '/transparencia', '/impacto', '/alertas', '/observatorio']);
let loaded = document.readyState === 'complete';
window.addEventListener('load', () => { loaded = true; }, { once: true });
let hoverTimer: ReturnType<typeof setTimeout> | undefined;

function connectionPolicy() {
 const connection = 'connection' in navigator ? navigator.connection : undefined;
 if (!connection || typeof connection !== 'object') return { saveData: false, slow: false };
 const saveData = 'saveData' in connection && connection.saveData === true;
 const type = 'effectiveType' in connection ? connection.effectiveType : undefined;
 const downlink = 'downlink' in connection ? connection.downlink : undefined;
 return { saveData, slow: (typeof type === 'string' && /(^slow-2g$|^2g$|^3g$)/.test(type)) || (typeof downlink === 'number' && downlink < 1.5) };
}

function eligibleLink(target: EventTarget | null) {
 if (!(target instanceof Element)) return;
 const anchor = target.closest('a');
 if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self') || anchor.dataset.astroPrefetch === 'false') return;
 const url = new URL(anchor.href, location.href);
 const path = url.pathname.replace(/\/$/, '') || '/';
 if (url.origin !== location.origin || url.search || url.username || url.password || !(publicPages.has(path) || /^\/alertas\/[A-Za-z0-9._-]{1,100}$/.test(path))) return;
 if (url.pathname === location.pathname) return;
 return url.href;
}

function warmPage(target: EventTarget | null, intentional: boolean) {
 if (!loaded || !navigator.onLine) return;
 const policy = connectionPolicy();
 if (policy.saveData || (policy.slow && !intentional)) return;
 const href = eligibleLink(target);
 if (href) prefetch(href, { ignoreSlowConnection: intentional });
}

// Delegation covers links added by the mobile Sheet after hydration without observers.
document.addEventListener('pointerover', event => {
 if (event.pointerType === 'touch') return;
 clearTimeout(hoverTimer);
 hoverTimer = setTimeout(() => warmPage(event.target, false), 100);
}, { passive: true });
document.addEventListener('pointerout', () => clearTimeout(hoverTimer), { passive: true });
document.addEventListener('focusin', event => warmPage(event.target, false), { passive: true });
document.addEventListener('pointerdown', event => {
 if (event.button !== 0) return;
 clearTimeout(hoverTimer);
 warmPage(event.target, true);
}, { passive: true });
