local run instructions 

1. npm install 
2. node server.js

API URL

1.for create recipe 
POST - http://localhost:5000/api/recipes

raw data
{
    "title": "Grilled Cheese Sandwich",
    "ingredients": ["bread","butter"],
    "cookTime": "5 mins",
    "instructions": ["Butter the bread and grill for 3 minutes."]
}

2.for getting all the recipes
GET - http://localhost:5000/api/recipes

3.for updating
PUT - http://localhost:5000/api/recipes/:id

3.for deleting
DELETE - http://localhost:5000/api/recipes/:id