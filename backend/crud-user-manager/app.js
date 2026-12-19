const express = require('express');
const app= express();
const path= require('path');
const userModel = require('./models/users');

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));

app.get('/',(req,res)=>{
    res.render('index');
})

app.get('/read', async (req,res)=>{
    let users= await userModel.find();
    res.render('read',{users});
})

app.get('/delete/:id', async (req,res)=>{
    let users= await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect('/read');
})

app.get('/edit/:id', async (req,res)=>{
    let user = await userModel.findById(req.params.id);
    if (!user) {
        return res.status(404).send('User not found');
    }
    res.render('edit',{user});
})

app.post('/create',async (req,res)=>{
     let {name,email,image}=req.body;
     let createdUser = await userModel.create({
        name,
        email,
        image
     })
     res.redirect('/read');
})

app.post('/update/:id', async (req,res)=>{
    let {name,email,image}=req.body;
    let user = await userModel.findByIdAndUpdate(
        req.params.id,
        {name,email,image},
        {new:true, runValidators:true}
    );
    if (!user) {
        return res.status(404).send('User not found');
    }
    res.redirect('/read');
})

app.listen(3000);