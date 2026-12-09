import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  InventoryRepository,
} from "./InventoryRepository.js";


// Manages stock availability and reservations for checkout.
@C4Component({
  container: "ShopApplication",
  tags: ["Service Layer"],
})
export class InventoryService {
  // Uses the supplied repository to read and change stock balances.
  constructor(
    private readonly repository:
      InventoryRepository,
  ) {}


  // Reads the balance and saves the remainder, or rejects without writing if stock is insufficient.
  @C4Operation()
  async reserveStock(
    sku: string,
    quantity: number,
  ): Promise<void> {
    const available =
      await this.repository.getStock(
        sku,
      );

    if (available < quantity) {
      throw new Error(
        `Insufficient stock for ${sku}. ` +
        `Requested ${quantity}, available ${available}.`,
      );
    }

    await this.repository.updateStock(
      sku,
      available - quantity,
    );
  }


  // Looks up the SKU in the repository and returns its available quantity.
  @C4Operation()
  async getStock(
    sku: string,
  ): Promise<number> {
    return await this.repository.getStock(
      sku,
    );
  }
}