const elements = document.getElementById('elements');
const recipeDetails = document.getElementById('recipeDetails');

if (elements) {
    async function getElements() {
        elements.innerHTML = `
        <div class="col-12 d-flex justify-content-center align-items-center vh-100">
            <div class="spinner-border text-light" style="width: 40px; height: 40px;" role="status">
            <span class="visually-hidden">Loading...</span>
            </div>
        </div>
        `;

        let response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
        let data = await response.json();
        console.log(data);

        let meals = data.meals;
        elements.innerHTML = "";

        meals.forEach(meal => {
            let mealBox = `
            <div class="col-sm-12 col-md-6 col-lg-3 g-4">
                <div class="meal-box position-relative overflow-hidden" style="cursor: pointer;" onclick="openRecipe('${meal.idMeal}')">
                    <img src=${meal.strMealThumb} class="rounded-2 w-100 d-block" alt="">
                    <div class="meal-overlay position-absolute rounded-2 left-0 w-100 h-100 fw-medium">${meal.strMeal}</div>
                </div>
            </div>`
            elements.innerHTML += mealBox;
        })
    }

    function openRecipe(mealId) {
        window.location.href = `recipe.html?id=${mealId}`;
    }

    getElements();
}


if (recipeDetails) {
    async function getRecipeDetails() {
        recipeDetails.innerHTML = `
        <div class="col-12 d-flex justify-content-center align-items-center vh-100">
            <div class="spinner-border text-light" style="width: 40px; height: 40px;" role="status">
            <span class="visually-hidden">Loading...</span>
            </div>
        </div>
        `;

        const urlParams = new URLSearchParams(window.location.search);
        const mealId = urlParams.get('id');

        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
        let data = await response.json();
        console.log(data);

        let meal = data.meals[0];

        let ingredients = '';
        for (let i = 1; i <= 20; i++) {
            if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`].trim() !== '') {
                ingredients += `<span class="recipesP m-1">${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}</span>`;
            }
        }

        let mealContent = `
            <div class="row">
                <div class="col-12 col-lg-4">
                    <img src="${meal.strMealThumb}" class="rounded-2 w-100 d-block" alt="">
                    <h3>${meal.strMeal}</h3>
                </div>
                <div class="col-12 col-lg-8 px-lg-4">
                    <h3>Instructions</h3>
                    <p>${meal.strInstructions}</p>
                    <h2>Area : <span>${meal.strArea}</span></h2>
                    <h2>Category : <span>${meal.strCategory}</span></h2>
                    <h2>Recipes :</h2>
                    <div class="recipesBtn p-1">
                        ${ingredients}
                    </div>
                    <h2>Tags :</h2>
                    <div class="py-3">
                        <a href="${meal.strSource}" target="_blank" class="btn btn-success">Source</a>
                        <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">Youtube</a>
                    </div>
                </div>
            </div>
        `;

        recipeDetails.innerHTML = mealContent;
    }

    getRecipeDetails();
}