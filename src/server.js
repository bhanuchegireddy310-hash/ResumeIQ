/**
 * ResumeIQ Server Entry Point
 */

require('dotenv').config();

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
  console.log(`\n🚀 ResumeIQ API running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health`);
  console.log(`   CORS: ${process.env.CLIENT_URL || 'http://localhost:5173'}`);
  console.log(`   Mode: ${process.env.NODE_ENV || 'development'}\n`);
});