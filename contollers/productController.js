import { ask } from "../utils/input.js";
import * as service from "../services/productService.js"

export async function handleAddProduct() {
    try {
        const name = await ask("Nama: ")
        const price = Number(await ask("Harga: "))
        const stock = Number(await ask("Stock: "))

        const result = service.addProduct({ name, price, stock })

        console.log("Berhasil:", result);
    } catch (err) {
        console.log("Eror:", err.message);
    }
}
export async function handleUpdateStock() {
    try {
        const id = await ask("ID: ")
        const qty = Number(await ask("Qty: "))

        const result = service.updateStock({ id, qty })
        console.log("Updated:", result)
    } catch (err) {
        console.log(err.message)
    }
}

export async function handleUpdatePrice() {
    try {
        const id = await ask("ID: ")
        const price = Number(await ask("Harga baru: "))

        const result = service.updatePrice({ id, price })
        console.log("Updated:", result)
    } catch (err) {
        console.log(err.message)
    }
}

export function handleListProducts() {
    console.table(service.getProduct())
}