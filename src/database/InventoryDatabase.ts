import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";


// Stores the current stock balance for each SKU in memory.
@C4Component({
  container: "ShopApplication",
  tags: [
    "Database",
    "Persistence Layer",
  ],
})
export class InventoryDatabase {
  private readonly stock =
    new Map<string, number>();


  // Sets the starting balance in the stock map, replacing any previous quantity.
  seedStock(
    sku: string,
    quantity: number,
  ): void {
    this.stock.set(
      sku,
      quantity,
    );
  }


  // Reads the stock map and returns zero when the SKU has no entry.
  @C4Operation()
  async getStock(
    sku: string,
  ): Promise<number> {
    return this.stock.get(sku) ?? 0;
  }


  // Sets the map entry to the new balance, creating the SKU if necessary.
  @C4Operation()
  async updateStock(
    sku: string,
    quantity: number,
  ): Promise<void> {
    this.stock.set(
      sku,
      quantity,
    );
  }
}