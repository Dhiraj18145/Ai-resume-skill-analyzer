const express = require("express");
const cors = require("cors");
const natural = require("natural");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const skills = ["node.js","react","mongodb","express","python","docker","aws"];

const tokenizer = new natural.WordTokenizer();

app.post("/analyze",(req,res)=>{

const tokens = tokenizer.tokenize(req.body.text.toLowerCase());

const found = skills.filter(skill => tokens.includes(skill));

const missing = skills.filter(skill => !tokens.includes(skill));

const matchScore = Math.round((found.length / skills.length) * 100);

res.json({
detected_skills: found,
missing_skills: missing,
match_score: matchScore + "%"
});

});

app.listen(3000,()=>{
console.log("Server running on port 3000");
});