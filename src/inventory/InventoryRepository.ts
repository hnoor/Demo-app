import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  InventoryDatabase,
} from "../database/InventoryDatabase.js";


@C4Component({
  container: "ShopApplication",
  tags: ["Persistence Layer"],
})
export class InventoryRepository {
  constructor(
    private readonly database:
      InventoryDatabase,
  ) {}


  @C4Operation()
  getStock(
    sku: string,
  ): number {
    return this.database.getStock(
      sku,
    );
  }


  @C4Operation()
  updateStock(
    sku: string,
    quantity: number,
  ): void {
    this.database.updateStock(
      sku,
      quantity,
    );
  }
}