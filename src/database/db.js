import Dexie from "dexie";

const db = new Dexie("TracklyDb");

db.version(1).stores({
    purchases:`
    ++id,
    name,
    category,
    brand,
    purchaseDate,
    warrantyExpiry,
    price
    `
})

export default db