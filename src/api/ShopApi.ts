import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  InventoryDatabase,
} from "../database/InventoryDatabase.js";

import {
  InventoryService,
} from "../inventory/InventoryService.js";

import {
  SalesService,
} from "../sales/SalesService.js";


@C4Component({
  container: "ShopApplication",
  tags: ["API Layer"],
})
export class ShopApi {
  constructor(
    private readonly salesService:
      SalesService,

    private readonly inventoryService:
      InventoryService,

    private readonly inventoryDatabase:
      InventoryDatabase,
  ) {}


  @C4Operation()
  async checkout(
    sku: string,
    quantity: number,
    unitPrice: number,
  ): Promise<void> {
    await this.inventoryService.reserveStock(
      sku,
      quantity,
    );

    await this.salesService.recordSale(
      sku,
      quantity,
      unitPrice,
    );
  }


  @C4Operation()
  async getStock(
    sku: string,
  ): Promise<number> {
    return await this.inventoryService.getStock(
      sku,
    );
  }


  /**
   * Deliberate architecture violation.
   *
   * API Layer -> Database
   * Expected governance rule: ARCH-005
   */
  @C4Operation()
  async fastStockCheck(
    sku: string,
  ): Promise<number> {
    return await this.inventoryDatabase.getStock(
      sku,
    );
  }
}