const express = require('express');
const mongoose = require('mongoose');
const path = require("path");
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/images", express.static(path.join(__dirname, "models/images")));


// Routes
const bucketlistRoutes = require('./models/routes/bucketlist');
app.use('/bucketlist', bucketlistRoutes);


const mongoURI = process.env.MONGO_URI || 
  'mongodb+srv://aryaamoriya_db_user:<PASSWORD>@cluster0.psrrgcr.mongodb.net/?retryWrites=true&w=majority';

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(' MongoDB connection error:', err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
