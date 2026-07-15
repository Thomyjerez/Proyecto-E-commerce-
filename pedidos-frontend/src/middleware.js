import { NextResponse } from 'next/server';

export function middleware(request) {
  // 1. buscamos si el usuario tiene la credencial en su navegador
  const authCookie = request.cookies.get('adminAuth');

  // 2. si la ruta a la que quiere entrar empieza con "/admin" Y NO tiene la cookie
  if (request.nextUrl.pathname.startsWith('/admin') && !authCookie) {
    
    // rechaza y vuelve al login
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 3. si todo está en orden se deja pasar
  return NextResponse.next();
}

// le decimos a Next.js que este guardia solo vigile la ruta de admin
export const config = {
  matcher: '/admin/:path*',
};