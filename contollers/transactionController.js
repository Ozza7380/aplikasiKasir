import * as service from "../services/transactionService.js";
import { ask } from "../utils/input";

export async function handleAddTransaction() {
    try {
        const raw = await ask("Format (id,qty;id,qty): ")

        const item = raw.split(";").map(str => {
            const [id, qty] = str.split(",");
            return { id: Number(id), qty: Number(qty) }
        })

        const trx = service.createTransaction(items)
        console.log("Transaksi:", trx)
    } catch (err) {
        console.log("Eror:", err.message)
    }
}

export async function handleReport() {
    const month = Number(await ask("Bulan: "))
    const data = service.getMonthlyReport(month)

    console.log(data)
}