import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  InventoryDatabase,
} from "../database/InventoryDatabase.js";


// Provides database-backed stock access to the inventory service.
@C4Component({
  container: "ShopApplication",
  tags: ["Persistence Layer"],
})
export class InventoryRepository {
  // Uses the supplied inventory database for all stock reads and writes.
  constructor(
    private readonly database:
      InventoryDatabase,
  ) {}


  // Reads the SKU from the database and returns its stored quantity, or zero if absent.
  @C4Operation()
  async getStock(
    sku: string,
  ): Promise<number> {
    return await this.database.getStock(
      sku,
    );
  }


  // Writes the supplied quantity to the database as the new balance, not a stock adjustment.
  @C4Operation()
  async updateStock(
    sku: string,
    quantity: number,
  ): Promise<void> {
    await this.database.updateStock(
      sku,
      quantity,
    );
  }
}