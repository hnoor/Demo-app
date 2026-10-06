import { C4Component, C4Operation } from "@oselvar/c4";

import { InventoryService } from "../inventory/InventoryService.js";

import { SalesService } from "../sales/SalesService.js";

@C4Component({
  container: "ShopApplication",
  tags: ["API Layer"],
})
export class ShopApi {
  constructor(
    private readonly salesService: SalesService,

    private readonly inventoryService: InventoryService,
  ) {}

  @C4Operation()
  async checkout(
    sku: string,
    quantity: number,
    unitPrice: number,
  ): Promise<void> {
    await this.inventoryService.reserveStock(sku, quantity);

    await this.salesService.recordSale(sku, quantity, unitPrice);
  }

  @C4Operation()
  async getStock(sku: string): Promise<number> {
    return await this.inventoryService.getStock(sku);
  }
  @C4Operation()
  async runStockAudit(sku: string): Promise<number> {
    return await this.inventoryService.auditStock(sku);
  }
}
