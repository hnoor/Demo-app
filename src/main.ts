import {
  globalC4ModelBuilder,
} from "@oselvar/c4";

import {
  createApplication,
} from "./bootstrap.js";


const app =
  createApplication();


globalC4ModelBuilder.startCallchain(
  "Demo Shop POS",
);


app.inventoryDatabase.seedStock(
  "MILK-001",
  20,
);

app.inventoryDatabase.seedStock(
  "BREAD-001",
  10,
);


console.log(
  "=== Demo Shop POS ===",
);

console.log(
  "Milk stock before sale:",
  await app.ui.getStock(
    "MILK-001",
  ),
);


await app.ui.checkout(
  "MILK-001",
  2,
  25,
);


console.log(
  "Milk stock after sale:",
  await app.ui.getStock(
    "MILK-001",
  ),
);

console.log(
  "Recorded sales:",
  app.salesDatabase.all(),
);