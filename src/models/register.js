const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const userData = new mongoose.Schema({
    firstname : {
        type : String,
        require : true
    },
    
    lastname :{
        type : String,
        require : true
    },

    gender :{
        type : String,
        require : true
    },

    age : {
        type : Number,
        require : true
    },

    email:{
        type : String,
        require : true,
        unique : true
    },

    phone : {
        type : Number,
        require : true,
        unique : true
    },

    password : {
        type : String,
        require : true
    },

    confirmpassword :
    {
        type : String,
        require : true
    },

    tokens : [
        {
            token : {
                 type : String,
                 require : true
            }
        }
    ]

})
//To generate web token using jwt
userData.methods.generateAuthToken = async function () {
    try{
        console.log(this._id)
        const token1 = jwt.sign({_id:this._id}, "mynameisranafrmdurgapurburdwanwestbengal")
        this.tokens = this.tokens.concat({token : token1})
        console.log(token1);
        await this.save();
        return token1;
    }catch(e){
        
        res.send("the err is" + e)
        console.log("the err is" + e)
    }
          
         
}


//To hash the password
userData.pre('save', async function(next) {
    if(this.isModified("password")){
        //const passMid = await bcrypt.hash(password, 10)
        console.log(`The password is ${this.password}`)
        this.password = await bcrypt.hash(this.password, 10)
        console.log(`The password is ${this.password}`)
        //this.confirmpassword = undefined;
        this.confirmpassword = await bcrypt.hash(this.confirmpassword, 10)
        }
        next();
})
const Register = new mongoose.model("AthleteReg",userData);
module.exports= Register;

