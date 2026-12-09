import {
  C4Component,
  C4Operation,
} from "@oselvar/c4";

import {
  SaleRecord,
  SalesDatabase,
} from "../database/SalesDatabase.js";


// Provides the sales service with a single entry point for storing sale records.
@C4Component({
  container: "ShopApplication",
  tags: ["Persistence Layer"],
})
export class SalesRepository {
  // Uses the supplied sales database as the destination for sale records.
  constructor(
    private readonly database:
      SalesDatabase,
  ) {}


  // Passes the record unchanged to the database and waits for the write to finish.
  @C4Operation()
  async save(
    sale: SaleRecord,
  ): Promise<void> {
    await this.database.save(
      sale,
    );
  }
}