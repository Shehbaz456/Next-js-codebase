

import { NextRequest,NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Hello, this is the user API route!' });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return NextResponse.json({ message: 'User created successfully!', data: body });
}

