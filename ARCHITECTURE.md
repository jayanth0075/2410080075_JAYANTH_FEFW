# 🏗️ System Architecture & Data Flow

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         WEB BROWSER                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Add Internship Page (index.html)                        │   │
│  │  - Form with 13 fields                                   │   │
│  │  - Real-time validation                                  │   │
│  │  - Success/Error alerts                                  │   │
│  └──────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Manage Internship Page (manage.html)                    │   │
│  │  - Table view of all internships                         │   │
│  │  - Search functionality                                  │   │
│  │  - Edit & Delete modals                                  │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
              ↓ HTTP Requests (Fetch API) ↓
              ↓ JSON Request/Response ↓
┌─────────────────────────────────────────────────────────────────┐
│                   EXPRESS.JS SERVER                              │
│                 (Node.js Backend)                                │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Routes: /api/internships                               │   │
│  │  - POST /internships      (CREATE)                       │   │
│  │  - GET /internships       (READ ALL)                     │   │
│  │  - GET /internships/:id   (READ ONE)                     │   │
│  │  - PUT /internships/:id   (UPDATE)                       │   │
│  │  - DELETE /internships/:id (DELETE)                      │   │
│  │  - GET /internships/search/company/:name (SEARCH)        │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Middleware:                                             │   │
│  │  - CORS handling                                         │   │
│  │  - Body parsing                                          │   │
│  │  - Error handling                                        │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
              ↓ Mongoose Queries ↓
              ↓ BSON Data ↓
┌─────────────────────────────────────────────────────────────────┐
│                     MONGODB DATABASE                             │
│                                                                   │
│  Collection: internships                                         │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Documents:                                              │   │
│  │  {                                                       │   │
│  │    _id: ObjectId,                                        │   │
│  │    companyName: String,                                  │   │
│  │    internshipTitle: String,                              │   │
│  │    internName: String,                                   │   │
│  │    email: String,                                        │   │
│  │    phone: String,                                        │   │
│  │    startDate: Date,                                      │   │
│  │    endDate: Date,                                        │   │
│  │    stipend: Number,                                      │   │
│  │    location: String,                                     │   │
│  │    department: String,                                   │   │
│  │    status: String,                                       │   │
│  │    description: String,                                  │   │
│  │    createdAt: Date,                                      │   │
│  │    updatedAt: Date                                       │   │
│  │  }                                                       │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Complete Request/Response Flow

### 1. ADD INTERNSHIP FLOW
```
User Fills Form
    ↓
Client-side Validation (addInternship.js)
    ↓ (Valid)
POST Request to /api/internships
    ↓ (JSON Body)
Server Routes (routes/internships.js)
    ↓
Create Internship (models/Internship.js)
    ↓
Validate Data (Schema validation)
    ↓
Save to MongoDB
    ↓
201 Created Response (with new _id)
    ↓ (JSON Response)
Display Success Alert
    ↓
Redirect to Manage Page
```

### 2. VIEW INTERNSHIPS FLOW
```
User Opens Manage Page
    ↓
Page Load (manage.html)
    ↓
JavaScript Executes (manageInternship.js)
    ↓
GET Request to /api/internships
    ↓
Server Routes (routes/internships.js)
    ↓
Query MongoDB (find all documents)
    ↓
200 OK Response (with array of internships)
    ↓ (JSON Response)
JavaScript Processes Response
    ↓
Populate HTML Table
    ↓
Display to User
```

### 3. EDIT INTERNSHIP FLOW
```
User Clicks Edit Button
    ↓
Modal Dialog Opens
    ↓
GET Request to /api/internships/:id (fetch data)
    ↓
Server Queries MongoDB
    ↓
Response with Internship Data
    ↓
Populate Modal Form
    ↓
User Modifies Fields
    ↓
User Clicks Update
    ↓
Client-side Validation
    ↓ (Valid)
PUT Request to /api/internships/:id
    ↓ (JSON Body with updated data)
Server Routes
    ↓
Update Document in MongoDB
    ↓
200 OK Response (with updated document)
    ↓
Close Modal
    ↓
Refresh Table
    ↓
Show Success Alert
```

### 4. DELETE INTERNSHIP FLOW
```
User Clicks Delete Button
    ↓
Confirmation Modal Opens
    ↓
User Confirms
    ↓
DELETE Request to /api/internships/:id
    ↓
Server Routes
    ↓
Remove Document from MongoDB
    ↓
200 OK Response (with deleted document)
    ↓
Close Modal
    ↓
Refresh Table
    ↓
Show Success Alert
```

---

## Technology Stack Layers

```
┌─────────────────────────────────────┐
│     CLIENT LAYER (Browser)          │
│  ┌─────────────────────────────────┐│
│  │  HTML Files (index, manage)     ││
│  │  CSS Styling (styles.css)       ││
│  │  JavaScript (DOM manipulation)  ││
│  │  Fetch API (HTTP requests)      ││
│  └─────────────────────────────────┘│
│         ↕ HTTP + JSON               │
├─────────────────────────────────────┤
│     API LAYER (Express.js)          │
│  ┌─────────────────────────────────┐│
│  │  Routes (6 endpoints)           ││
│  │  Controllers (logic)            ││
│  │  Middleware (validation)        ││
│  │  Error Handler                  ││
│  └─────────────────────────────────┘│
│         ↕ Mongoose Queries          │
├─────────────────────────────────────┤
│  DATA LAYER (MongoDB)               │
│  ┌─────────────────────────────────┐│
│  │  Collections (internships)      ││
│  │  Documents (records)            ││
│  │  Indexes (optimization)         ││
│  └─────────────────────────────────┘│
└─────────────────────────────────────┘
```

---

## API Request/Response Cycle

```
1. CLIENT REQUEST
┌─────────────────────────────────────┐
│  Method: POST / GET / PUT / DELETE  │
│  URL: /api/internships              │
│  Headers: Content-Type: application/json
│  Body: JSON data (if applicable)    │
└─────────────────────────────────────┘
           ↓
2. SERVER PROCESSING
┌─────────────────────────────────────┐
│  Route Matching                     │
│  Middleware Execution               │
│  Validation                         │
│  Database Operation                 │
│  Response Creation                  │
└─────────────────────────────────────┘
           ↓
3. SERVER RESPONSE
┌─────────────────────────────────────┐
│  Status Code: 200, 201, 400, 404    │
│  Headers: application/json          │
│  Body: {                            │
│    success: boolean,                │
│    message: string,                 │
│    data: object/array               │
│  }                                  │
└─────────────────────────────────────┘
           ↓
4. CLIENT PROCESSING
┌─────────────────────────────────────┐
│  Parse Response                     │
│  Check Success Status               │
│  Update DOM                         │
│  Show Feedback (Alert/Toast)        │
└─────────────────────────────────────┘
```

---

## Database Schema Hierarchy

```
MongoDB Server
    └── Database: internship-db
        └── Collection: internships
            ├── Document 1
            │   ├── _id: ObjectId
            │   ├── companyName: "TechCorp"
            │   ├── internshipTitle: "Developer"
            │   ├── internName: "John Doe"
            │   ├── email: "john@example.com"
            │   ├── phone: "9876543210"
            │   ├── startDate: 2024-01-15
            │   ├── endDate: 2024-03-15
            │   ├── stipend: 15000
            │   ├── location: "Bangalore"
            │   ├── department: "IT"
            │   ├── status: "Active"
            │   ├── description: "3 months"
            │   ├── createdAt: 2024-01-15T10:30:00Z
            │   └── updatedAt: 2024-01-15T10:30:00Z
            │
            ├── Document 2
            │   └── ... (another internship)
            │
            └── Document N
                └── ... (more internships)
```

---

## Frontend Component Hierarchy

```
index.html
├── Header (navbar)
│   ├── Logo
│   ├── Navigation Links
│   │   ├── Add Internship (active)
│   │   └── Manage Internships
│   └── Styling from styles.css
│
├── Main Content
│   ├── Form Container
│   │   ├── Form Header
│   │   ├── Form (13 fields)
│   │   │   ├── Input Fields
│   │   │   ├── Select Dropdowns
│   │   │   ├── Textarea
│   │   │   └── Submit Button
│   │   └── Alert Containers
│   │       ├── Success Alert
│   │       └── Error Alert
│   └── Scripts
│       └── addInternship.js
│
└── Footer

manage.html
├── Header (navbar)
│   ├── Logo
│   ├── Navigation Links
│   │   ├── Add Internship
│   │   └── Manage Internships (active)
│   └── Styling from styles.css
│
├── Main Content
│   ├── Manage Container
│   │   ├── Header
│   │   ├── Search Box
│   │   ├── Refresh Button
│   │   ├── Table (dynamic)
│   │   │   ├── Header Row
│   │   │   └── Data Rows
│   │   ├── Empty State (if no data)
│   │   └── Loading Spinner
│   │
│   ├── Modals
│   │   ├── Edit Modal
│   │   │   ├── Modal Header
│   │   │   ├── Form (same as add)
│   │   │   ├── Modal Actions
│   │   │   └── Scripts
│   │   │
│   │   └── Delete Modal
│   │       ├── Confirmation Message
│   │       └── Buttons
│   │
│   └── Alert Containers
│       ├── Success Alert
│       └── Error Alert
│
├── Scripts
│   └── manageInternship.js
│
└── Footer
```

---

## File Dependency Graph

```
server.js (Main)
├── requires → package.json (versions)
├── requires → .env (configuration)
├── requires → models/Internship.js (schema)
├── requires → routes/internships.js (endpoints)
│   └── requires → models/Internship.js
└── serves → public/ (static files)
    ├── index.html
    │   └── links → styles.css
    │   └── links → addInternship.js
    │       └── calls API endpoints
    │
    ├── manage.html
    │   └── links → styles.css
    │   └── links → manageInternship.js
    │       └── calls API endpoints
    │
    └── styles.css (used by both pages)
```

---

## Error Handling Flow

```
Error Occurs
    ↓
├─→ Validation Error (Frontend)
│       ↓
│   Show Error Message
│   Clear Error on Fix
│       ↓
│
├─→ Validation Error (Backend)
│       ↓
│   Return 400 Bad Request
│       ↓
│   Client Shows Error Alert
│       ↓
│
├─→ Not Found Error
│       ↓
│   Return 404 Not Found
│       ↓
│   Client Shows Error Alert
│       ↓
│
└─→ Server Error
        ↓
    Return 500 Server Error
        ↓
    Log Error
        ↓
    Client Shows Error Alert
```

---

## Search Functionality Flow

```
User Types in Search Box
    ↓
JavaScript Input Event
    ↓
Filter Array (Frontend)
├─→ Case-insensitive search
├─→ Multiple fields searched
│   ├── Company Name
│   ├── Title
│   ├── Intern Name
│   └── Email
│
├─→ No Match = Show Empty State
└─→ Matches = Display Filtered Table
```

---

## Authentication Flow (Future Enhancement)

```
User Login
    ↓
Check Credentials
    ↓
Generate JWT Token
    ↓
Store in LocalStorage
    ↓
Add Token to Request Headers
    ↓
Server Validates Token
    ↓
If Valid → Process Request
If Invalid → Return 401 Unauthorized
```

---

## Cache & Performance Flow

```
First Load
    ↓
Fetch All Internships
    ↓
Store in JavaScript Variable
    ↓
Display in Table
    ↓
User Searches
    ↓
Filter Stored Data (No API Call)
    ↓
Display Results
    ↓
User Refreshes
    ↓
Fetch Fresh Data from Server
```

---

## Mobile Responsive Breakpoints

```
Desktop (1200px+)
├── 2-column form layout
├── Full-width table
└── Sidebar navigation

Tablet (768px - 1199px)
├── 1-column form layout
├── Responsive table
└── Mobile-friendly navigation

Mobile (< 768px)
├── Full-width form fields
├── Scrollable table
├── Stacked buttons
└── Mobile-optimized navigation
```

---

This architecture ensures:
- ✅ Clean separation of concerns
- ✅ Scalable design
- ✅ Easy maintenance
- ✅ Professional structure
