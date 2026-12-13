# Requerimientos del backend

## Privacidad prioritaria
Las respuestas públicas deben ser DTO agregados y anonimizados desde el origen. Algunos textos administrativos contienen identificación de personas naturales. Deben excluirse también de JSON, catálogos, fichas de programa y registros contractuales públicos. La pasarela del frontend es una mitigación; no protege el acceso directo a la API.

Aplicar mínimos de grupo, supresión coherente de campos relacionados, controles contra inferencias por filtros y mensajes sin información personal. Mantener diferenciados cero, suprimido, desconocido y no aplicable; indicar explícitamente el último estado, sin sobrecargar null.

## Presentación de programas
Añadir campos documentados para identificador estable, nombre oficial publicable, nombre corto, categoría, población objetivo y concepto financiero. El frontend conserva el nombre completo y utiliza nombres cortos por identificadores verificados cuando faltan. Las categorías locales de presentación se asignan solo a IDs cuyo objeto fue revisado; no constituyen una clasificación administrativa oficial.

## Trazabilidad y cobertura
- Alertas públicas de demostración: /public/alertas/buscar actualmente no devuelve registros para Cali en el escenario consultado; se necesitan referencias publicables, tipos, estados y detalle autorizado.
- Ruta del dinero: documentos reales por etapa con URL, fuente, fecha y programa. evidencia_esperada no acredita disponibilidad documental.
- Territorios: DIVIPOLA, identificadores comunales compatibles, fecha de corte y definiciones equivalentes para mapa y tabla. El mapa actual identifica su alcance de Ciudadanía por separado.
- Geometrías comunales verificadas para Pereira y Manizales.
- Registro contractual: referencias, estados y URLs publicables, sin nombres personales. La ficha por programa ya se utiliza; una lista global paginada evitaría consultas por programa si se requiere ampliar el alcance.
- Catálogos oficiales de categorías y tipos de alerta; metadatos para periodos y procedencia real/sintética sin mezclar medidas.

## Operación y seguridad
Documentar límites, caché, CORS, protección de objetos y mitigaciones de abuso/reidentificación. Mantener el acceso público sin cookies y exigir HTTPS. Las correcciones de privacidad son necesarias en el backend, aunque los datos se oculten o filtren en este frontend.
