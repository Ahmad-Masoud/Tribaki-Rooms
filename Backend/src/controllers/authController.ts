import express from 'express';

const register = async (req: express.Request, res: express.Response) => {
    res.json({ message: "Registered successfully" });
};

export { register };