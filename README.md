# Internship Management System - Complete Documentation

## 📋 Overview
A full-stack web application built with Node.js, Express, MongoDB, and vanilla JavaScript for managing internship records with complete CRUD operations.

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Postman (for API testing)
- Git

### Installation

1. **Navigate to project directory**
   ```bash
   cd c:\Users\m9963\EXAM INTERN
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure MongoDB Connection**
   - Edit `.env` file and set your MongoDB URI
   - Default: `mongodb://localhost:27017/internship-db`

4. **Start the server**
   ```bash
   npm start
   ```
   or for development with hot-reload:
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Main Page: http://localhost:5000
   - Add Internship: http://localhost:5000 (default)
   - Manage Internships: http://localhost:5000/manage

---

## 📁 Project Structure

```
EXAM INTERN/
├── server.js                          # Main Express server
├── package.json                       # Project dependencies
├── .env                              # Environment variables
├── models/
│   └── Internship.js                 # MongoDB schema & model
├── routes/
│   └── internships.js                # API endpoints
├── public/
│   ├── index.html                    # Add internship page
│   ├── manage.html                   # Manage internships page
│   ├── styles.css                    # Global styling
│   ├── addInternship.js              # Add page logic
│   └── manageInternship.js           # Manage page logic
└── Internship_API_Postman_Collection.json  # Postman collection
```

---

## 🗄️ Database Schema

### Internship Model
```javascript
{
  companyName: String (required),
  internshipTitle: String (required),
  internName: String (required),
  email: String (required, validated),
  phone: String (required, 10 digits),
  startDate: Date (required),
  endDate: Date (required),
  stipend: Number (required, min: 0),
  location: String (required),
  department: String (required, enum: ['IT', 'HR', 'Finance', 'Marketing', 'Operations', 'Other']),
  status: String (enum: ['Active', 'Completed', 'Pending'], default: 'Active'),
  description: String (optional),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

---

## 🔌 API Endpoints

### Base URL: `http://localhost:5000/api`

### 1. **CREATE - Add New Internship**
- **Endpoint:** `POST /internships`
- **Content-Type:** `application/json`
- **Request Body:**
```json
{
  "companyName": "TechCorp",
  "internshipTitle": "Frontend Developer Intern",
  "internName": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "startDate": "2024-01-15",
  "endDate": "2024-03-15",
  "stipend": 15000,
  "location": "Bangalore",
  "department": "IT",
  "status": "Active",
  "description": "3 months frontend development internship"
}
```
- **Response (201):**
```json
{
  "success": true,
  "message": "Internship created successfully",
  "data": { /* internship object */ }
}
```

---

### 2. **READ - Get All Internships**
- **Endpoint:** `GET /internships`
- **Response (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [ /* array of internships */ ]
}
```

---

### 3. **READ - Get Single Internship**
- **Endpoint:** `GET /internships/:id`
- **Parameters:** `id` - MongoDB ObjectId
- **Response (200):**
```json
{
  "success": true,
  "data": { /* internship object */ }
}
```

---

### 4. **UPDATE - Edit Internship**
- **Endpoint:** `PUT /internships/:id`
- **Content-Type:** `application/json`
- **Request Body:** Same as CREATE (all fields optional except required ones)
- **Response (200):**
```json
{
  "success": true,
  "message": "Internship updated successfully",
  "data": { /* updated internship object */ }
}
```

---

### 5. **DELETE - Remove Internship**
- **Endpoint:** `DELETE /internships/:id`
- **Response (200):**
```json
{
  "success": true,
  "message": "Internship deleted successfully",
  "data": { /* deleted internship object */ }
}
```

---

### 6. **SEARCH - Get Internships by Company**
- **Endpoint:** `GET /internships/search/company/:company`
- **Parameters:** `company` - Company name (case-insensitive)
- **Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [ /* matching internships */ ]
}
```

---

## 🧪 Testing with Postman

### Import Postman Collection
1. Open Postman
2. Click **Import** → Select **Internship_API_Postman_Collection.json**
3. All endpoints will be pre-configured

### Test Cases

#### 1. Create Internship
- Open **Create Internship** request
- Click **Send**
- Copy the returned `_id`

#### 2. Get All Internships
- Open **Get All Internships** request
- Click **Send**
- See all internships in the database

#### 3. Get Single Internship
- Replace `507f1f77bcf86cd799439011` with your `_id`
- Click **Send**

#### 4. Update Internship
- Replace `507f1f77bcf86cd799439011` with your `_id`
- Modify the JSON body
- Click **Send**

#### 5. Delete Internship
- Replace `507f1f77bcf86cd799439011` with your `_id`
- Click **Send**

#### 6. Search by Company
- Replace `TechCorp` with desired company name
- Click **Send**

---

## 🎨 Frontend Features

### Page 1: Add Internship (`/`)
- Clean, modern form with 2-column layout
- Real-time form validation
- Email and phone number validation
- Date range validation (end date > start date)
- Success/error alerts
- Responsive design for all devices

### Page 2: Manage Internships (`/manage`)
- Beautiful data table with all internship details
- Search functionality (by company, title, name, email)
- Status badges with color coding
- Edit functionality (opens modal)
- Delete functionality (confirmation modal)
- Loading spinner
- Empty state message
- Responsive table design

---

## 🎯 Features Implemented

### ✅ CRUD Operations
- ✓ CREATE: Add new internships
- ✓ READ: View all or single internships
- ✓ UPDATE: Edit existing internships
- ✓ DELETE: Remove internships

### ✅ Frontend Features
- ✓ Two beautiful pages (Add & Manage)
- ✓ Modern UI with gradient backgrounds
- ✓ Responsive design (Mobile, Tablet, Desktop)
- ✓ Real-time form validation
- ✓ Search functionality
- ✓ Modal dialogs for edit/delete
- ✓ Status badges
- ✓ Loading states
- ✓ Alert notifications

### ✅ Backend Features
- ✓ Express.js REST API
- ✓ MongoDB integration
- ✓ Data validation
- ✓ Error handling
- ✓ CORS enabled
- ✓ Search functionality

### ✅ Data Validation
- ✓ Email format validation
- ✓ Phone number (10 digits) validation
- ✓ Date range validation
- ✓ Required field validation
- ✓ MongoDB schema validation

---

## 🔧 Configuration

### Environment Variables (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/internship-db
NODE_ENV=development
```

### Modify MongoDB Connection
1. For MongoDB Atlas (Cloud):
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/internship-db
```

2. For Local MongoDB:
```env
MONGODB_URI=mongodb://localhost:27017/internship-db
```

---

## 📊 Sample Data for Testing

```json
{
  "companyName": "InnovateTech Solutions",
  "internshipTitle": "Backend Developer Intern",
  "internName": "Sarah Johnson",
  "email": "sarah.johnson@email.com",
  "phone": "8765432109",
  "startDate": "2024-02-01",
  "endDate": "2024-05-01",
  "stipend": 18000,
  "location": "Hyderabad",
  "department": "IT",
  "status": "Active",
  "description": "6-month backend development internship with Python and Django"
}
```

---

## 🚨 Error Handling

### Common API Errors

| Status | Message | Solution |
|--------|---------|----------|
| 400 | Error creating internship | Check required fields and data format |
| 404 | Internship not found | Verify the internship ID exists |
| 500 | Internal server error | Check MongoDB connection |
| Validation Error | Invalid email/phone | Use correct format |

---

## 📱 Responsive Design Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** Below 768px

---

## 🔐 Security Features

- Input validation on both frontend and backend
- Data sanitization
- Error message safety
- MongoDB injection prevention

---

## 📈 Future Enhancements

- User authentication & authorization
- File upload for resumes
- Email notifications
- Advanced filters & sorting
- Export to CSV/PDF
- Pagination
- Dashboard with analytics
- Admin panel

---

## 🤝 Support

For issues or questions:
1. Check MongoDB connection
2. Verify all dependencies are installed
3. Check console for error messages
4. Ensure port 5000 is available

---

## 📄 License

This project is open source and available for educational purposes.

---

**Created:** November 2024  
**Version:** 1.0.0  
**Technology Stack:** Node.js • Express • MongoDB • Vanilla JavaScript
