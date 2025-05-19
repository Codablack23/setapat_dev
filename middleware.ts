import { NextRequest, NextResponse } from 'next/server';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // const cookie = req.cookies.get('setapat-server')?.value;

  // // Skip validation for public paths and the /accounts/ route
  // if (
  //   pathname.startsWith('/landing') ||
  //   pathname.startsWith('/images') ||
  //   pathname.startsWith('/favicon.ico') ||
  //   pathname.startsWith('/_next') 
  // ) {
  //   return NextResponse.next();
  // }

  // // If no session cookie, redirect to /landing
  // if (!cookie) {
  //   return NextResponse.redirect(new URL('/landing', req.url));
  // }

  // // console.log({cookie})

  // // Validate session cookie with backend
  // const res = await fetch(`${process.env.NEXT_PUBLIC_API}/accounts`, {
  //   method: 'GET',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     'Cookie': `setapat-server=${cookie}`,
  //   },
  //   cache: 'no-store',
  // });

  // const apiResponse = await res.json();

  // // console.log({apiResponse})


  // if (!apiResponse || apiResponse.status !== 'success' || !apiResponse.data.user) {
  //   return NextResponse.redirect(new URL('/landing', req.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ['/'],
};
