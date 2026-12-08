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


app.post("/registration", async (req, res) => {
    try {
        const {
            firstname,
            lastname,
            gender,
            age,
            email,
            phone,
            password,
            confirmpassword
        } = req.body;

        if (password !== confirmpassword) {
            return res.status(400).send("Passwords do not match");
        }

        const existingUser = await Register.findOne({ email });

        if (existingUser) {
            return res.status(409).send("Email already registered");
        }

        const newUser = new Register({
            firstname,
            lastname,
            gender,
            age,
            email,
            phone,
            password
        });

        await newUser.save();

        const token = await newUser.generateAuthToken();

        res.cookie("jwt", token, {
            maxAge: 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: "lax",
            secure: false
        });

        return res.status(201).render("index");

    } catch (error) {
        console.error("Registration error:", error.message);
        return res.status(500).send("Registration failed");
    }
});


  //Login Form

app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await Register.findOne({ email });

        if (!user) {
            return res.status(401).send("Invalid credentials");
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).send("Invalid credentials");
        }

        const token = await user.generateAuthToken();

        res.cookie("jwt", token, {
            maxAge: 24 * 60 * 60 * 1000,
            httpOnly: true,
            sameSite: "lax",
            secure: false
        });

        return res.status(200).render("index");

    } catch (error) {
        console.error("Login error:", error.message);
        return res.status(500).send("Login failed");
    }
});
      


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
