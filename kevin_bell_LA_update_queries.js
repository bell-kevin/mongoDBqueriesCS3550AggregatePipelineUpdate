/* Update1: change the uom (unit of measurement) to cm and Status to A for paper item. /
db.inventory.updateOne({ item: "paper" }, { $set: { "size.uom": "cm", status: "P" } })

/ Update2: change the uom (unit of measurement) to in and Status to p for all items with quantity less than 50. */
db.inventory.updateMany({ "qty": { $lt: 50 } }, { $set: { "size.uom": "in", status: "P" } })
