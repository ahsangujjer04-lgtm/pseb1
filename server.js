const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>Welcome to My Node.js Application!</h1>
        <p>Successfully deployed using Node.js.</p>
        <p>DevOps Practice Project</p>
    `);
});

app.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        message: "Application is running successfully"
    });
});

app.get("/api/info", (req, res) => {
    res.json({
        application: "Node.js DevOps Demo",
        version: "1.0.0",
        developer: "Ahsan Ali",
        environment: process.env.NODE_ENV || "development"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
