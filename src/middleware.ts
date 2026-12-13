import { defineMiddleware } from 'astro:middleware';
export const onRequest=defineMiddleware(async({url},next)=>{
 const response=await next();
 response.headers.set('X-Content-Type-Options','nosniff');
 response.headers.set('Referrer-Policy','strict-origin-when-cross-origin');
 response.headers.set('X-Frame-Options','DENY');
 response.headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');
 response.headers.set('Content-Security-Policy',"frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'");
 if(url.protocol==='https:')response.headers.set('Strict-Transport-Security','max-age=31536000');
 return response;
});
