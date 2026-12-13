export const supportPortalUrl = 'https://govtech-frontend-admin.i-montes.workers.dev/panel/ingreso/';

export const navigation = [
 { href: '/', label: 'Inicio', active: (path: string) => path === '/' },
 { href: '/ayudas', label: 'Ayudas', active: (path: string) => path.startsWith('/ayudas') },
 { href: '/alertas', label: 'Alertas', active: (path: string) => path.startsWith('/alertas') },
 { href: '/impacto', label: 'Impacto', active: (path: string) => path.startsWith('/impacto') },
];

