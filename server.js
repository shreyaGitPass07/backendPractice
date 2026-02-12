require('dotenv').config();
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const taskRoutes = require('./routes/tasks'); // doubt

const app = express();

app.use(cors());
app.use(express.json());

//routes

app.use('/api/tasks', taskRoutes);

// connect to mongoDB

mongoose.connect(process.env.MONGO_URL, {
    // useNewUrlParser: true,
    // useUnifiedTopology : true
}).then(() => console.log("Mongo db connected"))
.catch(err => console.log(err))


// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT,() => {
    console.log(`Server running on port ${PORT}`)
})