const pool = require("./db");
const express = require("express");
const router = express.Router();


//GET ALL STUDENT HERE

router.get("/", async (req , res) =>{
  try{
    const result = await pool.query("SELECT * FROM students ORDER BY id ASC");
    res.status(200).json(result.rows);
  }catch(error){
    res.status(500).json({
        message:"Server error"
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const result = await pool.query(
      "SELECT * FROM students WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json(result.rows[0]);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

router.post("/", async(req , res) =>{
  try{
    const {name, roll_no , standard, subject} = req.body;

    const result = await pool.query(
      "INSERT INTO students(name, roll_no, standard, subject) VALUES($1, $2, $3, $4) RETURNING *", [name, roll_no, standard, subject]
    );
    res.status(201).json(result.rows[0]);

  }catch(error){
      console.log(error);
    res.status(500).json({
      message: "Server not found",
      error: error.message
    });
  }
});

router.put("/:id" , async(req , res) =>{
  try{
   const id = parseInt(req.params.id);
   const { name, roll_no, standard, subject } = req.body;
   const result = await pool.query(
  `UPDATE students SET
       name = $1,
       roll_no = $2,
       standard = $3,
       subject = $4
   WHERE id = $5
   RETURNING *` ,[name, roll_no, standard, subject, id]
   ); 
   res.status(200).json(result.rows[0]);
  }catch(error){
    res.status(500).json({
      message:"Server not found"
    });
  }
});



router.delete("/:id", async(req, res) =>{
try{
  const id = parseInt(req.params.id);
  const result = await pool.query(
    `DELETE FROM students WHERE id = $1 RETURNING * ` ,
     [id]
  );
  res.status(200).json({
    message: "student deleted sucessfuly",
    result: result.rows[0]
  });
    
}catch(error){
  res.status(500).json({
    message: "Server not found"
  });
}
});



module.exports = router;