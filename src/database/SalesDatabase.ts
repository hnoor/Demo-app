import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";


export interface SaleRecord {
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}


// Keeps an in-memory history of sales in the order they were saved.
@C4Component({
  container: "ShopApplication",
  tags: [
    "Database",
    "Persistence Layer",
  ],
})
export class SalesDatabase {
  private readonly sales: SaleRecord[] = [];


  // Appends the sale record to the history so subsequent reads include it.
  @C4Operation()
  async save(
    sale: SaleRecord,
  ): Promise<void> {
    this.sales.push(sale);
  }


  // Returns a shallow copy of the sales array in insertion order.
  all(): SaleRecord[] {
    return [...this.sales];
  }
}