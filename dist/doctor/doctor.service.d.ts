import { Repository } from 'typeorm';
import { Doctor } from './doctor.entity';
export declare class DoctorService {
    private repo;
    constructor(repo: Repository<Doctor>);
    create(dto: any): Promise<any>;
    findAll(): Promise<Doctor[]>;
}
