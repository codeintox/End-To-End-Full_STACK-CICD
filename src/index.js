require('dotenv').config();

// Connect to MongoDB
require('./db/conn');

// Import Express application
const app = require('./app');

const port = process.env.PORT || 3404;

app.listen(port, () => {
    console.log(`Application running on port ${port}`);
});
