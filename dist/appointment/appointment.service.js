"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const appointment_entity_1 = require("./appointment.entity");
const doctor_entity_1 = require("../doctor/doctor.entity");
let AppointmentService = class AppointmentService {
    repo;
    doctorRepo;
    constructor(repo, doctorRepo) {
        this.repo = repo;
        this.doctorRepo = doctorRepo;
    }
    async getAvailableSlots(doctorId, date) {
        const doctor = await this.doctorRepo.findOne({ where: { id: doctorId } });
        if (!doctor)
            throw new common_1.BadRequestException('Doctor not found');
        const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
        if (!doctor.workingDays.includes(dayName)) {
            return { message: 'Doctor not available on this day', slots: [] };
        }
        const slots = this.generateSlots(doctor.startTime, doctor.endTime, doctor.slotDuration);
        const booked = await this.repo.find({
            where: { doctorId, date },
        });
        const bookedTimes = booked.map(b => b.time);
        const available = slots.filter(s => !bookedTimes.includes(s));
        return {
            totalSlots: slots.length,
            bookedSlots: booked.length,
            availableSlots: available.length,
            slots: available,
        };
    }
    async book(dto) {
        const doctor = await this.doctorRepo.findOne({ where: { id: dto.doctorId } });
        if (!doctor)
            throw new common_1.BadRequestException('Doctor not found');
        let date = new Date();
        let checkedDays = 0;
        while (checkedDays < 7) {
            const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
            if (!doctor.workingDays.includes(dayName)) {
                date.setDate(date.getDate() + 1);
                checkedDays++;
                continue;
            }
            const formattedDate = date.toISOString().split('T')[0];
            const slots = this.generateSlots(doctor.startTime, doctor.endTime, doctor.slotDuration);
            const booked = await this.repo.find({
                where: { doctorId: doctor.id, date: formattedDate },
            });
            const bookedTimes = booked.map(b => b.time);
            const available = slots.filter(s => !bookedTimes.includes(s));
            if (available.length > 0) {
                dto.date = formattedDate;
                if (dto.time) {
                    if (!available.includes(dto.time)) {
                        throw new common_1.BadRequestException('Selected time not available');
                    }
                }
                else {
                    dto.time = available[0];
                }
                const saved = await this.repo.save(dto);
                return {
                    message: checkedDays === 0
                        ? 'Appointment booked for today'
                        : `Today full. Booked for next available day: ${dto.date}`,
                    data: saved,
                };
            }
            date.setDate(date.getDate() + 1);
            checkedDays++;
        }
        throw new common_1.BadRequestException('No appointments available in the next 7 days. Please contact clinic.');
    }
    generateSlots(start, end, duration) {
        const slots = [];
        let [h, m] = start.split(':').map(Number);
        let startDate = new Date();
        startDate.setHours(h, m, 0, 0);
        let [eh, em] = end.split(':').map(Number);
        let endDate = new Date();
        endDate.setHours(eh, em, 0, 0);
        while (startDate < endDate) {
            slots.push(startDate.toTimeString().slice(0, 5));
            startDate.setMinutes(startDate.getMinutes() + duration);
        }
        return slots;
    }
};
exports.AppointmentService = AppointmentService;
exports.AppointmentService = AppointmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(appointment_entity_1.Appointment)),
    __param(1, (0, typeorm_1.InjectRepository)(doctor_entity_1.Doctor)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AppointmentService);
//# sourceMappingURL=appointment.service.js.map