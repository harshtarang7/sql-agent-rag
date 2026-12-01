import { db } from "./db";
import { productsTable, salesTable } from "./schema";

export async function seed(){
    console.log('seeding database');

    await db.insert(productsTable).values([
  {    name: "iPhone 15",category: "Electronics",price: 69999,stock: 25,  },
  {    name: "Samsung Galaxy S24",category: "Electronics",price: 74999,stock: 18,  },
  {    name: "MacBook Air M3",category: "Computers", price: 114999,stock: 12,  },
  {    name: "Dell XPS 13",category: "Computers",price: 99999.00,stock: 9,  },
  {    name: "Sony WH-1000XM5",category: "Accessories",price: 29999.00,stock: 45,  },
  {    name: "Apple AirPods Pro",category: "Accessories",price: 24999.00,stock: 32,  },
  {    name: "Nike Running Shoes",category: "Fashion",price: 5999.00,stock: 40,  },
  {    name: "Adidas Sneakers", category: "Fashion",price: 4499.00,stock: 35,  },
  {    name: "Samsung Smart TV",category: "Electronics",price: 4999.00,stock: 15  },
  {    name: "LG Refrigerator",category: "Home Appliances",price: 42999.00,stock: 11,  },
  {    name: "Philips Air Fryer",category: "Home Appliances",price: 7999.00,stock: 28,  },
  {    name: "Canon DSLR",category: "Photography", price: 65999.00,stock: 8,  },
  {    name: "GoPro Hero 12",category: "Photography",price: 35999.00,stock: 14,  },
  {    name: "Kindle Paperwhite", category: "Electronics",price: 13999.00,stock: 22,  },
  {    name: "JBL Bluetooth Speaker",category: "Accessories",price: 3999.00,stock: 50,  },
]);

await db.insert(salesTable).values([
  { product_id: 1, quantity: 2, total_amount: 139998, sale_date: "2026-01-05", customer_name: "Rahul Sharma", region: "North" },
  { product_id: 2, quantity: 1, total_amount: 74999, sale_date: "2026-01-08", customer_name: "Priya Singh", region: "West" },
  { product_id: 3, quantity: 1, total_amount: 114999, sale_date: "2026-01-12", customer_name: "Amit Verma", region: "South" },
  { product_id: 4, quantity: 2, total_amount: 199998, sale_date: "2026-01-15", customer_name: "Neha Gupta", region: "East" },
  { product_id: 5, quantity: 1, total_amount: 29999, sale_date: "2026-01-19", customer_name: "Vikram Patel", region: "North" },
  { product_id: 6, quantity: 3, total_amount: 74997, sale_date: "2026-01-22", customer_name: "Sneha Agarwal", region: "West" },
  { product_id: 7, quantity: 2, total_amount: 11998, sale_date: "2026-02-02", customer_name: "Rohit Jain", region: "South" },
  { product_id: 8, quantity: 4, total_amount: 17996, sale_date: "2026-02-05", customer_name: "Pooja Joshi", region: "Central" },
  { product_id: 9, quantity: 1, total_amount: 54999, sale_date: "2026-02-09", customer_name: "Karan Malhotra", region: "East" },
  { product_id: 10, quantity: 1, total_amount: 42999, sale_date: "2026-02-12", customer_name: "Ananya Mehta", region: "North" },
  { product_id: 11, quantity: 2, total_amount: 15998, sale_date: "2026-02-16", customer_name: "Arjun Reddy", region: "South" },
  { product_id: 12, quantity: 1, total_amount: 65999, sale_date: "2026-02-20", customer_name: "Simran Kaur", region: "West" },
  { product_id: 13, quantity: 2, total_amount: 71998, sale_date: "2026-03-03", customer_name: "Mohit Yadav", region: "Central" },
  { product_id: 14, quantity: 3, total_amount: 41997, sale_date: "2026-03-07", customer_name: "Riya Kapoor", region: "East" },
  { product_id: 15, quantity: 5, total_amount: 19995, sale_date: "2026-03-11", customer_name: "Aditya Shah", region: "North" },
  { product_id: 1, quantity: 1, total_amount: 69999, sale_date: "2026-03-15", customer_name: "Rahul Sharma", region: "North" },
  { product_id: 2, quantity: 2, total_amount: 149998, sale_date: "2026-03-19", customer_name: "Amit Verma", region: "West" },
  { product_id: 3, quantity: 2, total_amount: 229998, sale_date: "2026-03-23", customer_name: "Priya Singh", region: "South" },
  { product_id: 5, quantity: 3, total_amount: 89997, sale_date: "2026-04-02", customer_name: "Neha Gupta", region: "East" },
  { product_id: 7, quantity: 5, total_amount: 7495, sale_date: "2026-04-06", customer_name: "Vikram Patel", region: "Central" },
  { product_id: 9, quantity: 2, total_amount: 109998, sale_date: "2026-04-10", customer_name: "Sneha Agarwal", region: "North" },
  { product_id: 10, quantity: 2, total_amount: 85998, sale_date: "2026-04-14", customer_name: "Rohit Jain", region: "South" },
  { product_id: 11, quantity: 3, total_amount: 23997, sale_date: "2026-04-18", customer_name: "Pooja Joshi", region: "West" },
  { product_id: 12, quantity: 2, total_amount: 131998, sale_date: "2026-04-22", customer_name: "Karan Malhotra", region: "East" },
  { product_id: 13, quantity: 1, total_amount: 35999, sale_date: "2026-05-03", customer_name: "Ananya Mehta", region: "Central" },
  { product_id: 14, quantity: 2, total_amount: 27998, sale_date: "2026-05-08", customer_name: "Arjun Reddy", region: "North" },
  { product_id: 15, quantity: 3, total_amount: 11997, sale_date: "2026-05-12", customer_name: "Simran Kaur", region: "South" },
  { product_id: 1, quantity: 4, total_amount: 279996, sale_date: "2026-05-17", customer_name: "Mohit Yadav", region: "West" },
  { product_id: 4, quantity: 1, total_amount: 99999, sale_date: "2026-05-21", customer_name: "Riya Kapoor", region: "Central" },
  { product_id: 6, quantity: 2, total_amount: 49998, sale_date: "2026-05-25", customer_name: "Aditya Shah", region: "East" },
]);

console.log('seeded data..!!!')
}

seed()