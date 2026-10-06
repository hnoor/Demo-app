import { C4Component, C4Operation } from "@oselvar/c4";

import type { PromotionService } from "./PromotionService.js";

@C4Component({
  container: "ShopApplication",
  tags: ["Service Layer"],
})
export class PricingService {
  private promotionService: PromotionService | null = null;

  connectPromotionService(promotionService: PromotionService): void {
    this.promotionService = promotionService;
  }

  @C4Operation()
  async calculatePromotionalPrice(
    sku: string,
    basePrice: number,
  ): Promise<number> {
    if (!this.promotionService) {
      throw new Error("PromotionService is not connected.");
    }

    return await this.promotionService.applyPromotion(sku, basePrice);
  }

  @C4Operation()
  async lookupBasePrice(_sku: string, basePrice: number): Promise<number> {
    return basePrice;
  }
}
