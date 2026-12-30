var ingredients = document.getElementById("default").innerHTML;
var instructions = document.getElementById("instructions").innerHTML;
var nutrition = document.getElementById("nutrition").innerHTML;
var tips = document.getElementById("tips").innerHTML;


function showIngredients() {
    document.getElementById("default").innerHTML = ingredients;
}

function showInstructions() {
    document.getElementById("default").innerHTML = instructions;
}

function showNutrition() {
    document.getElementById("default").innerHTML = nutrition;
}

function showTips() {
    document.getElementById("default").innerHTML = tips;
}


var meals = [
    {
        name: "Classic Beef Burger",
        description: "Juicy homemade beef burger with fresh toppings",
        image: "burger.avif",
        rating: "4.6",
        reviews: "(124 reviews)",
        prepTime: "15 min",
        cookTime: "20 min",
        servings: "4 people",
        country:"America",
        ingredients: [
    "500g ground beef (80/20)",
    "4 burger buns",
    "4 slices cheddar cheese",
    "Lettuce leaves",
    "Tomato slices",
    "Red onion, sliced",
    "Pickles"
],
instructions: [
    "Form the beef into patties.",
    "Season with salt and pepper.",
    "Cook the patties.",
    "Add cheese.",
    "Toast the buns.",
    "Assemble the burgers."
],
tips: [
    "Don't press down on burgers while cooking.",
    "Make an indent in the center.",
    "Let patties rest before serving.",
    "Toast buns for better texture."
]
    },



    {
        name: "Chicken Stir-Fry",
        description: "Quick and healthy stir-fry with colorful vegetables",
        image: "rice.avif",
        rating: "4.8",
        reviews: "(98 reviews)",
        prepTime: "15 min",
       cookTime: "15 min",
       servings: "4 people",
       country:"Asia",
       ingredients: [
    "500g chicken breast",
    "Bell peppers",
    "Carrots",
    "Soy sauce",
    "Garlic",
    "Rice"
],
instructions: [
    "Cut the chicken into pieces.",
    "Chop the vegetables.",
    "Cook the chicken.",
    "Add vegetables and soy sauce.",
    "Serve with rice."
],
tips: [
    "Cut chicken into small pieces.",
    "Use high heat.",
    "Don't overcook the vegetables."
]
        
    }
    //mmkn azawed hena aktar mn object alli hia al wagabat blnsbali w htshtghal bardo bs ana 3amel two meals bas 3shan there is no time but it will be the same steps inshallah
];


function randomMeal() {

    var index = Math.floor(Math.random() * meals.length);
    //al line alli foo2 fl function de from ai 3shan msh 3aref ezay ygeb 7aga random so far

    document.getElementById("mealName").innerHTML = meals[index].name;

    document.getElementById("mealDescription").innerHTML = meals[index].description;

     document.getElementById("mealImage").src = meals[index].image;

     document.getElementById("mealRating").innerHTML = meals[index].rating;

     document.getElementById("mealReviews").innerHTML = meals[index].reviews;

     document.getElementById("prepTime").innerHTML = meals[index].prepTime;

    document.getElementById("cookTime").innerHTML = meals[index].cookTime;

     document.getElementById("servings").innerHTML = meals[index].servings;

     document.getElementById("country").innerHTML = meals[index].country;









ingredients = "";

for (var i = 0; i < meals[index].ingredients.length; i++) {

    var item = meals[index].ingredients[i];


//////////////////////////////////////////////////////////////////////////////////
    var number = i + 1;

    var circle = '<span class="number">' + number + '</span>';

    var listItem = '<li class="mb-3">' + circle + " " + item + '</li>';

    ingredients = ingredients + listItem;

}

ingredients = '<ol class="list-unstyled">' + ingredients + '</ol>';
//////////////////////////////////////////////////////////////////////////////////////////

// msh fahem lines dool w i couldn't do them by myself m7tag afhmhom





document.getElementById("default").innerHTML = ingredients;









instructions = "";

for (var i = 0; i < meals[index].instructions.length; i++) {

    var item = meals[index].instructions[i];

    var listItem = "<li>" + item + "</li>";

    instructions = instructions + listItem;

}

instructions = "<ol>" + instructions + "</ol>";







tips = "";

for (var i = 0; i < meals[index].tips.length; i++) {

    var item = meals[index].tips[i];

    var tipItem = "<p>" + item + "</p>";

    tips = tips + tipItem;

}
}

///m7tag afham bas al for loop ana fahem l7ad ma by5tar awl index fl array bta3 al instruction aw al tip gowa al arary bta3 al meal
//awl index de b3ttbar an awl laffa al i b zero
//msh fahem alli b3d keda and i need to ask 3alehom


