const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. Middleware
app.use(cors());
app.use(express.json());

// 2. DEBUGGING: Log every request to the console
app.use((req, res, next) => {
  console.log(`📣 Request received: ${req.method} ${req.url}`);
  next();
});

// 3. API Routes
// Auth Route
app.use('/api/auth', require('./routes/authRoutes'));

// Admin Route (THIS IS THE CRITICAL LINE)
app.use('/api/admin', require('./routes/adminRoutes'));

// 4. Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ Database Connection Error:', err));

// 5. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));