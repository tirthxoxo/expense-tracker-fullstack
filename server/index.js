require('dotenv').config();
const express=require('express'),cors=require('cors'),jwt=require('jsonwebtoken'),bcrypt=require('bcryptjs');
const app=express();app.use(cors());app.use(express.json());app.use(express.static(require('path').join(__dirname,'../public')));
const SECRET=process.env.JWT_SECRET||'dev-secret-change-me';
// In-memory store (swap with Mongoose models for production — see README)
const users=[],txns=[];let uid=1,tid=1;
const auth=(req,res,next)=>{try{req.user=jwt.verify((req.headers.authorization||'').split(' ')[1],SECRET);next()}catch{res.status(401).json({error:'Unauthorized'})}};
app.post('/api/register',async(req,res)=>{const{email,password}=req.body;if(users.find(u=>u.email===email))return res.status(400).json({error:'Email exists'});
 const user={id:uid++,email,password:await bcrypt.hash(password,10)};users.push(user);
 res.json({token:jwt.sign({id:user.id,email},SECRET,{expiresIn:'7d'})})});
app.post('/api/login',async(req,res)=>{const{email,password}=req.body;const u=users.find(u=>u.email===email);
 if(!u||!await bcrypt.compare(password,u.password))return res.status(400).json({error:'Invalid credentials'});
 res.json({token:jwt.sign({id:u.id,email},SECRET,{expiresIn:'7d'})})});
app.get('/api/transactions',auth,(req,res)=>res.json(txns.filter(t=>t.userId===req.user.id)));
app.post('/api/transactions',auth,(req,res)=>{const t={id:tid++,userId:req.user.id,...req.body};txns.push(t);res.json(t)});
app.delete('/api/transactions/:id',auth,(req,res)=>{const i=txns.findIndex(t=>t.id==req.params.id&&t.userId===req.user.id);if(i<0)return res.status(404).json({error:'Not found'});txns.splice(i,1);res.json({ok:true})});
app.listen(process.env.PORT||5000,()=>console.log('Server on http://localhost:5000'));
