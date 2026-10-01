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
  ) {}


  @C4Operation()
  checkout(
    sku: string,
    quantity: number,
    unitPrice: number,
  ): void {
    this.inventoryService.reserveStock(
      sku,
      quantity,
    );

    this.salesService.recordSale(
      sku,
      quantity,
      unitPrice,
    );
  }


  @C4Operation()
  getStock(
    sku: string,
  ): number {
    return this.inventoryService.getStock(
      sku,
    );
  }
}