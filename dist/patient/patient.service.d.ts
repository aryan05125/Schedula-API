import { Repository } from 'typeorm';
import { Patient } from './patient.entity';
export declare class PatientService {
    private repo;
    constructor(repo: Repository<Patient>);
    create(dto: any): Promise<any>;
    findAll(): Promise<Patient[]>;
}
