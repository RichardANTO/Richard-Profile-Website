// Import required modules
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const multer = require('multer');

// Initialize app
const app = express();

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Set folder for static files (CSS, images, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as view engine and views folder
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads'); // Folder to save uploaded files
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// --- ROUTES ---

// Home page
app.get('/', (req, res) => {
  res.render('index');
});

// Projects page
app.get('/projects', (req, res) => {
  res.render('projects');
});

// Certificates page
app.get('/certificates', (req, res) => {
  res.render('certificates');
});

// About / Story page
app.get('/about', (req, res) => {
  res.render('about');
});

// Upload certificate (example)
app.post('/upload-certificate', upload.single('certificate'), (req, res) => {
  if (!req.file) {
    return res.send('Please upload a file!');
  }
  res.send(`File uploaded successfully: <a href="/uploads/${req.file.filename}">${req.file.filename}</a>`);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
