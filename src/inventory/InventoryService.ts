import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  InventoryRepository,
} from "./InventoryRepository.js";


@C4Component({
  container: "ShopApplication",
  tags: ["Service Layer"],
})
export class InventoryService {
  constructor(
    private readonly repository:
      InventoryRepository,
  ) {}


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


  @C4Operation()
  async getStock(
    sku: string,
  ): Promise<number> {
    return await this.repository.getStock(
      sku,
    );
  }
}