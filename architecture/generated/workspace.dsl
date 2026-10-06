workspace {
  model {
    softwaresystemPointofsalesystem = softwareSystem "PointOfSaleSystem" {
      tags "POS System"
      containerShopapplication = container "ShopApplication" {
        tags "Application"
        componentAuditlogger = component "AuditLogger" {
          tags "Utility"
        }
        componentHighfanoutcoordinator = component "HighFanoutCoordinator" {
          tags "Utility"
        }
        componentInventorydatabase = component "InventoryDatabase" {
          tags "Database"
          tags "Persistence Layer"
        }
        componentInventoryrepository = component "InventoryRepository" {
          tags "Persistence Layer"
        }
        componentInventoryservice = component "InventoryService" {
          tags "Service Layer"
        }
        componentLoyaltynotifier = component "LoyaltyNotifier" {
          tags "Utility"
        }
        componentPosui = component "PosUi" {
          tags "UI Layer"
        }
        componentReceiptprinter = component "ReceiptPrinter" {
          tags "Utility"
        }
        componentSalesdatabase = component "SalesDatabase" {
          tags "Database"
          tags "Persistence Layer"
        }
        componentSalesmetricspublisher = component "SalesMetricsPublisher" {
          tags "Utility"
        }
        componentSalesrepository = component "SalesRepository" {
          tags "Persistence Layer"
        }
        componentSalesservice = component "SalesService" {
          tags "Service Layer"
        }
        componentShopapi = component "ShopApi" {
          tags "API Layer"
        }
        componentStocksnapshotter = component "StockSnapshotter" {
          tags "Utility"
        }
      }
    }

    componentShopapi -> componentInventoryservice "getStock"
    componentShopapi -> componentInventoryservice "reserveStock"
    componentShopapi -> componentSalesservice "recordSale"
    componentInventoryrepository -> componentInventorydatabase "getStock"
    componentInventoryrepository -> componentInventorydatabase "updateStock"
    componentInventoryservice -> componentInventoryrepository "getStock"
    componentInventoryservice -> componentInventoryrepository "updateStock"
    componentSalesrepository -> componentSalesdatabase "save"
    componentSalesservice -> componentSalesrepository "save"
    componentPosui -> componentShopapi "checkout"
    componentPosui -> componentShopapi "getStock"
    componentHighfanoutcoordinator -> componentAuditlogger "writeAuditLog"
    componentHighfanoutcoordinator -> componentLoyaltynotifier "notifyCustomer"
    componentHighfanoutcoordinator -> componentReceiptprinter "printReceipt"
    componentHighfanoutcoordinator -> componentSalesmetricspublisher "publishMetrics"
    componentHighfanoutcoordinator -> componentStocksnapshotter "captureStockSnapshot"

    views {
      dynamic * {
        title "completes a sale" {
          componentPosui -> componentShopapi "checkout"
          componentShopapi -> componentInventoryservice "reserveStock"
          componentInventoryservice -> componentInventoryrepository "getStock"
          componentInventoryrepository -> componentInventorydatabase "getStock"
          componentInventoryservice -> componentInventoryrepository "updateStock"
          componentInventoryrepository -> componentInventorydatabase "updateStock"
          componentShopapi -> componentSalesservice "recordSale"
          componentSalesservice -> componentSalesrepository "save"
          componentSalesrepository -> componentSalesdatabase "save"
        }
      }
      dynamic * {
        title "reads stock through the normal application layers" {
          componentPosui -> componentShopapi "getStock"
          componentShopapi -> componentInventoryservice "getStock"
          componentInventoryservice -> componentInventoryrepository "getStock"
          componentInventoryrepository -> componentInventorydatabase "getStock"
        }
      }
      dynamic * {
        title "rejects a sale when stock is insufficient" {
          componentPosui -> componentShopapi "checkout"
          componentShopapi -> componentInventoryservice "reserveStock"
          componentInventoryservice -> componentInventoryrepository "getStock"
          componentInventoryrepository -> componentInventorydatabase "getStock"
        }
      }
      dynamic * {
        title "executes a component with excessive outgoing dependencies" {
          componentHighfanoutcoordinator -> componentReceiptprinter "printReceipt"
          componentHighfanoutcoordinator -> componentAuditlogger "writeAuditLog"
          componentHighfanoutcoordinator -> componentLoyaltynotifier "notifyCustomer"
          componentHighfanoutcoordinator -> componentStocksnapshotter "captureStockSnapshot"
          componentHighfanoutcoordinator -> componentSalesmetricspublisher "publishMetrics"
        }
      }
      styles {
        element "Database" {
          shape cylinder
        }
      }
    }
  }
}
