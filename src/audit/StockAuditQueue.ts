import { C4Component, C4Operation } from "@oselvar/c4";

import { InventoryRepository } from "../inventory/InventoryRepository.js";

@C4Component({
  container: "ShopApplication",
  tags: ["Messaging"],
})
export class StockAuditQueue {
  constructor(private readonly repository: InventoryRepository) {}

  @C4Operation()
  async auditStock(sku: string): Promise<number> {
    return await this.repository.getStock(sku);
  }
}
