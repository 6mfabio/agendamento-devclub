import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');

    let bookings;
    if (date) {
      bookings = await prisma.booking.findMany({
        where: { date },
        orderBy: { time: 'asc' },
      });
    } else {
      bookings = await prisma.booking.findMany({
        orderBy: [{ date: 'asc' }, { time: 'asc' }],
      });
    }

    return NextResponse.json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, service, date, time } = body;

    if (!name || !phone || !service || !date || !time) {
      return NextResponse.json({ error: 'Todos os campos são obrigatórios' }, { status: 400 });
    }

    // Check if time is already booked
    const existing = await prisma.booking.findFirst({
      where: { date, time },
    });

    if (existing) {
      return NextResponse.json({ error: 'Horário já ocupado' }, { status: 400 });
    }

    const booking = await prisma.booking.create({
      data: { name, phone, service, date, time },
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
