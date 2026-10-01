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
  async getStock(
    sku: string,
  ): Promise<number> {
    return await this.database.getStock(
      sku,
    );
  }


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