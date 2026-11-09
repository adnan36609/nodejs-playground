const express= require("express");
const router=express.Router();
const menu=require("../models/menu");

//menu-items
router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const newMenu = new menu(data);
    const result = await newMenu.save();

    console.log("data saved");
    res.status(200).json(result);
  } catch (e) {
    console.log("error", e);
    res.status(500).json({ error: "internal server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const data = await menu.find();
    console.log("menu fetched");
    res.status(200).json(data);
  } catch (e) {
    console.log("error : ", e);
    res.status(500).json({ error: "internal server error" });
  }
});

router.get("/:taste", async(req, res)=>{
    try{
        const taste=req.params.taste;
        if(taste=="sweet" || taste=="spicy" || taste=="sour"){
            const result=await menu.find({taste: taste});
            res.status(200).json(result);
        }else{
            res.status(400).json({error: "invalid taste or preference"})
        }
    }catch(e){
        console.log("error", e);
        res.status(500).json({error: "internal server error"})
    }
})

module.exports=router;