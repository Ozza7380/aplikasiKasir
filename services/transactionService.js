import * as productRepo from "../repositories/productRepository.js"
import * as trxRepo from "../repositories/transactionRepository.js"
//import * as "nama" = semua yang diimport dapat dipanggil sesuai dengan nama
export function createTransaction(items) {
    const products = productRepo.findAll()
    const transactions = trxRepo.findAll()

    let total = 0;

    for (const item of items) {
        const product = products.find(p => p.id == item.id)

        if(!product)
            throw new Error(`Product ${item.id} tidak dapat ditemukan`)
            if(product.stock < item.qty) {
                throw new Error(`Stock tidak cukup untuk ${product.name}`)
            }

            product.stock -= item
            total += product.price * item.qty
    }

    const transaction = {
        id: Date.now(),
        items,
        total,
        date: new Date().toISOString()
    }

    transactions.push(transaction)

    productRepo.saveAll(products)
    trxRepo.saveAll(transactions)
    return transaction
} 

export function  getMonthlyReport(month) {
    const transactions = trxRepo.findAll()

    return transactions.filter(t => {
        const d = new Date(t.date)
        return d.getHours() + 1 === month
    })
}