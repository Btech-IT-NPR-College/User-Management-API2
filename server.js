const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

app.use(express.static("public"));


const PORT = 5000;


function getUsers(){

    let data = fs.readFileSync("users.json");

    return JSON.parse(data);

}



function saveUsers(users){

    fs.writeFileSync(
        "users.json",
        JSON.stringify(users,null,2)
    );

}



// CREATE USER

app.post("/user",(req,res)=>{


    let users=getUsers();


    let user={

        id:users.length+1,

        name:req.body.name,

        email:req.body.email,

        age:req.body.age

    };


    users.push(user);


    saveUsers(users);


    res.json({

        message:"User Added",

        user:user

    });


});





// GET USERS


app.get("/user",(req,res)=>{


    res.json(getUsers());


});





// UPDATE USER


app.put("/user/:id",(req,res)=>{


let users=getUsers();


let user=users.find(
u=>u.id==req.params.id
);



if(!user){

return res.json({

message:"User not found"

});

}



user.name=req.body.name;

user.email=req.body.email;

user.age=req.body.age;



saveUsers(users);



res.json({

message:"Updated",

user:user

});


});






// DELETE USER


app.delete("/user/:id",(req,res)=>{


let users=getUsers();



users=users.filter(
u=>u.id!=req.params.id
);



saveUsers(users);



res.json({

message:"Deleted"

});


});





app.listen(PORT,()=>{


console.log(
`Server running at http://localhost:${PORT}`
);


});
app.get("/",(req,res)=>{
    res.send("API Working");
});