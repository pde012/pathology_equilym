# Pathology Mini-Module

A full-stack Pathology Lab Management system built with **Spring Boot**, **JPA (Hibernate)**, **Angular 17**, and **MySQL**.

---

## 📁 Project Structure

```
pathology_equilym/
├── backend/                  # Spring Boot application
│   ├── src/main/java/com/pathology/
│   │   ├── PathologyApplication.java
│   │   ├── config/           # CORS config
│   │   ├── entity/           # JPA entities
│   │   ├── repository/       # Spring Data JPA repos
│   │   ├── service/          # Business logic
│   │   ├── controller/       # REST controllers
│   │   ├── dto/              # Data Transfer Objects
│   │   └── exception/        # Global exception handler
│   └── src/main/resources/
│       └── application.properties
├── frontend/                 # Angular 17 application
│   └── src/app/
│       ├── components/
│       │   ├── test-master/  # Screen 1
│       │   ├── test-order/   # Screen 2
│       │   └── result-entry/ # Screen 3
│       ├── models/
│       └── services/
└── README.md
```

---

## ✅ Features

### 1. Test Master (Screen 1)
- Add a pathology test with: name, code, sample type, normal range, price
- View all tests in a table
- Search tests by name (live search)

### 2. Test Order / Lab Request (Screen 2)
- Create a test order: patient name, phone, selected test, auto order date
- Auto-generate unique order number (format: `ORD-YYYYMMDD-0001`)
- View today's orders / all orders (toggle)

### 3. Result Entry (Screen 3)
- Select a pending order and enter: result value, technician notes
- Mark order as **Completed** automatically
- View all completed results
- **Download PDF Report** for any completed result

---

## ⚙️ Prerequisites

| Tool | Version |
|------|---------|
| Java | 17+ |
| Maven | 3.8+ |
| MySQL | 8.0+ |
| Node.js | 18+ |
| npm | 9+ |
| Angular CLI | 17+ |

---

## 🚀 Setup Instructions

### Step 1 — MySQL Setup

```sql
-- MySQL will auto-create the database on first run, but you can pre-create it:
CREATE DATABASE IF NOT EXISTS pathology_db;
```

Make sure MySQL is running on **localhost:3306** with user `root` and password `root`.
> To use different credentials, edit `backend/src/main/resources/application.properties`.

---

### Step 2 — Run the Backend (Spring Boot)

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Backend starts at: **http://localhost:8080**

> Tables are auto-created by Hibernate (`spring.jpa.hibernate.ddl-auto=update`)

---

### Step 3 — Run the Frontend (Angular)

```bash
cd frontend
npm install
npx ng serve
```

Frontend starts at: **http://localhost:4200**

> If `ng` is not globally installed, use `npx ng serve` or install it:
> ```bash
> npm install -g @angular/cli
> ng serve
> ```

---

## 🔗 API Endpoints

### Test Master
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/tests` | Create a test |
| GET | `/api/tests` | List all tests |
| GET | `/api/tests/search?name=CBC` | Search by name |
| GET | `/api/tests/{id}` | Get test by ID |

### Test Orders
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/orders` | Create an order |
| GET | `/api/orders` | All orders |
| GET | `/api/orders/today` | Today's orders |
| GET | `/api/orders/{id}` | Get order by ID |

### Results
| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/results` | Enter result |
| GET | `/api/results/order/{orderId}` | Result for an order |
| GET | `/api/results/completed` | All completed results |

### PDF Report
| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/report/pdf/{orderId}` | Download PDF report |

---

## 🗄️ Database Schema

### `test_master`
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT (PK) | Auto-increment |
| test_name | VARCHAR | Required |
| test_code | VARCHAR | Unique |
| sample_type | VARCHAR | e.g. Blood, Urine |
| normal_range | VARCHAR | Optional |
| price | DECIMAL(10,2) | Required |

### `test_order`
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT (PK) | Auto-increment |
| order_number | VARCHAR | Unique, auto-generated |
| patient_name | VARCHAR | Required |
| phone | VARCHAR | Required |
| test_id | BIGINT (FK) | References test_master |
| order_date | DATE | Auto-set to today |
| status | ENUM | PENDING / COMPLETED |

### `test_result`
| Column | Type | Notes |
|--------|------|-------|
| id | BIGINT (PK) | Auto-increment |
| order_id | BIGINT (FK) | References test_order |
| result_value | VARCHAR | Required |
| technician_notes | TEXT | Optional |
| status | ENUM | COMPLETED |
| entered_at | DATETIME | Auto-set |

---

## 🧪 Sample Data (Optional)

You can test with this curl sequence:

```bash
# 1. Create a test
curl -X POST http://localhost:8080/api/tests \
  -H "Content-Type: application/json" \
  -d '{"testName":"Complete Blood Count","testCode":"CBC","sampleType":"Blood","normalRange":"4.5-11.0 × 10³/μL","price":250}'

# 2. Create an order (replace testId with actual ID from above)
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{"patientName":"Rajesh Kumar","phone":"9876543210","testId":1}'

# 3. Enter result (replace orderId with actual ID)
curl -X POST http://localhost:8080/api/results \
  -H "Content-Type: application/json" \
  -d '{"orderId":1,"resultValue":"7.2 × 10³/μL","technicianNotes":"Normal range"}'
```

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 3.2, Spring Data JPA, Spring Validation |
| Database | MySQL 8 (Hibernate auto-schema) |
| PDF Generation | iText 5.5.13 |
| Frontend | Angular 17 (Standalone Components) |
| HTTP | Angular HttpClient |
| Forms | Angular Template-Driven Forms |
| Styling | Custom CSS (no external UI lib) |

---

## 📋 Functional Flow

```
Test Master → Test Order → Result Entry → PDF Report
     ↓              ↓             ↓
  Add Tests    Book Test     Enter Value
  List/Search  Auto OrderNo  Technician Notes
               Today View    Mark Completed
                             Download PDF
```

---

## 💡 Notes for Assessment

- **Order Number** auto-generated as `ORD-YYYYMMDD-NNNN`
- **Status flow**: `PENDING → COMPLETED` (triggered on result entry)
- **PDF** generated server-side using iText with patient + result data
- CORS configured for `localhost:4200`
- Global exception handler returns structured JSON errors
- Validation on both frontend (Angular forms) and backend (Bean Validation)
