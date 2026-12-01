import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ElectricityService {
  calculateElectricity(units: number, type: string) {
    // ตรวจสอบจำนวนหน่วย
    if (!Number.isInteger(units) || units < 0) {
      throw new BadRequestException('จำนวนหน่วยต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    // ตรวจสอบประเภทผู้ใช้
    const serviceCharges: Record<string, number> = {
      residential: 40,
      business: 90,
    };

    if (!(type in serviceCharges)) {
      throw new BadRequestException('ประเภทผู้ใช้ไม่ถูกต้อง');
    }

    // คำนวณค่าไฟแบบขั้นบันได
    let energyCharge: number;

    if (units <= 150) {
      energyCharge = units * 3;
    } else {
      energyCharge = (150 * 3) + ((units - 150) * 4);
    }

    // ค่าบริการรายเดือน
    const serviceCharge = serviceCharges[type];

    // รวมค่าไฟทั้งหมด
    const total = energyCharge + serviceCharge;

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total,
    };
  }
}