import express from "express"

const router = express.Router();

router.get('/login', (req, res) => {
    // Handle login logic here
    res.json({ message: "Hello, World!" });
});

export default router;