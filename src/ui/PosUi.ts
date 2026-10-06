import { C4Component, C4Operation } from "@oselvar/c4";

import { ShopApi } from "../api/ShopApi.js";

@C4Component({
  container: "ShopApplication",
  tags: ["UI Layer"],
})
export class PosUi {
  constructor(private readonly api: ShopApi) {}

  @C4Operation()
  async checkout(
    sku: string,
    quantity: number,
    unitPrice: number,
  ): Promise<void> {
    await this.api.checkout(sku, quantity, unitPrice);
  }

  @C4Operation()
  async getStock(sku: string): Promise<number> {
    return await this.api.getStock(sku);
  }
  
  @C4Operation()
  async runStockAudit(sku: string): Promise<number> {
    return await this.api.runStockAudit(sku);
  }
}
