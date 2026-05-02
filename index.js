import { ask, closeInput } from "./utils/input.js";

import { 
    handleAddProduct,
    handleUpdateStock,
    handleUpdatePrice,
    handleListProducts
 } from "./contollers/productController.js";

 import { 
    handleTransaction,
    handleReport
  } from "./contollers/transactionController.js";

  async function main() {
    console.log(`
        === KASIR CLI ===
        1. Tambah Produk
        2. Update Stock
        3. Update Harga
        4. List Produk
        5. Transaksi
        6. Laporan
        0. Exit
    `)

    const choice = await ask("Pilih: ")

    switch (choice) {
        case "1": await handleAddProduct(); break;
        case "2": await handleUpdateStock(); break;
        case "3": await handleUpdatePrice(); break;
        case "4": handleListProducts(); break;
        case "5": await handleTransaction(); break;
        case "6": await handleReport(); break;
        case "0": await closeInput(); return;
        default: console.log("Invalid");
    }

    console.log("\n")
    await main() //loop
  }

  main()