# Shop Dashboard App - Testing Instructions

This document provides step-by-step instructions for testing the Shop Dashboard application.

---

## 1. Overview

The Shop Dashboard app allows shop owners to manage products, record sales, and view analytics.  
**Frontend:** React.js + Redux + Recharts  
**Backend:** Next.js  
**Database:** SQLite  
**RESTful APIs:** For managing shops, products, sales, and analytics

---

## 2. Setup

1. Extract the zip file to a folder.
2. Open a terminal in the project folder.
3. Install dependencies:

4.npm install

---

## 3. Login

On the login page, enter a shop name present in the database for testing (Home Goods).

Click Login.

If the shop exists:

You will be redirected to the Dashboard.

Shop ID and name are stored in localStorage.

If the shop does not exist:

An error message "Shop not found" will appear.

note . in console you can se all the shops you can use to login.

## 4. Dashboard Testing
Products

View the list of existing products.

Add a new product:

Enter a product name and price.

Click Add Product.

The new product should appear in the list.

Each product in the list is clickable, linking to its details.

Record Sales

Select a product from the dropdown.

Enter the quantity sold.

Click Record Sale.

Confirm the sale appears in the Sales History section.

Navigation

Use the Navbar links to navigate between:

Dashboard

Sales Analytics

Price Analytics

Click Logout to clear session data and return to the login page.

## 5. Sales Analytics

Navigate to Sales Analytics page.

Select a product from the dropdown.

The line chart displays sales over time:

X-axis: Date

Y-axis: Units sold

The Total Units Sold summary shows cumulative units for the selected product.

## 6. Price Analytics

Navigate to Price Analytics page.

Confirm that the chart shows average revenue vs price for all products of the shop.

## 7. Testing Notes

Refreshing the page retains shop info using localStorage.

Ensure the SQLite database has the following tables:

shop

product

variant

orders

API Endpoints:

/api/shops

/api/products

/api/addProduct

/api/addSale

/api/getSales

/api/price-analytics

Any issues with charts or missing data may indicate database inconsistency.

For testing purposes, use the browser console to inspect API responses if needed.