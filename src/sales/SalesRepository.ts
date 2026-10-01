import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  SaleRecord,
  SalesDatabase,
} from "../database/SalesDatabase.js";


@C4Component({
  container: "ShopApplication",
  tags: ["Persistence Layer"],
})
export class SalesRepository {
  constructor(
    private readonly database:
      SalesDatabase,
  ) {}


  @C4Operation()
  async save(
    sale: SaleRecord,
  ): Promise<void> {
    await this.database.save(
      sale,
    );
  }
}