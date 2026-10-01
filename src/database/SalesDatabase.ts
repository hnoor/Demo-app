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


@C4Component({
  container: "ShopApplication",
  tags: [
    "Database",
    "Persistence Layer",
  ],
})
export class SalesDatabase {
  private readonly sales: SaleRecord[] = [];


  @C4Operation()
  async save(
    sale: SaleRecord,
  ): Promise<void> {
    this.sales.push(sale);
  }


  all(): SaleRecord[] {
    return [...this.sales];
  }
}