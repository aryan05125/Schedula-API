import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';
export declare class AppointmentService {
    private repo;
    constructor(repo: Repository<Appointment>);
    bookAppointment(dto: any): Promise<any>;
}
