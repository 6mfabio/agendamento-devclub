import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get('date');

    if (!date) {
      return NextResponse.json({ error: 'Data é obrigatória' }, { status: 400 });
    }

    // Horários padrão de funcionamento (08:00 às 18:00)
    const allTimes = [
      '08:00', '09:00', '10:00', '11:00', '12:00',
      '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
    ];

    // Buscar agendamentos já existentes para a data, desconsiderando os cancelados
    const booked = await prisma.booking.findMany({
      where: {
        date,
        status: {
          not: 'Cancelado'
        }
      },
      select: { time: true }
    });

    const bookedTimes = booked.map(b => b.time);

    // Filtrar horários disponíveis
    const availableTimes = allTimes.filter(time => !bookedTimes.includes(time));

    return NextResponse.json({ availableTimes });
  } catch (error) {
    console.error('Error fetching available times:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
