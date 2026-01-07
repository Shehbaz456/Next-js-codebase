import { NextRequest, NextResponse } from "next/server";

export async function GET(request:NextRequest) {
    const query = request.nextUrl.searchParams.get('q') || '';
    return NextResponse.json({ message: `Searching for: ${query}` }, { status: 200 });
}