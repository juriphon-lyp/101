import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class FineService {
  calculateFine(days: number, type: string) {
    // ตรวจสอบจำนวนวัน
    if (!Number.isInteger(days) || days < 0) {
      throw new BadRequestException('จำนวนวันต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    // ตรวจสอบประเภทหนังสือและอัตราค่าปรับ
    const rates: Record<string, number> = {
      general: 5,
      reserve: 20,
      reference: 50,
    };

    if (!(type in rates)) {
      throw new BadRequestException('ประเภทหนังสือไม่ถูกต้อง');
    }

    // ผ่อนผัน 3 วัน (อิงตามตัวอย่างในตาราง)
    const chargeableDays = Math.max(0, days - 3);

    // อัตราค่าปรับต่อวัน
    const rate = rates[type];

    // คำนวณค่าปรับ สูงสุด 500 บาท
    const total = Math.min(chargeableDays * rate, 500);

    return {
      days,
      type,
      chargeableDays,
      rate,
      total,
    };
  }
}