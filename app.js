const express=require('express');
const path=require('path');
const app=express();
const port=3000;
app.use(express.json());
app.use(express.static(__dirname));
app.use(express.urlencoded({extended:true}));
app.get('/api/data',(req,res)=>{
res.json([
    {id:1,name:'subhash'},
    {id:2,name:'amit'}
]);
});
app.post('/api/data',(req,res)=>{
    const userData=req.body;
    res.status(201).json({
        message:'data received successfully',
        data:userData
    });
});
    app.listen(port,()=>{
        console.log(`http://localhost:${port}`);
    });