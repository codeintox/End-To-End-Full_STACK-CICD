const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("sucess"))
.catch((err) => console.log(err));
