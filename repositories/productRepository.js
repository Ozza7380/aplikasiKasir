import { readJSON, writeJSON } from "../utils/file.js";

const PATH = "./data/product.json";

export function findAll() {
    return readJSON(PATH);
}

export function saveAll(products) {
    writeJSON(PATH, products)
}

export function findById(id) {
    return findAll().find(p => p.id == id);
}