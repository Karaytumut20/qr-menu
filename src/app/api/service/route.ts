
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { tableId, type } = body;

    const serviceRequest = await prisma.serviceRequest.create({
      data: {
        tableId: tableId,
        type: type,
        status: 'PENDING'
      }
    });

    return NextResponse.json({ success: true, data: serviceRequest });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: 'DB Error' }, { status: 500 });
  }
}
