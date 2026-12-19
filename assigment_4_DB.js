const mysql2 = require("mysql2/promise");
const express = require("express");
const e = require("express");
const app = express();

const pool = mysql2.createPool({
  host: "localhost",
  port: 3306,
  user: "root",
  database: "small_retail_store",
});

//create products
/*
app.use(express.json());
app.post("/user/product", async (req, res) => {
  try {
    const { ProductID, ProductName, Price, StockQuantity, SupplierID } = req.body;
    const insertLogic = "insert into products_table(ProductID,ProductName,Price,StockQuantity,SupplierID) values(?,?,?,?,?)";
    const result = await pool.execute(insertLogic, [ProductID, ProductName, Price, StockQuantity, SupplierID]);
    res.status(200).json("insert is success");
  } catch (err) {
    console.log(err);
  }
});
app.listen(3000, () => {
  console.log("server is running");
});
*/
//Retrieve all products
/*
app.use(express.json());
app.get("/user/get_product", async (req, res) => {
  try {
    const gettLogic = "select * from products_table";
    const [result] = await pool.execute(gettLogic);
    console.log(result);
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
  }
});
app.listen(3000, () => {
  console.log("server is running");
});
*/
//get product by id
/*
app.use(express.json());
app.get("/getProduct/:productID", async (req, res) => {
  try {
    const { productID } = req.params;
    const searchLogic = "select ProductName from products_table where productID=?";
    const result = await pool.execute(searchLogic, [productID]);
    if (result.length == 0) {
      res.status(404).send("id is not found");
      return;
    }
    const [product] = await pool.execute("select * from products_table where productID=?", [productID]);
    console.log(product);
    res.status(200).json(product);
  } catch (err) {
    console.log(err);
  }
});

app.listen(3000, () => {
  console.log("the server is running");
});
*/
//update product
/*
app.use(express.json());
app.patch("/user/updateProduct", async (req, res) => {
  try {
    const { id, productName, price } = req.body;
    const updateLogic = `update products_table set ProductName = ?, Price = ? where ProductID = ?`;
    const newProduct = await pool.execute(updateLogic, [productName, price, id]);
    console.log(newProduct);
    res.status(200).json("the update is done");
  } catch (err) {
    console.log(err);
  }
});

app.listen(3000, () => {
  console.log("the server is running");
});
*/
//delete product
/*
app.use(express.json());
app.delete("/user/deleteProduct", async (req, res) => {
  try {
    const { id } = req.body;
    const deleteLogic = "delete from products_table where productID=?";
    const deleterow = await pool.execute(deleteLogic, [id]);
    console.log(deleterow);
    res.status(200).json("the delete is done");
  } catch (err) {
    console.log(err);
  }
});

app.listen(3000, () => {
  console.log("the server is running");
});
*/
//create supplier
/*
app.use(express.json());
app.post("/supplier", async (req, res) => {
  try {
    const { id, name, number } = req.body;
    const insertLogic = "insert into suppliers_table(SupplierID,SupplierName,ContactNumber) values(?,?,?)";
    const [result] = await pool.execute(insertLogic, [id, name, number]);
    console.log(result);
    res.status(200).json("insert is success");
  } catch (err) {
    console.log(err);
  }
});
app.listen(3000, () => {
  console.log("server is running");
});
*/
//Retrieve all suppliers
/*
app.use(express.json());
app.get("/Retrieve_suppliers", async (req, res) => {
  try {
    const [result] = await pool.execute("select * from suppliers_table");
    console.log(result);
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
  }
});
app.listen(3000, () => {
  console.log("server is running");
});
*/
//Update supplier information
/*
app.use(express.json());
app.patch("/updateSupllier", async (req, res) => {
  try {
    const { id, Name, number } = req.body;
    const updateLogic = `update suppliers_table set SupplierName = ?, ContactNumber = ? where SupplierID = ?`;
    const newProduct = await pool.execute(updateLogic, [Name, number, id]);
    console.log(newProduct);
    res.status(200).json("the update is done");
  } catch (err) {
    console.log(err);
  }
});

app.listen(3000, () => {
  console.log("the server is running");
});
*/
//Delete a supplier
/*
app.use(express.json());
app.delete("/deleteSupllier", async (req, res) => {
  try {
    const { id } = req.body;
    const deleteLogic = "delete from suppliers_table where SupplierId=?";
    const deleterow = await pool.execute(deleteLogic, [id]);
    console.log(deleterow);
    res.status(200).json("the delete is done");
  } catch (err) {
    console.log(err);
  }
});

app.listen(3000, () => {
  console.log("the server is running");
});
*/
//Record a sale
/*
app.use(express.json());
app.post("/recordSale", async (req, res) => {
  try {
    const { sId, pId, quanSold, Date } = req.body;
    const insertLogic = "insert into sales_table(SaleID,ProductID,QuantitySold,SaleDate) values(?,?,?,?)";
    const [result] = await pool.execute(insertLogic, [sId, pId, quanSold, Date]);
    res.status(200).json("insert is success");
    console.log(result);
  } catch (err) {
    console.log(err);
  }
});
app.listen(3000, () => {
  console.log("server is running");
});
*/
//Retrieve all sales
/*
app.use(express.json());
app.get("/Retrieve_sales", async (req, res) => {
  try {
    const [result] = await pool.execute("select * from sales_table");
    console.log(result);
    res.status(200).json(result);
  } catch (err) {
    console.log(err);
  }
});
app.listen(3000, () => {
  console.log("server is running");
});
*/
//Retrieve sales for a specific product.
/*
app.use(express.json());
app.get("/Retrieve_sales_product/:pid", async (req, res) => {
  try {
    const { pid } = req.params;
    console.log(pid);
    const searchLogic = "select * from sales_table where productId =?";
    const result = await pool.execute(searchLogic, [pid]);
    console.log({ result });
    const [saleRow] = await pool.execute(searchLogic, [pid]);
    res.status(200).json(saleRow);
  } catch (err) {
    console.log(err);
  }
});
app.listen(3000, () => {
  console.log("server is running");
});
*/
//Add a Category column to the Products table
/*
async function addColumn() {
  await pool.execute("alter table products_table add column category varchar(50)");
}
addColumn();
*/
//Remove the Category column.
/*
async function removeColumn() {
  await pool.execute("alter table products_table drop column category");
}
removeColumn();
*/
//Change ContactNumber to VARCHAR(15).
/*
async function changesupplierNum() {
  await pool.execute("alter table suppliers_table modify column ContactNumber varchar(15)");
}
changesupplierNum();
*/
//Add a NOT NULL constraint to ProductName.
/*
async function AddNotNull() {
  await pool.execute("alter table products_table alter column ProductName set not null");
}
AddNotNull();
*/
//Add a supplier with the name 'FreshFoods' and contact number '01001234567'.
/*
async function addSupplier() {
  await pool.execute("insert into suppliers_table(SupplierName,ContactNumber) values('FreshFoods',01001234567)");
}
addSupplier();
*/
//Insert the following three products, all provided by 'FreshFoods':
/*
async function addmilk() {
  await pool.execute("insert into products_table(ProductName,Price,StockQuantity,SupplierId) values('Milk',15.00,50,21)");
}
async function addBread() {
  await pool.execute("insert into products_table(ProductName,Price,StockQuantity,SupplierId) values('Bread',10.00,30,21)");
}
async function addEggs() {
  await pool.execute("insert into products_table(ProductName,Price,StockQuantity,SupplierId) values('Eggs',20.00,40,21)");
}
// addmilk();
// addBread();
// addEggs();
async function addMilkInSales() {
  await pool.execute("insert into sales_table(ProductId,QuantitySold,SaleDate) values(45,2,'2025-05-20')");
}
addMilkInSales();
*/
//Create an API endpoint to update the price of 'Bread' to 25.00
/*
async function updatePriceBread() {
  await pool.execute("update products_table set Price=25 where ProductID=47");
}
updatePriceBread();
*/
//Create an API endpoint to delete the product 'Eggs'
/*
async function deleteEgg() {
  await pool.execute("delete from products_table where ProductID=46");
}
deleteEgg();
*/
//Create a reporting endpoint to retrieve the total quantity sold for each product using SQL aggregate functions
/*
async function retrieve_total_quaSold() {
  const result = await pool.execute("SELECT ProductID, SUM(QuantitySold) FROM sales_table GROUP BY ProductID");
  console.log(result);
}
retrieve_total_quaSold();
*/
//Create a reporting endpoint to retrieve the product with the highest stock quantity
/*
async function retrieve_higest_stockquant() {
  const result = await pool.execute("SELECT ProductName, SUM(StockQuantity) FROM Products_table GROUP BY ProductName");
  console.log(result);
}
retrieve_higest_stockquant();
*/
//Create a reporting endpoint to retrieve suppliers whose names start with 'F
/*
async function startWith() {
  const result = await pool.execute("select * from suppliers_table where SupplierName like'f%' ");
  console.log(result);
}
startWith();
*/
//Create a reporting endpoint to retrieve all sales
/*
async function retrieve_sales() {
  const [result] = await pool.execute("select * from sales_table");
  console.log(result);
}
retrieve_sales();
*/
//14. Create a SQL script or secure administrative endpoint to create a MySQL user named store_manager and grant the
/*
`CREATE USER 'store_manager'@'localhost' IDENTIFIED BY 'password123';
GRANT SELECT, INSERT, UPDATE
ON small_retail_store.*
TO 'store_manager'@'localhost;`
*/
//Revoke the UPDATE permission from “store_manager
/*
`
REVOKE UPDATE
ON small_retail_store.*
FROM 'store_manager'@'localhost'`
*/
//. Grant DELETE permission to “store_manager” only on the Sales table
/*
`
GRANT DELETE
ON small_retail_store.sales_table
TO 'store_manager'@'localhost';
`
*/
