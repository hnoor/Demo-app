import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  SalesRepository,
} from "./SalesRepository.js";


@C4Component({
  container: "ShopApplication",
  tags: ["Service Layer"],
})
export class SalesService {
  constructor(
    private readonly repository:
      SalesRepository,
  ) {}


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