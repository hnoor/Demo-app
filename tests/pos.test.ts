import {
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";

import {
  createApplication,
  DemoApplication,
} from "../src/bootstrap.js";


describe(
  "Demo POS application",
  () => {
    let app: DemoApplication;


    beforeEach(() => {
      app =
        createApplication();

      app.inventoryDatabase.seedStock(
        "MILK-001",
        20,
      );

      app.inventoryDatabase.seedStock(
        "BREAD-001",
        10,
      );
    });


    it(
      "completes a sale",
      async () => {
        await app.ui.checkout(
          "MILK-001",
          2,
          25,
        );

        expect(
          await app.inventoryDatabase.getStock(
            "MILK-001",
          ),
        ).toBe(18);

        expect(
          app.salesDatabase.all(),
        ).toHaveLength(1);

        expect(
          app.salesDatabase.all()[0],
        ).toEqual({
          sku: "MILK-001",
          quantity: 2,
          unitPrice: 25,
          total: 50,
        });
      },
    );


    it(
      "reads stock through the normal application layers",
      async () => {
        expect(
          await app.ui.getStock(
            "BREAD-001",
          ),
        ).toBe(10);
      },
    );


    it(
      "rejects a sale when stock is insufficient",
      async () => {
        await expect(
          app.ui.checkout(
            "MILK-001",
            50,
            25,
          ),
        ).rejects.toThrow(
          "Insufficient stock",
        );

        expect(
          app.salesDatabase.all(),
        ).toHaveLength(0);

        expect(
          await app.inventoryDatabase.getStock(
            "MILK-001",
          ),
        ).toBe(20);
      },
    );

    it(
      "demonstrates direct circular service coupling",
      async () => {
        const promotionalPrice =
          await app.pricingService
            .calculatePromotionalPrice(
              "MILK-001",
              100,
            );

        expect(
          promotionalPrice,
        ).toBe(90);


        const previewPrice =
          await app.promotionService
            .previewPromotion(
              "MILK-001",
              100,
            );

        expect(
          previewPrice,
        ).toBe(90);
      },
    );
  },
);