const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Employee API Routes
app.use("/api/employees", employeeRoutes);

app.get("/", (req, res) => {
    res.send("HRMS Backend is running successfully!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`HRMS Server running on port ${PORT}`);
    });
};

startServer();
