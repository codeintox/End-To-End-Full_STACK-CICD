require('dotenv').config();
const express = require('express')
const path = require('path')
             require("./db/conn");
const Register = require("./models/register");
const app = express();
app.disable("x-powered-by");
const hbs = require('hbs');
const port = 3404;
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")
const cookieParser = require('cookie-parser');
const auth = require('./middleware/auth');


const static_path = path.join(__dirname,"../public")
const template_path = path.join(__dirname,"../templates/views")
const partials_path = path.join(__dirname,"../templates/partials")

console.log(process.env.PORT);


app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(express.static(static_path))
app.use(cookieParser());

app.set("view engine","hbs");
app.set("views", template_path)
hbs.registerPartials(partials_path)

// 

app.get("/", (req,res) => {
     res.render("index")
})

app.get("/safe", auth, (req,res) => {
   console.log(`This is parsed cookies ${req.cookies.jwt}`)
     res.render("safe")
})


app.get("/about", (req,res) => {
   res.render("about")
})

app.get("/login", (req,res) => {
   res.render("login")
})

app.get("/logout", auth, async (req,  res) => {
         try{
            //logout from SINGLE USER
            // req.user.tokens = req.user.tokens.filter((currEl) => {
            //    return currEl.token != req.token
            // })

            //logout from ALL USERS/DEVICES
            req.user.tokens = [];
            res.clearCookie("jwt");

            await req.user.save()
            res.render("login")
         }catch(e){
            res.status(500).send(e);
         }
   
})

app.get("/registration", (req,res) => {
   res.render("register")
})

//create data into database using POST

 app.post("/registration", async (req,res) => {
     try{
      const passwd = req.body.password
      const cpasswd = req.body.confirmpassword
 
      if(passwd === cpasswd){
       const athReg = new Register({
          firstname : req.body.firstname,
          lastname : req.body.lastname,
          gender : req.body.gender,
          age : req.body.age,
          email : req.body.email,
          phone : req.body.phone,
          password : passwd,
          confirmpassword : cpasswd
       }) 

       //for webToken generation

       console.log("This data is to be stored" + athReg);

       const token = await athReg.generateAuthToken();
       console.log("This token " + token)

       res.cookie("jwt", token, {
         expire:new Date(Date.now() +3000),
         httpOnly: true
       });
      //  console.log(cookie);

        const registeredAth = await athReg.save();
        res.status(201).render("index");
 
      }else{
       res.send("passwd not matching")
      }
 
      }catch(e){
       res.status(400).send(e);
       console.log("the error part is" + e)
      }
   })

  //Login Form
  
   app.post("/login", async(req,res) =>{
       try{
          const passwd1 = req.body.password;
          const email = req.body.email;
          const mngMail = await Register.findOne({email})
          const ismatch = await bcrypt.compare(passwd1,mngMail.password)

          const token = await mngMail.generateAuthToken();
          console.log("This login token " + token)

          res.cookie("jwt", token, {
            expire:new Date(Date.now() +60000),
            httpOnly: true
          });

          

          if(ismatch){
             res.status(201).render("index");

          }else{
             res.send("Invalid Credential")
          }
       }catch(e){
             res.status(400).send("Invalid Credential")
       }
   })

 //  const bcrypt = require('bcryptjs')
  // const securePassword = async (password) =>{
    //const passwdHash = await bcrypt.hash(password, 10)
//    console.log(passwdHash)

//    const passwdmatch = await bcrypt.compare('awdq', passwdHash)
//    console.log("passwdmatched")
//   }

//   securePassword('awdrq')

//create data into database using POST

//  app.post("/students", async (req,res) => {
//      try{
//          const user = new Racers(req.body);
//          const createUser = await user.save();
//          res.status(201).send(createUser);

//      }catch(e){res.status(400).send(e)}
//  })
    
//jSON WEBTOKEN
// const createWebTk = async() => {
//   const token = await jwt.sign({_id:"66120f35357565e3da3f5faf"},"sdsdersadsdfsfsfjhjjser5fxcvsgegvxvdgfdfgrac")
//   console.log(token);
// }

// createWebTk()

app.listen(port, () => {
   console.log(`This project is working at ${port}`)
})
