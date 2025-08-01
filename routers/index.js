const { Router } = require("express");
const userRouter = require("./user.router");

const router = Router();

router.get('/user',userRouter);

module.exports = router;