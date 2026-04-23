import { DoctorService } from './doctor.service';
export declare class DoctorController {
    private service;
    constructor(service: DoctorService);
    create(dto: any): Promise<any>;
    findAll(): Promise<import("./doctor.entity").Doctor[]>;
}
