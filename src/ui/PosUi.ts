import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  ShopApi,
} from "../api/ShopApi.js";

import {
  InventoryDatabase,
} from "../database/InventoryDatabase.js";


@C4Component({
  container: "ShopApplication",
  tags: ["UI Layer"],
})
export class PosUi {
  constructor(
    private readonly api:
      ShopApi,

    private readonly inventoryDatabase:
      InventoryDatabase,
  ) {}


  @C4Operation()
  async checkout(
    sku: string,
    quantity: number,
    unitPrice: number,
  ): Promise<void> {
    await this.api.checkout(
      sku,
      quantity,
      unitPrice,
    );
  }


  @C4Operation()
  async getStock(
    sku: string,
  ): Promise<number> {
    return await this.api.getStock(
      sku,
    );
  }


  /**
   * Deliberate architecture violation.
   *
   * UI Layer -> Database
   * Expected governance rule: ARCH-001
   */
  @C4Operation()
  async quickStockLookup(
    sku: string,
  ): Promise<number> {
    return await this.inventoryDatabase.getStock(
      sku,
    );
  }
}