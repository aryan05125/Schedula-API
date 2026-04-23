import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';
import { Doctor } from '../doctor/doctor.entity';
export declare class AppointmentService {
    private repo;
    private doctorRepo;
    constructor(repo: Repository<Appointment>, doctorRepo: Repository<Doctor>);
    getAvailableSlots(doctorId: number, date: string): Promise<{
        message: string;
        slots: never[];
        totalSlots?: undefined;
        bookedSlots?: undefined;
        availableSlots?: undefined;
    } | {
        totalSlots: number;
        bookedSlots: number;
        availableSlots: number;
        slots: string[];
        message?: undefined;
    }>;
    book(dto: any): Promise<{
        message: string;
        data: any;
    }>;
    generateSlots(start: string, end: string, duration: number): string[];
}
