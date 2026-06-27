# Inventory Management System API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication

### Register User
```
POST /api/auth/register
```
**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "User Name"
}
```
**Response:**
```json
{
  "message": "User created successfully",
  "token": "jwt_token",
  "user": { "id": 1, "email": "user@example.com", "name": "User Name", "role": "USER" }
}
```

### Login
```
POST /api/auth/login
```
**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt_token",
  "user": { "id": 1, "email": "user@example.com", "name": "User Name", "role": "USER" }
}
```

### Get Profile
```
GET /api/auth/profile
```
**Headers:** `Authorization: Bearer jwt_token`

## Products

### Get All Products
```
GET /api/products
```
**Headers:** `Authorization: Bearer jwt_token`

### Get Product by ID
```
GET /api/products/:id
```
**Headers:** `Authorization: Bearer jwt_token`

### Create Product
```
POST /api/products
```
**Headers:** `Authorization: Bearer jwt_token`
**Body:**
```json
{
  "name": "Product Name",
  "sku": "PROD-001",
  "description": "Product Description",
  "price": 29.99,
  "stock": 100
}
```

### Update Product
```
PUT /api/products/:id
```
**Headers:** `Authorization: Bearer jwt_token`

### Delete Product
```
DELETE /api/products/:id
```
**Headers:** `Authorization: Bearer jwt_token`

## Stock

### Add Stock
```
POST /api/stock/add
```
**Headers:** `Authorization: Bearer jwt_token`
**Body:**
```json
{
  "productId": 1,
  "quantity": 50,
  "note": "Restocking"
}
```

### Adjust Stock
```
POST /api/stock/adjust
```
**Headers:** `Authorization: Bearer jwt_token`
**Body:**
```json
{
  "productId": 1,
  "quantity": -10,
  "note": "Stock adjustment"
}
```

### Get Stock History
```
GET /api/stock/history
```
**Headers:** `Authorization: Bearer jwt_token`
**Query Params:** `productId` (optional)

## Orders

### Get All Orders
```
GET /api/orders
```
**Headers:** `Authorization: Bearer jwt_token`

### Get Order by ID
```
GET /api/orders/:id
```
**Headers:** `Authorization: Bearer jwt_token`

### Create Order
```
POST /api/orders
```
**Headers:** `Authorization: Bearer jwt_token`
**Body:**
```json
{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 2, "quantity": 1 }
  ]
}
```

### Cancel Order
```
POST /api/orders/:id/cancel
```
**Headers:** `Authorization: Bearer jwt_token`

### Update Order Status
```
PATCH /api/orders/:id/status
```
**Headers:** `Authorization: Bearer jwt_token`
**Body:**
```json
{ "status": "CONFIRMED" }
```

## Dashboard

### Get Dashboard Stats
```
GET /api/dashboard/stats
```
**Headers:** `Authorization: Bearer jwt_token`
**Response:**
```json
{
  "totalProducts": 10,
  "totalOrders": 25,
  "totalUsers": 5,
  "lowStockProducts": [...],
  "recentOrders": [...],
  "totalStockUnits": 500,
  "totalRevenue": 1250.50
}
```