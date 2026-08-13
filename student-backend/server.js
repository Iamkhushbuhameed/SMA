//imprting pakage here
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

//read the env file 
dotenv.config();

// connecting to the env file 
const PORT = process.env.PORT;

const app = express();

app.use(express.json());


app.use(cors());

// (1) TASK API
// const tasksRoutes =require("./TaskApi");
// app.use("/api/tasks",tasksRoutes);


// (2) EMPLOYEE API
// const employeeRoutes = require("./empapi");
// app.use("/api/employee", employeeRoutes);


// (3) PRODUCT API
// const productRoutes = require("./productApi");
// app.use("/api/product", productRoutes);

//(4) Student API

const studentRoutes = require("./studentapi");
app.use("/api/student" , studentRoutes);



// app is listing here
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


