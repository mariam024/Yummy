const ingredients = document.getElementById('ingredients');
const ingredientMeals = document.getElementById('ingredientMeals');

if (ingredients) {
    async function getIngredients() {
        ingredients.innerHTML = `
            <div class="col-12 d-flex justify-content-center align-items-center vh-100">
                <div class="spinner-border text-light" style="width: 40px; height: 40px;" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
        `;

        let response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list');
        let data = await response.json();
        console.log(data);

        let ingredientList = data.meals.slice(0, 20); // أول 20 مكون بس
        ingredients.innerHTML = "";

        ingredientList.forEach(ingredient => {
            let ingredientBox = `
                <div class="col-sm-12 col-md-6 col-lg-3 g-4">
                    <div class="meal-box position-relative overflow-hidden text-center p-3" onclick="openIngredient('${ingredient.strIngredient}')">
                        <i class="fa-solid fa-drumstick-bite fa-4x text-white my-3"></i>
                        <h3 class="text-white">${ingredient.strIngredient}</h3>
                        <p class="text-white-50" style="font-size: 14px;">${ingredient.strDescription ? ingredient.strDescription.split(' ').slice(0, 20).join(' ') + '...' : ''}</p>
                    </div>
                </div>
            `;
            ingredients.innerHTML += ingredientBox;
        });
    }

    function openIngredient(ingredientName) {
        window.location.href = `ingredientMeals.html?ingredient=${ingredientName}`;
    }

    getIngredients();
}

if (ingredientMeals) {
    async function getIngredientMeals() {
        ingredientMeals.innerHTML = `
            <div class="col-12 d-flex justify-content-center align-items-center vh-100">
                <div class="spinner-border text-light" style="width: 40px; height: 40px;" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
        `;

        const urlParams = new URLSearchParams(window.location.search);
        const ingredient = urlParams.get('ingredient');

        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
        let data = await response.json();
        console.log(data);

        let meals = data.meals;
        ingredientMeals.innerHTML = "";

        meals.forEach(meal => {
            let mealBox = `
                <div class="col-sm-12 col-md-6 col-lg-3 g-4">
                    <div class="meal-box position-relative overflow-hidden" onclick="openRecipe('${meal.idMeal}')">
                        <img src="${meal.strMealThumb}" class="rounded-2 w-100 d-block" alt="">
                        <div class="meal-overlay position-absolute rounded-2 left-0 w-100 h-100 fw-medium">${meal.strMeal}</div>
                    </div>
                </div>
            `;
            ingredientMeals.innerHTML += mealBox;
        });
    }

    function openRecipe(mealId) {
        window.location.href = `recipe.html?id=${mealId}`;
    }

    getIngredientMeals();
}