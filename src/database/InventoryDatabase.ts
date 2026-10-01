import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";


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


  seedStock(
    sku: string,
    quantity: number,
  ): void {
    this.stock.set(
      sku,
      quantity,
    );
  }


  @C4Operation()
  async getStock(
    sku: string,
  ): Promise<number> {
    return this.stock.get(sku) ?? 0;
  }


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