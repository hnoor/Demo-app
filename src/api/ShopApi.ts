import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  InventoryService,
} from "../inventory/InventoryService.js";

import {
  SalesService,
} from "../sales/SalesService.js";


// Coordinates inventory and sales operations for the point-of-sale UI.
@C4Component({
  container: "ShopApplication",
  tags: ["API Layer"],
})
export class ShopApi {
  // Uses the supplied services for stock lookups, reservations, and sales.
  constructor(
    private readonly salesService:
      SalesService,

    private readonly inventoryService:
      InventoryService,
  ) {}


  // Reserves stock before recording the sale; a failed reservation leaves sales untouched.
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


  // Queries the inventory service and returns the available quantity for the SKU.
  @C4Operation()
  async getStock(
    sku: string,
  ): Promise<number> {
    return await this.inventoryService.getStock(
      sku,
    );
  }
}