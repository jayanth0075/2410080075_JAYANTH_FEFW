AAAAconst express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');

// In-memory storage for demo mode
let demoInternships = [
  {
    _id: '1',
    companyName: 'Google India',
    internshipTitle: 'Frontend Developer Intern',
    internName: 'Aditya Kumar',
    email: 'aditya@google.com',
    phone: '9876543210',
    startDate: new Date('2024-06-01'),
    endDate: new Date('2024-08-31'),
    stipend: 50000,
    location: 'Bangalore',
    department: 'IT',
    status: 'Active',
    description: 'Summer frontend development internship',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '2',
    companyName: 'Microsoft India',
    internshipTitle: 'Backend Developer Intern',
    internName: 'Priya Singh',
    email: 'priya@microsoft.com',
    phone: '8765432109',
    startDate: new Date('2024-07-01'),
    endDate: new Date('2024-09-30'),
    stipend: 45000,
    location: 'Hyderabad',
    department: 'IT',
    status: 'Active',
    description: 'Backend development with Python',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

let nextId = 3;

// CREATE - Add a new internship
router.post('/internships', async (req, res) => {
  try {
    const internship = new Internship(req.body);
    
    // Try to save to MongoDB
    try {
      await internship.save();
      res.status(201).json({
        success: true,
        message: 'Internship created successfully (saved to database)',
        data: internship
      });
    } catch (dbError) {
      // If MongoDB fails, save to demo memory
      internship._id = String(nextId++);
      internship.createdAt = new Date();
      internship.updatedAt = new Date();
      demoInternships.push(internship.toObject ? internship.toObject() : internship);
      
      res.status(201).json({
        success: true,
        message: 'Internship created successfully (demo mode - restart will clear data)',
        data: internship
      });
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating internship',
      error: error.message
    });
  }
});

// READ - Get all internships
router.get('/internships', async (req, res) => {
  try {
    try {
      const internships = await Internship.find().sort({ createdAt: -1 });
      res.status(200).json({
        success: true,
        count: internships.length,
        data: internships
      });
    } catch (dbError) {
      // Return demo data if MongoDB is down
      res.status(200).json({
        success: true,
        count: demoInternships.length,
        data: demoInternships,
        note: 'Demo mode - data will be lost on server restart'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching internships',
      error: error.message
    });
  }
});

// READ - Get single internship by ID
router.get('/internships/:id', async (req, res) => {
  try {
    try {
      const internship = await Internship.findById(req.params.id);
      if (!internship) {
        // Check demo data
        const demo = demoInternships.find(i => i._id === req.params.id);
        if (!demo) {
          return res.status(404).json({
            success: false,
            message: 'Internship not found'
          });
        }
        return res.status(200).json({
          success: true,
          data: demo
        });
      }
      res.status(200).json({
        success: true,
        data: internship
      });
    } catch (dbError) {
      // Check demo data
      const demo = demoInternships.find(i => i._id === req.params.id);
      if (!demo) {
        return res.status(404).json({
          success: false,
          message: 'Internship not found'
        });
      }
      res.status(200).json({
        success: true,
        data: demo
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching internship',
      error: error.message
    });
  }
});

// UPDATE - Update internship by ID
router.put('/internships/:id', async (req, res) => {
  try {
    try {
      const internship = await Internship.findByIdAndUpdate(
        req.params.id,
        { ...req.body, updatedAt: new Date() },
        { new: true, runValidators: true }
      );
      if (!internship) {
        // Try demo mode
        const index = demoInternships.findIndex(i => i._id === req.params.id);
        if (index === -1) {
          return res.status(404).json({
            success: false,
            message: 'Internship not found'
          });
        }
        const updated = { ...demoInternships[index], ...req.body, updatedAt: new Date() };
        demoInternships[index] = updated;
        
        return res.status(200).json({
          success: true,
          message: 'Internship updated successfully (demo mode)',
          data: updated
        });
      }
      res.status(200).json({
        success: true,
        message: 'Internship updated successfully',
        data: internship
      });
    } catch (dbError) {
      // Try demo mode
      const index = demoInternships.findIndex(i => i._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: 'Internship not found'
        });
      }
      const updated = { ...demoInternships[index], ...req.body, updatedAt: new Date() };
      demoInternships[index] = updated;
      
      res.status(200).json({
        success: true,
        message: 'Internship updated successfully (demo mode)',
        data: updated
      });
    }
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating internship',
      error: error.message
    });
  }
});

// DELETE - Delete internship by ID
router.delete('/internships/:id', async (req, res) => {
  try {
    try {
      const internship = await Internship.findByIdAndDelete(req.params.id);
      if (!internship) {
        // Try demo mode
        const index = demoInternships.findIndex(i => i._id === req.params.id);
        if (index === -1) {
          return res.status(404).json({
            success: false,
            message: 'Internship not found'
          });
        }
        const deleted = demoInternships.splice(index, 1)[0];
        
        return res.status(200).json({
          success: true,
          message: 'Internship deleted successfully (demo mode)',
          data: deleted
        });
      }
      res.status(200).json({
        success: true,
        message: 'Internship deleted successfully',
        data: internship
      });
    } catch (dbError) {
      // Try demo mode
      const index = demoInternships.findIndex(i => i._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: 'Internship not found'
        });
      }
      const deleted = demoInternships.splice(index, 1)[0];
      
      res.status(200).json({
        success: true,
        message: 'Internship deleted successfully (demo mode)',
        data: deleted
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting internship',
      error: error.message
    });
  }
});

// SEARCH - Get internships by company name
router.get('/internships/search/company/:company', async (req, res) => {
  try {
    try {
      const internships = await Internship.find({
        companyName: { $regex: req.params.company, $options: 'i' }
      });
      res.status(200).json({
        success: true,
        count: internships.length,
        data: internships
      });
    } catch (dbError) {
      // Try demo mode
      const internships = demoInternships.filter(i =>
        i.companyName.toLowerCase().includes(req.params.company.toLowerCase())
      );
      res.status(200).json({
        success: true,
        count: internships.length,
        data: internships
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching internships',
      error: error.message
    });
  }
});

module.exports = router;
