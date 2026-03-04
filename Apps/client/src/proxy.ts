import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
    const token = request.cookies.get("accessToken")?.value;
    const { pathname } = request.nextUrl;

    // Skip static files
    if (
        pathname.startsWith("/_next") ||
        pathname.startsWith("/api") ||
        pathname.includes(".")
    ) {
        return NextResponse.next();
    }

    const publicRoutes = [
        "/",
        "/authentication/login",
        "/authentication/register",
        "/authentication/verify-otp",
    ];

    if (!token && !publicRoutes.includes(pathname)) {
        return NextResponse.redirect(
            new URL("/authentication/login", request.url)
        );
    }

    return NextResponse.next();
}