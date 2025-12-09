const express = require("express");
const dotenv = require("dotenv").config();
const app = express();
const port = process.env.PORT || 5000;
const contactRoute = require("./routes/contactRoutes")
const userRoute = require("./routes/userRoutes")
const errorHandler = require("./middleware/errorHandler");
const connectDb = require("./config/dbConnection");

connectDb()
app.use(express.json())
app.use("/api/contacts", contactRoute)
app.use("/api/users", userRoute)
app.use(errorHandler)
app.listen(port, ()=> {
  console.log(`Listening on port ${port}`)
})
