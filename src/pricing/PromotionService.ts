import { C4Component, C4Operation } from "@oselvar/c4";

import type { PricingService } from "./PricingService.js";

@C4Component({
  container: "ShopApplication",
  tags: ["Service Layer"],
})
export class PromotionService {
  private pricingService: PricingService | null = null;

  connectPricingService(pricingService: PricingService): void {
    this.pricingService = pricingService;
  }

  @C4Operation()
  async applyPromotion(_sku: string, basePrice: number): Promise<number> {
    return basePrice * 0.9;
  }

  @C4Operation()
  async previewPromotion(sku: string, basePrice: number): Promise<number> {
    if (!this.pricingService) {
      throw new Error("PricingService is not connected.");
    }

    const price = await this.pricingService.lookupBasePrice(sku, basePrice);

    return price * 0.9;
  }
}
