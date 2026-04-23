import { PatientService } from './patient.service';
export declare class PatientController {
    private service;
    constructor(service: PatientService);
    create(dto: any): Promise<any>;
    findAll(): Promise<import("./patient.entity").Patient[]>;
}
