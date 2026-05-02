import { readJSON, writeJSON } from "../utils/file.js";

const PATH = "./data/transactions.json";

export function findAll() {
    readJSON(PATH);
}

export function saveAll(transactions) {
    writeJSON(PATH, transactions);
}