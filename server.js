const express = require("express");
const { readTeachers } = require("./database");

const app = express();

app.use(express.json());

app.get("/teachers", async (req, res) => {

    try {

        const teachers = await readTeachers();
        res.json(teachers);

    } catch(error) {

        res.status(500).json(error);

    }

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});