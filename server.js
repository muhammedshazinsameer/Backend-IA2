const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const { title } = require('process');
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());


const datapath = path.join(__dirname, 'data' , 'recipes.json');

function readRecipes(){
    const data = fs.readFileSync(datapath, 'utf-8');
    return JSON.parse(data);
}

function writeRecipes(recipes){
    fs.writeFileSync(datapath, JSON.stringify(recipes, null, 2));
}

//create a new recipe and vaidate input and push to json file
app.post('/api/recipes', (req, res) => {
    const recipes = readRecipes();
    const newRecipe = {
        id: Date.now().toString(),
        title,
        indgredients: [],
        instructions: [],
        cookTime: '',
        difficulty: 'medium'
    }
    if(!newRecipe.title || !newRecipe.cookTime||!newRecipe.instructions){
        return res.status(400).json({error: 'Title and cook time and instructions are required '});
    }
    //check for duplicate title by same user
    const duplicate = recipes.find(recipe => recipe.title === newRecipe.title);
    if(duplicate){
        return res.status(409).json({error: 'Recipe with this title already exists'});
    }
    recipes.push(newRecipe);
    writeRecipes(recipes);
    res.status(201).json(newRecipe);
});

//get all recipes from json file
app.get('/api/recipes', (req, res) => {
    const recipes = readRecipes();
    res.json(recipes);
});

//update a previous recipe by id
app.put('/api/recipes/:id', (req, res) => {
    const recipes = readRecipes();
    const recipeId = req.params.id;
    const recipeIndex = recipes.findIndex(recipe => recipe.id === recipeId);
    if(recipeIndex === -1){
        return res.status(404).json({error: 'Recipe not found'});
    }
    //accept all the fields to update , valiate  keeping title and id same
    const updatedRecipe = {
        ...recipes[recipeIndex],
        ...req.body,
        id: recipeId,
        title: recipes[recipeIndex].title
    };
    recipes[recipeIndex] = updatedRecipe;
    writeRecipes(recipes);
    res.json(updatedRecipe);
});
    
//delete a recipe by id
app.delete('/api/recipes/:id', (req, res) => {
    const recipes = readRecipes();
    const recipeId = req.params.id;
    const recipeIndex = recipes.findIndex(recipe => recipe.id === recipeId);    
    if(recipeIndex === -1){
        return res.status(404).json({error: 'Recipe not found'});
    }
    recipes.splice(recipeIndex, 1);
    writeRecipes(recipes);
    //give success messaege with status 200
    res.status(200).json({message: 'Recipe deleted successfully'});
});



//start the server

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
