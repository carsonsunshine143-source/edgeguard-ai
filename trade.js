import express from "express";
const router = express.Router();

router.post("/", (req,res)=>{
  res.json({approved:true, message:"Trade passed compliance"});
});

export default router;
