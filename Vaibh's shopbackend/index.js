const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const catmodel = require('./models/catmodel');

mongoose.connect('mongodb+srv://vaibhaviCS44:01PBejPxHYHFpwoR@cluster0.gvab15s.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => console.log("Connection done"))
    .catch(() => console.log("Error in connection"));

const app = express();
app.use(express.json());
app.use(cors());

const myfilter = (req, file, cb) => {
    const ext = file.mimetype.split('/')[1];
    if (["jpg", "jpeg", "png", "gif", "jfif"].includes(ext)) {
        cb(null, true);
    } else {
        cb(new Error("not valid image"), false);
    }
};

const catstorage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./catpics");
    },
    filename: (req, file, cb) => {
        const ext = file.mimetype.split('/')[1];
        cb(null, "catpic_" + Date.now() + "." + ext);
    }
});

const uploadcat = multer({
    storage: catstorage,
    fileFilter: myfilter
});

app.post("/category", uploadcat.single("catpic"), async (req, res) => {
    try {
        const re = new catmodel({
            catname: req.body.catname,
            catpic: req.file.filename,
            status: "Active"
        });

        await re.save();
        res.json({ msg: "Category saved" });
    } catch (err) {
        res.status(500).json({ msg: "not saved", error: err.message });
    }
});

app.get("/category", async (req, res) => {
    const re = await catmodel.find();
    res.json(re);
});

// Optional error middleware
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError || err.message === "not valid image") {
        return res.status(400).json({ error: err.message });
    }
    next(err);
});

app.listen(7000, () => {
    console.log("Server Started");
});
