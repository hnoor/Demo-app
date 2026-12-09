import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  SalesRepository,
} from "./SalesRepository.js";


// Turns checkout details into priced sale records for storage.
@C4Component({
  container: "ShopApplication",
  tags: ["Service Layer"],
})
export class SalesService {
  // Uses the supplied repository to store completed sale records.
  constructor(
    private readonly repository:
      SalesRepository,
  ) {}


  // Multiplies quantity by unit price and saves the sale details and calculated total.
  @C4Operation()
  async recordSale(
    sku: string,
    quantity: number,
    unitPrice: number,
  ): Promise<void> {
    await this.repository.save({
      sku,
      quantity,
      unitPrice,
      total:
        quantity * unitPrice,
    });
  }
}