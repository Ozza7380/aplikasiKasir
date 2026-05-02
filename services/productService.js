import * as repo from "../repositories/productRepository.js";
//import * as "nama" = semua yang diimport dapat dipanggil sesuai dengan nama
export function getProduct() {
    return repo.findAll();
}

export function addProduct({ name, price, stock }) {
    if (!name || price <= 0 || stock < 0) {
        throw new Error("Input tidak valid")
    }

    const products = repo.findAll()

    const newProduct = {
        id: Date.now(),
        name,
        price,
        stock
    };
    products.push(newProduct)
    repo.saveAll(products)
    return newProduct
}

export function updateStock({ id, qty }) {
    const products = repo.findAll
    const product = products.find(p => p.id == id);

    if (!product)
        throw new Error("Produk tidak diteukan");

    product.stock += qty // ini sama dengan = "product.stock = product.stock + qty"
    repo.saveAll(products)

    return product
}