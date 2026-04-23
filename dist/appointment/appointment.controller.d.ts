import { AppointmentService } from './appointment.service';
export declare class AppointmentController {
    private service;
    constructor(service: AppointmentService);
    book(dto: any): Promise<{
        message: string;
        data: any;
    }>;
    getSlots(doctorId: number, date: string): Promise<{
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
}
