export const navigation = [
 { href: '/', label: 'Inicio', active: (path: string) => path === '/' },
 { href: '/transparencia', label: 'Ayudas', active: (path: string) => path.startsWith('/transparencia') },
 { href: '/alertas', label: 'Alertas', active: (path: string) => path.startsWith('/alertas') },
 { href: '/impacto', label: 'Impacto', active: (path: string) => path.startsWith('/impacto') },
];

