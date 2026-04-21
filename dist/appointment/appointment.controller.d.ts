import { AppointmentService } from './appointment.service';
export declare class AppointmentController {
    private readonly service;
    constructor(service: AppointmentService);
    create(dto: any): Promise<any>;
}
