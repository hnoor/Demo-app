import {
  C4Operation,
  C4SoftwareSystem,
} from "@oselvar/c4";

import {
  InventoryService,
} from "../inventory/InventoryService.js";


@C4SoftwareSystem({
  tags: ["External"],
})
export class SupplierPortal {
  constructor(
    private readonly inventoryService:
      InventoryService,
  ) {}


  /**
   * Deliberate external-boundary violation.
   *
   * External -> Service Layer
   *
   * External systems should enter through
   * the API layer.
   *
   * Expected governance rule: ARCH-007
   */
  @C4Operation()
  async lookupStock(
    sku: string,
  ): Promise<number> {
    return await this.inventoryService.getStock(
      sku,
    );
  }
}