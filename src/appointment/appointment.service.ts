import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(Appointment)
    private repo: Repository<Appointment>,
  ) {}

  async bookAppointment(dto: any) {
    const { doctorId, date } = dto;

    const count = await this.repo.count({
      where: { doctorId, date },
    });

    // max 5 appointments per day
    if (count >= 5) {
      let nextDate = new Date(date);

      while (true) {
        nextDate.setDate(nextDate.getDate() + 1);

        const nextCount = await this.repo.count({
          where: {
            doctorId,
            date: nextDate.toISOString().split('T')[0],
          },
        });

        if (nextCount < 5) {
          dto.date = nextDate.toISOString().split('T')[0];
          break;
        }
      }
    }

    return this.repo.save(dto);
  }
}
