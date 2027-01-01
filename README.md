
# 📚 BookVerse – Online Book Store

A Full Stack Online Book Store developed as part of our internship project using HTML, CSS, JavaScript, Java Spring Boot and MySQL.

---

## 📖 Project Overview

BookVerse is a full stack web application designed to provide a simple and user-friendly online book shopping experience.

The application allows users to browse books, search and filter books by category, view book details, manage their shopping cart, place orders and view order history.

The backend is developed using Java Spring Boot with RESTful APIs, while MySQL is used for persistent data storage.

---

## 🎯 Project Objectives

- Develop a user-friendly online bookstore.
- Implement dynamic book search and category filtering.
- Provide shopping cart and order placement functionality.
- Develop RESTful APIs using Spring Boot.
- Integrate frontend, backend and MySQL database.
- Test and validate API functionality using Postman.
- Maintain persistent book and order information.

---

## ✨ Key Features

- Interactive homepage
- Dynamic book listings
- Book details
- Search functionality
- Category-based filtering
- Shopping cart management
- Quantity increment and decrement
- Automatic total price calculation
- Customer order placement
- Order confirmation
- Order history
- MySQL database integration
- RESTful API communication

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Java, Spring Boot |
| API | REST API, JSON |
| Database | MySQL |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Maven |
| API Testing | Postman |
| Database Tool | MySQL Workbench |
| Development Tool | Visual Studio Code |
| Version Control | Git and GitHub |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[User] --> B[Frontend - HTML CSS JavaScript]
    B -->|HTTP REST API| C[Spring Boot Controller]
    C --> D[Service Layer]
    D --> E[Repository Layer]
    E --> F[(MySQL Database)]
    F --> E
    E --> D
    D --> C
    C -->|JSON Response| B
```

The application follows a layered client-server architecture.

- Frontend handles user interaction.
- Controller handles HTTP requests.
- Service layer manages business logic.
- Repository layer handles database operations.
- MySQL stores book and order information.

---

## 📁 Project Folder Structure

```text
Bookverse/
│
├── frontend/
│   ├── bk.html
│   ├── bk1.css
│   └── bk11.js
│
├── bookverse-backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/bookverse/bookverse_backend/
│   │       │       ├── controller/
│   │       │       ├── dto/
│   │       │       ├── model/
│   │       │       ├── repository/
│   │       │       ├── service/
│   │       │       └── BookverseBackendApplication.java
│   │       └── resources/
│   │           └── application.properties
│   ├── pom.xml
│   └── mvnw.cmd
│
├── database/
│   └── bookstore.sql
│
├── screenshots/
│
└── README.md
```

The structure above represents the final Spring Boot implementation intended for publication.

---

## 🖥️ Frontend Modules

### Homepage

Provides an introduction to BookVerse and access to the book catalogue.

### Book Listings

Displays available books with their title, author, category, price and cover image.

### Book Details

Displays detailed information about an individual book.

### Search and Filtering

Allows users to search books and filter them by category.

### Shopping Cart

Allows users to add books, remove books, update quantities and calculate the total amount.

### Order Placement

Allows customers to enter their name and submit an order.

### Order History

Displays previously placed orders retrieved from the backend.

---

## ⚙️ Backend Modules

### Controller Layer

- BookController
- OrderController

Handles incoming REST API requests.

### Service Layer

- BookService
- OrderService

Manages application business logic.

### Repository Layer

- BookRepository
- OrderRepository
- OrderItemRepository

Handles database operations using Spring Data JPA.

### Model Layer

- Book
- Order
- OrderItem

Represents database entities.

### DTO Layer

- OrderRequest
- OrderItemRequest

Handles incoming order request data.

---

## 🗄️ Database Design

Database Name: `bookstore`

### Books Table

| Column | Description |
|---|---|
| id | Unique book identifier |
| title | Book title |
| author | Author name |
| category | Book category |
| price | Book price |
| image | Book cover image URL |
| description | Book description |

### Orders Table

| Column | Description |
|---|---|
| id | Unique order identifier |
| customer_name | Customer name |
| total | Total order amount |
| order_date | Date and time of order |

### Order Items Table

| Column | Description |
|---|---|
| id | Unique order item identifier |
| order_id | Associated order |
| book_id | Associated book |
| quantity | Number of books |
| price | Unit price |

### Entity Relationship Diagram

```mermaid
erDiagram
    BOOKS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--o{ ORDER_ITEMS : includes

    BOOKS {
        int id PK
        string title
        string author
        string category
        decimal price
        string image
        string description
    }

    ORDERS {
        int id PK
        string customer_name
        decimal total
        datetime order_date
    }

    ORDER_ITEMS {
        int id PK
        int order_id FK
        int book_id FK
        int quantity
        decimal price
    }
```

---

## 🔗 REST API Endpoints

Base URL:

`http://localhost:8001`

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | /books | Retrieve all books | 200 OK |
| GET | /books/{id} | Retrieve individual book details | 200 OK |
| POST | /orders | Place a new order | 201 Created |
| GET | /orders | Retrieve order history | 200 OK |

### Sample Order Request

```json
{
  "customer_name": "Demo Customer",
  "items": [
    {
      "book_id": 1,
      "quantity": 2
    }
  ]
}
```

### Sample API Response

```json
{
  "message": "Order placed successfully",
  "total": 798.00,
  "order_id": 6
}
```

---

## 🚀 Installation and Execution

### Prerequisites

- Java Development Kit compatible with the project
- MySQL Server
- MySQL Workbench
- Visual Studio Code
- Web Browser
- Postman (optional)

### Step 1 – Database Setup

1. Open MySQL Workbench.
2. Connect to the local MySQL server.
3. Open `database/bookstore.sql`.
4. Execute the SQL script.
5. Verify that the bookstore database and required tables are available.

### Step 2 – Backend Configuration

Open:

`bookverse-backend/src/main/resources/application.properties`

Configure the MySQL connection using your local database credentials.

Do not publish actual database passwords in the repository.

### Step 3 – Start Spring Boot

Open a terminal in the project root.

```cmd
cd bookverse-backend
mvnw.cmd spring-boot:run
```

The backend runs on:

`http://localhost:8001`

### Step 4 – Start Frontend

1. Open the frontend folder in VS Code.
2. Open `bk.html`.
3. Run using the Live Server extension or a local web server.
4. Ensure the Spring Boot backend is running.

The application can now communicate with the backend and MySQL database.

---

## 📸 Project Screenshots

### Homepage

![Homepage](screenshots/Homepage.png)

### Book Listings

![Book Listings](screenshots/Book%20Listings.png)

### Book Filtering

![Book Filtering](screenshots/Book%20Filtering.png)

### Shopping Cart

![Shopping Cart](screenshots/Shopping%20Cart.png)

### Order History

![Order History](screenshots/Order%20History.png)

---

## 🧪 Postman API Testing

All four documented API endpoints were successfully tested using Postman.

### GET – All Books

![GET Books](screenshots/Postman%20GET%20Books.png)

### GET – Book Details

![Book Details](screenshots/Postman%20Book%20Details.png)

### POST – Place Order

![POST Order](screenshots/Postman%20POST%20Order.png)

### GET – Order History

![GET Orders](screenshots/Postman%20GET%20Orders.png)

---

## 💾 MySQL Database Verification

Database verification confirms that book information and submitted order data are stored and retrieved successfully.

### Books Table

![MySQL Books](screenshots/MySQL%20Books.png)

### Orders Table

![MySQL Orders](screenshots/MySQL%20Orders.png)

### Order Items Table

![MySQL Order Items](screenshots/MySQL%20Order%20Items.png)

---

## 🌐 Deployment

### Local Execution

BookVerse runs as a full stack web application using
HTML, CSS, JavaScript, Java Spring Boot and MySQL.

The application has been successfully tested locally,
including REST API communication, book retrieval,
shopping cart, order placement and database storage.

### Deployment Information

The frontend can be hosted on a static hosting platform
such as Netlify.

Full online functionality requires a hosted Spring Boot
backend and MySQL database.

---

## 👥 Developed By

### Internship Project Team

| S.No | Team Member |
|---|---|
| 1 | Shri Vishnu Aravind R |
| 2 | Viswa |
| 3 | Sudarsanabalan |

---

## 🔮 Future Enhancements

- User registration and authentication
- Secure customer-specific order history
- Admin dashboard
- Online payment gateway integration
- Inventory management
- Wishlist functionality
- Book ratings and reviews
- Cloud backend and database deployment

---

## ⚠️ Disclaimer

BookVerse is developed for educational and internship purposes.

The current implementation is a demonstration application and does not process real payments. Authentication and customer-specific access control are not implemented.

Book cover images belong to their respective copyright holders.

---

## 📝 Conclusion

BookVerse demonstrates the practical implementation of full stack web development by integrating a dynamic frontend, Java Spring Boot REST APIs and a MySQL database.

The project provides hands-on experience in frontend development, backend architecture, database management, API testing and full stack integration.

---

**BookVerse – Discover. Explore. Read.**

Developed as a Full Stack Development Internship Project.

---

## 🌐 Live Deployment

**Live Website:** [BookVerse – Online Book Store](https://bookverse-online-book-store.netlify.app/)

**Hosting Platform:** Netlify

### Online Demo Mode

- Book browsing and search
- Category filtering
- Book details
- Shopping cart management
- Quantity and total price calculation

The online demo uses static JSON data.
Order placement and database-backed order history
require the local Spring Boot backend and MySQL database.

### Local Full Stack Mode

Supports REST APIs, order placement, order history
and persistent MySQL database storage.