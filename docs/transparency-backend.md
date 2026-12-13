# Información pendiente del backend para Transparencia

- `/public/alertas/buscar?demo=1&ciudad=Cali` devuelve cero registros públicos. Se necesitan alertas sintéticas publicables, con referencia, tipo, fecha, estado y disponibilidad del detalle. Los ejemplos locales solo aparecen en desarrollo y modo demo; nunca ante un error del servicio.
- `/public/transparencia/ruta-del-dinero`: incorporar enlaces y fechas de los documentos que acreditan cada etapa. `evidencia_esperada` describe el soporte esperado, pero no acredita que ese documento esté publicado.
- `/public/transparencia/territorios`: añadir DIVIPOLA para identificar municipios sin ambigüedad.
- `/public/transparencia/territorio`: añadir fecha de corte y un contrato de métricas cartográficas compatible con sus agrupaciones. Actualmente el mapa reutiliza los indicadores acumulados de Ciudadanía y la tabla usa el corte del observatorio; ambos alcances se explican en la interfaz.
- Comunas de Pereira y Manizales: se requieren geometrías públicas verificadas y códigos compatibles con los agregados. Se mantiene el nivel municipal mientras no estén disponibles.