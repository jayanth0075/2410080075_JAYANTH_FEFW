# 📁 Project Structure

```
EXAM INTERN (Root Directory)
│
├── 📄 package.json                          # NPM dependencies & scripts
├── 📄 .env                                  # Environment variables
├── 📄 .gitignore                            # Git ignore rules
├── 📄 server.js                             # Express server (ENTRY POINT)
│
├── 📚 README.md                             # Complete documentation
├── 📚 QUICK_START.md                        # Quick setup guide
├── 📚 API_ENDPOINTS.md                      # API reference
├── 📚 Internship_API_Postman_Collection.json # Postman collection
│
├── 📁 models/
│   └── Internship.js                        # MongoDB Internship schema
│
├── 📁 routes/
│   └── internships.js                       # REST API endpoints
│       ├── POST   /internships              # Create
│       ├── GET    /internships              # Read all
│       ├── GET    /internships/:id          # Read single
│       ├── PUT    /internships/:id          # Update
│       ├── DELETE /internships/:id          # Delete
│       └── GET    /internships/search/company/:company  # Search
│
└── 📁 public/                               # Frontend files
    ├── index.html                           # Add internship page
    ├── manage.html                          # Manage internships page
    ├── styles.css                           # All styling
    ├── addInternship.js                     # Add page logic
    └── manageInternship.js                  # Manage page logic
```

---

## 🗂️ Detailed File Descriptions

### Core Files

#### `server.js`
- **Purpose:** Express server configuration and setup
- **Key Features:**
  - MongoDB connection
  - Middleware setup (CORS, body parser)
  - Route registration
  - Error handling
  - Server startup

#### `.env`
- **Purpose:** Environment configuration
- **Contains:**
  - MongoDB connection URI
  - Server PORT
  - NODE_ENV

#### `package.json`
- **Purpose:** Project metadata and dependencies
- **Dependencies:**
  - express: Web framework
  - mongoose: MongoDB ODM
  - cors: Cross-origin resource sharing
  - dotenv: Environment variables
  - body-parser: Request body parsing

---

### Backend Files

#### `models/Internship.js`
- **Purpose:** MongoDB schema definition
- **Fields:**
  - companyName, internshipTitle, internName
  - email, phone
  - startDate, endDate
  - stipend, location, department
  - status, description
  - createdAt, updatedAt

#### `routes/internships.js`
- **Purpose:** API endpoint definitions
- **Endpoints:**
  - POST /api/internships (CREATE)
  - GET /api/internships (READ ALL)
  - GET /api/internships/:id (READ ONE)
  - PUT /api/internships/:id (UPDATE)
  - DELETE /api/internships/:id (DELETE)
  - GET /api/internships/search/company/:company (SEARCH)

---

### Frontend Files

#### `public/index.html`
- **Purpose:** Add new internship page
- **Contains:**
  - Navigation bar
  - Form with all fields
  - Validation messages
  - Success/error alerts
  - Footer

#### `public/manage.html`
- **Purpose:** View, edit, and delete internships
- **Contains:**
  - Navigation bar
  - Search bar
  - Data table
  - Edit modal
  - Delete confirmation modal
  - Success/error alerts
  - Footer

#### `public/styles.css`
- **Purpose:** All styling for both pages
- **Features:**
  - Gradient backgrounds
  - Responsive grid layout
  - Modal styling
  - Form styling
  - Table styling
  - Animation effects
  - Mobile breakpoints

#### `public/addInternship.js`
- **Purpose:** Frontend logic for add page
- **Functions:**
  - Form submission handling
  - Validation (email, phone, dates)
  - API calls
  - Alert notifications
  - Error handling

#### `public/manageInternship.js`
- **Purpose:** Frontend logic for manage page
- **Functions:**
  - Load internships from API
  - Display in table
  - Search functionality
  - Edit modal handling
  - Delete confirmation
  - Modal interactions

---

### Documentation Files

#### `README.md`
- Complete project documentation
- Setup instructions
- API endpoint descriptions
- Database schema
- Feature list
- Troubleshooting guide

#### `QUICK_START.md`
- 30-second setup guide
- Quick test scenarios
- Postman testing
- Troubleshooting tips
- File locations

#### `API_ENDPOINTS.md`
- Detailed API endpoint reference
- CURL examples
- Request/response samples
- Field validation rules
- Testing checklist

#### `Internship_API_Postman_Collection.json`
- Pre-configured Postman collection
- All 6 endpoints ready to test
- Sample request data
- Response examples

---

## 🔄 Data Flow

### Adding Internship
```
index.html (Form)
    ↓
addInternship.js (Validation & API call)
    ↓
POST /api/internships (Server Route)
    ↓
internships.js (Route Handler)
    ↓
Internship Model (Create in MongoDB)
    ↓
Response back to Frontend
    ↓
Show Success Alert & Redirect
```

### Viewing Internships
```
manage.html (Load on page)
    ↓
manageInternship.js (Fetch request)
    ↓
GET /api/internships (Server Route)
    ↓
internships.js (Route Handler)
    ↓
Internship Model (Query MongoDB)
    ↓
Response with all internships
    ↓
Display in table on manage.html
```

### Editing Internship
```
manage.html (Click Edit button)
    ↓
manageInternship.js (Open modal)
    ↓
GET /api/internships/:id (Fetch single)
    ↓
Populate modal form
    ↓
User submits form
    ↓
PUT /api/internships/:id (Update)
    ↓
internships.js (Route Handler)
    ↓
Internship Model (Update in MongoDB)
    ↓
Show Success Alert & Refresh Table
```

### Deleting Internship
```
manage.html (Click Delete button)
    ↓
manageInternship.js (Open confirmation modal)
    ↓
User confirms
    ↓
DELETE /api/internships/:id (Delete request)
    ↓
internships.js (Route Handler)
    ↓
Internship Model (Delete from MongoDB)
    ↓
Show Success Alert & Refresh Table
```

---

## 📊 Technology Stack by Layer

### Backend Layer
```
Express.js (Web Framework)
    ↓
Node.js (Runtime)
    ↓
MongoDB (Database)
    ↓
Mongoose (ODM)
```

### Frontend Layer
```
HTML (Structure)
    ↓
CSS (Styling)
    ↓
Vanilla JavaScript (Logic)
    ↓
Fetch API (HTTP Requests)
```

---

## 🔌 API Routes Hierarchy

```
/api
├── /internships                  # Base endpoint
│   ├── POST                      # Create new
│   ├── GET                       # Get all
│   ├── /:id
│   │   ├── GET                   # Get single
│   │   ├── PUT                   # Update
│   │   └── DELETE                # Delete
│   └── /search/company/:company  # Search
```

---

## 📝 Configuration Files Explained

### .env
```env
PORT=5000                    # Server port
MONGODB_URI=...              # Database connection
NODE_ENV=development         # Environment
```

### package.json
```json
{
  "name": "internship-mgmt",
  "main": "server.js",       # Entry point
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": { ... }
}
```

---

## 🚀 Startup Sequence

1. **npm install** → Install dependencies
2. **npm start** → Start server.js
3. **server.js** → Initialize Express & MongoDB
4. **routes/internships.js** → Register endpoints
5. **Browser** → Open http://localhost:5000
6. **Frontend** → index.html loads

---

## 📁 Static Files Structure

```
public/ (Served as static files)
├── index.html (Route: /)
├── manage.html (Route: /manage)
├── styles.css (Imported by both HTMLs)
├── addInternship.js (Used by index.html)
└── manageInternship.js (Used by manage.html)
```

---

## 🎯 Each File's Job

| File | Job |
|------|-----|
| server.js | Start app, connect DB, register routes |
| Internship.js | Define data structure |
| internships.js | Handle HTTP requests |
| index.html | Form for adding data |
| manage.html | Table and management UI |
| styles.css | Make everything beautiful |
| addInternship.js | Validate and submit form |
| manageInternship.js | Load, search, edit, delete |

---

## 🔍 Quick File Finder

**Need to:**
- ✓ Change server port → Edit `.env`
- ✓ Add new field → Edit `models/Internship.js`
- ✓ Add endpoint → Edit `routes/internships.js`
- ✓ Change styling → Edit `public/styles.css`
- ✓ Fix form validation → Edit `public/addInternship.js`
- ✓ Fix manage page logic → Edit `public/manageInternship.js`

---

**This structure keeps backend and frontend cleanly separated and organized!** 🎯
