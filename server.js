require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const carRoute = require('./routes/carRoute');
const authRoute = require('./routes/authRoute');

const app = express();

app.use(express.json());
app.use('/cars', carRoute);
app.use('/auth' , authRoute);
mongoose.connect(process.env.MONGO_URI)

.then(() => console.log('Database connected'))
.catch((err) => console.log('Database connected error :',err));
const PORT = process.env.PORT || 6000;
app.listen(PORT, () => {
    console.log('server is running on port ${PORT}');
});
