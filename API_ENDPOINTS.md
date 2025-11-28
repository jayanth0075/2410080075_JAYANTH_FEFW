# API Endpoints Reference Guide

## Base URL
```
http://localhost:5000/api
```

---

## CRUD Operations

### 1️⃣ CREATE - POST /internships
**Add a new internship to the database**

```bash
curl -X POST http://localhost:5000/api/internships \
  -H "Content-Type: application/json" \
  -d '{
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
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Internship created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "companyName": "TechCorp",
    "internshipTitle": "Frontend Developer Intern",
    "internName": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "startDate": "2024-01-15T00:00:00.000Z",
    "endDate": "2024-03-15T00:00:00.000Z",
    "stipend": 15000,
    "location": "Bangalore",
    "department": "IT",
    "status": "Active",
    "description": "3 months frontend development internship",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 2️⃣ READ - GET /internships
**Retrieve all internships from the database**

```bash
curl -X GET http://localhost:5000/api/internships
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "companyName": "TechCorp",
      "internshipTitle": "Frontend Developer Intern",
      "internName": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "startDate": "2024-01-15T00:00:00.000Z",
      "endDate": "2024-03-15T00:00:00.000Z",
      "stipend": 15000,
      "location": "Bangalore",
      "department": "IT",
      "status": "Active",
      "description": "3 months frontend development internship",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 3️⃣ READ - GET /internships/:id
**Retrieve a specific internship by ID**

```bash
curl -X GET http://localhost:5000/api/internships/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "companyName": "TechCorp",
    "internshipTitle": "Frontend Developer Intern",
    "internName": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "startDate": "2024-01-15T00:00:00.000Z",
    "endDate": "2024-03-15T00:00:00.000Z",
    "stipend": 15000,
    "location": "Bangalore",
    "department": "IT",
    "status": "Active",
    "description": "3 months frontend development internship",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 4️⃣ UPDATE - PUT /internships/:id
**Update an existing internship**

```bash
curl -X PUT http://localhost:5000/api/internships/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "companyName": "TechCorp Updated",
    "internshipTitle": "Senior Frontend Developer Intern",
    "internName": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "startDate": "2024-01-15",
    "endDate": "2024-04-15",
    "stipend": 20000,
    "location": "Mumbai",
    "department": "IT",
    "status": "Active",
    "description": "Updated internship description"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Internship updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "companyName": "TechCorp Updated",
    "internshipTitle": "Senior Frontend Developer Intern",
    "internName": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "startDate": "2024-01-15T00:00:00.000Z",
    "endDate": "2024-04-15T00:00:00.000Z",
    "stipend": 20000,
    "location": "Mumbai",
    "department": "IT",
    "status": "Active",
    "description": "Updated internship description",
    "updatedAt": "2024-01-15T11:45:00.000Z"
  }
}
```

---

### 5️⃣ DELETE - DELETE /internships/:id
**Delete an internship**

```bash
curl -X DELETE http://localhost:5000/api/internships/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "message": "Internship deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "companyName": "TechCorp",
    "internshipTitle": "Frontend Developer Intern",
    "internName": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "startDate": "2024-01-15T00:00:00.000Z",
    "endDate": "2024-03-15T00:00:00.000Z",
    "stipend": 15000,
    "location": "Bangalore",
    "department": "IT",
    "status": "Active",
    "description": "3 months frontend development internship"
  }
}
```

---

### 6️⃣ SEARCH - GET /internships/search/company/:company
**Search internships by company name**

```bash
curl -X GET http://localhost:5000/api/internships/search/company/TechCorp
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "companyName": "TechCorp",
      "internshipTitle": "Frontend Developer Intern",
      "internName": "John Doe",
      "email": "john@example.com",
      "phone": "9876543210",
      "startDate": "2024-01-15T00:00:00.000Z",
      "endDate": "2024-03-15T00:00:00.000Z",
      "stipend": 15000,
      "location": "Bangalore",
      "department": "IT",
      "status": "Active",
      "description": "3 months frontend development internship",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

## Field Validation Rules

### Required Fields
- `companyName` - String, not empty
- `internshipTitle` - String, not empty
- `internName` - String, not empty
- `email` - Valid email format (example@domain.com)
- `phone` - Exactly 10 digits (1234567890)
- `startDate` - Valid date
- `endDate` - Valid date (must be after startDate)
- `stipend` - Number, minimum 0
- `location` - String, not empty
- `department` - One of: IT, HR, Finance, Marketing, Operations, Other

### Optional Fields
- `description` - String
- `status` - One of: Active, Pending, Completed (default: Active)

---

## Quick Postman Testing Steps

### Step 1: Import Collection
1. Open Postman
2. Click **Import**
3. Select **Internship_API_Postman_Collection.json**

### Step 2: Create Test Data
1. Go to **Create Internship** request
2. Click **Send**
3. Save the returned `_id`

### Step 3: Test All Endpoints
1. Replace `{id}` with saved `_id`
2. Test each endpoint in order:
   - Get All Internships
   - Get Single Internship
   - Update Internship
   - Delete Internship

### Step 4: Test Search
1. Go to **Search by Company** request
2. Replace company name with test data
3. Click **Send**

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input data |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal server issue |

---

## Testing Checklist

- [ ] Can create a new internship
- [ ] Can retrieve all internships
- [ ] Can retrieve a single internship
- [ ] Can update an internship
- [ ] Can delete an internship
- [ ] Search functionality works
- [ ] Validation rejects invalid data
- [ ] Frontend pages display correctly
- [ ] Frontend form validation works
- [ ] Edit modal opens and saves changes
- [ ] Delete confirmation works

---

## Notes

1. All dates should be in ISO format: `YYYY-MM-DD`
2. Phone numbers must be exactly 10 digits
3. Email must be in valid format
4. MongoDB ObjectID format: `507f1f77bcf86cd799439011`
5. Case-insensitive search for company names
