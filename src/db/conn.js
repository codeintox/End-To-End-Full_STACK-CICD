const mongoose = require('mongoose');
mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/athlete')
.then(() => console.log("sucess"))
.catch((err) => console.log(err));
