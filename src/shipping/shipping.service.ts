import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ShippingService {
  calculateShipping(weight: number, zone: string) {
    if (isNaN(weight) || weight <= 0) {
      throw new BadRequestException('น้ำหนักต้องมากกว่า 0');
    }

    const zoneFees: Record<string, number> = {
      bangkok: 0,
      north: 10,
      south: 25,
    };

    if (!(zone in zoneFees)) {
      throw new BadRequestException('ไม่พบพื้นที่จัดส่ง');
    }

    const roundedWeight = Math.ceil(weight);

    const baseFee = 50 + (roundedWeight - 1) * 18;

    const zoneFee = zoneFees[zone];

    const total = baseFee + zoneFee;

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total,
    };
  }
}