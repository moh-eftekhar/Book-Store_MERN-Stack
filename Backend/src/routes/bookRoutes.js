import express from "express";

const router = express.Router();

router.get("/", (req, res)=>{
    res.status(200).send("You just fetch the Books");
});

router.get("/:id", (req, res)=>{
    res.status(200).send("You just fetch the Book");
});

router.post("/", (req,res)=>{
    res.status(201).send("Book created successfully");
});

router.put("/:id", (req, res)=>{
    res.status(200).send("Book successfully updated");
});

router.delete("/:id", (req, res) => {
    res.status(200).send("Book successfully deleted")
});


export default router