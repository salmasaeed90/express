

//postman collection link
//https://salmaasaeed90-3087960.postman.co/workspace/salmaasaeed90's-Workspace~5618a33a-84d1-4795-8767-e71ffd7b7c82/collection/60434737-cabd94ca-aa0e-47f9-98da-2284b363d822?action=share&source=copy-link&creator=60434737

const express = require('express');
const path = require('node:path')
const resolve = require('node:path');
const fs = require ('node:fs/promises');
const app = express();
const usersFile = path.resolve('users.json')


app.use(express.json());

//Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before)(1

app.post('/user', async (req, res, next) => {

    try {

        const addedUser = {
            ...req.body,
             id:Date.now()
        };

        //read users file
        const data =await fs.readFile(usersFile, 'utf8');
        let users = JSON.parse(data);

        //check if email already exists
        let existUser = users.find((user)=>{
            return user.email === addedUser.email;
        });
        if(existUser){
            return res.status(400).json({
                mesg: 'Email Already Exists'
            })
        }

        //push new user to all users array
        users.push(addedUser);
        await fs.writeFile(usersFile, JSON.stringify(users));

        //add new user to json file
        res.status(200).json({
            mesg:'user added successfult',
            user:addedUser
        })
        
    } catch (error) {
        res.status(500).json({
             message: 'Internal Server Error',
            error: error.message
        
        })
        
    }

});

// Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params. (1 Grade)
// Note:Remember to update the corresponding values

app.patch('/user/:userId' , async (req, res, next)=>{
    try {
        
        const addedUser = req.body;
        //updated user id
        let userId = +req.params.userId;
        //read users file
        const data =await fs.readFile(usersFile, 'utf8');
        let users = JSON.parse(data);

        //find user has the same id

        let existUser = users.find((user)=>{
            return user.id === userId;

        })
        if (!existUser){
            res.status(409).json({
                mesg:'user Id not found',
            })
            return;
        };

        //update user data
        const { name, age, email} = addedUser;
        if (name !== undefined) {
            existUser.name = name;
        }

        if (age !== undefined) {
            existUser.age = age;
        }

        if (email !== undefined) {
            existUser.email = email;
        }

        //write new updated data to jason file
        await fs.writeFile(usersFile, JSON.stringify(users));

        res.status(200).json({
            mesg:'user updated successfuly',
            user:existUser
        })




        
    } catch (error) {
         res.status(500).json({
            mesg:'Internal Server Error',
            erroe:error.message
        })
        
    }

})

// Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params. (1 Grade)
// Note: Remember to delete the user from the file

app.delete('/user/:userId' , async (req, res, next)=>{
    try {
        
        const user = req.body;
        // user id
        let userId = +req.params.userId;
        //read users file
        const data =await fs.readFile(usersFile, 'utf8');
        let users = JSON.parse(data);

        //find user has the same id

        let existUser = users.find((user)=>{
            return user.id === userId;

        })
        if (existUser === -1){
            res.status(409).json({
                mesg:'user Id not found',
            })
            return;
        };

        //delete user data
        users.splice(existUser,1)

        //write new updated data to jason file
        await fs.writeFile(usersFile, JSON.stringify(users));

        res.status(200).json({
            mesg:'user delete successfuly',
            users:users
        })




        
    } catch (error) {
         res.status(500).json({
            mesg:'Internal Server Error',
            erroe:error.message
        })
        
    }

})

// Create an API that gets a user by their name. The name will be provided as a query parameter. (1 Grade)
// o URL: GET /user/getByName

app.get('/user/getByName' , async (req, res, next)=>{
    try {
        
        // const user = req.body;
        // user id
        let userName = req.query.name;
        //read users file
        const data =await fs.readFile(usersFile, 'utf8');
        let users = JSON.parse(data);

        //find user has the same name

        let existUser = users.find((user)=>{
            return user.name === userName;

        })
        if (!existUser){
            res.status(409).json({
                mesg:'user not found',
            })
            return;
        };


        res.status(200).json({user:existUser})




        
    } catch (error) {
         res.status(500).json({
            mesg:'Internal Server Error',
            erroe:error.message
        })
        
    }

})



// Create an API that gets all users from the JSON file. (0.5 Grade)
// o URL: GET /user


app.get('/users' , async (req, res, next)=>{
    try {
        
        // const user = req.body;
        // // user id
        // let userName = req.query.name;
        // //read users file
        const data =await fs.readFile(usersFile, 'utf8');
        let users = JSON.parse(data);

        //find user has the same name

        // let existUser = users.find((user)=>{
        //     return user.name === userName;

        // })
        // if (!existUser){
        //     res.status(409).json({
        //         mesg:'user not found',
        //     })
        //     return;
        // };


        res.status(200).json({users:users})




        
    } catch (error) {
         res.status(500).json({
            mesg:'Internal Server Error',
            erroe:error.message
        })
        
    }

})


// 6. Create an API that filters users by minimum age. (1 Grade)
// o URL: GET /user/filter


app.get('/user/filter' , async (req, res, next)=>{
    try {
        
        // const user = req.body;
        // user id
        let  userAge = +req.query.minAge;
        //read users file
        const data =await fs.readFile(usersFile, 'utf8');
        let users = JSON.parse(data);

        //find user has minAge

        let filteredUser = users.filter((user)=>{
            return user.age >= userAge;

        })
        if (filteredUser.length === 0){
            res.status(404).json({
                mesg:'user not found',
            })
            return;
        };


        res.status(200).json({users:filteredUser})

    } catch (error) {
         res.status(500).json({
            mesg:'Internal Server Error',
            erroe:error.message
        })
        
    }

})


// Create an API that gets User by ID. (0.5 Grade)
// o URL: GET /user/:id

app.get('/user/:id', async (req, res, next)=>{
    try {
        let userId = req.params.id;
        //read users file
        const data =await fs.readFile('usersFile', 'utf-8');
        let users = JSON.parse(data);

        //find user by Id

        let user = users.find((user)=>{
            return user.id === userId;
        })

        if(!user){
            res.status(404).json({
                msg:"user not found"
            })
            return ;

        }

        res.status(200).json({
            user:user
        })


        
    } catch (error) {
        
    }
})


//not found response

app.all('/*d', (req,res)=>{
    res.status(404).json({msg:`YOUR URL ${req.url} IS INVALID`})
})


app.listen(3000, ()=>[
    console.log('server is running on port 3000')
    
])







