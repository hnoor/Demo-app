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
  reserveStock(
    sku: string,
    quantity: number,
  ): void {
    const available =
      this.repository.getStock(
        sku,
      );

    if (available < quantity) {
      throw new Error(
        `Insufficient stock for ${sku}. ` +
        `Requested ${quantity}, available ${available}.`,
      );
    }

    this.repository.updateStock(
      sku,
      available - quantity,
    );
  }


  @C4Operation()
  getStock(
    sku: string,
  ): number {
    return this.repository.getStock(
      sku,
    );
  }
}