const searchByName = document.getElementById('searchByName');
const searchByFirstLetter = document.getElementById('searchByFirstLetter');
let timeoutId;

if (!document.getElementById('results')) {
    const resultsDiv = document.createElement('div');
    resultsDiv.id = 'results';
    resultsDiv.className = 'row mx-5';
    document.getElementById('search').after(resultsDiv);
}

const results = document.getElementById('results');

searchByName.addEventListener('input', function () {
    let query = this.value;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
        searchMeals(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    }, 500);
});

searchByFirstLetter.addEventListener('input', function () {
    let letter = this.value[0] || '';
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
        if (letter) {
            searchMeals(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
        }
    }, 500);
});

async function searchMeals(url) {
    results.innerHTML = `
        <div class="col-12 d-flex justify-content-center align-items-center" style="min-height: 300px;">
            <div class="spinner-border text-light" style="width: 40px; height: 40px;" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>
    `;
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);
    let meals = data.meals;
    results.innerHTML = "";
    if (meals) {
        meals.forEach(meal => {
            let mealBox = `
                <div class="col-sm-12 col-md-6 col-lg-3 g-4">
                    <div class="meal-box position-relative overflow-hidden" onclick="openRecipe('${meal.idMeal}')">
                        <img src="${meal.strMealThumb}" class="rounded-2 w-100 d-block" alt="">
                        <div class="meal-overlay position-absolute rounded-2 left-0 w-100 h-100 fw-medium">${meal.strMeal}</div>
                    </div>
                </div>
            `;
            results.innerHTML += mealBox;
        });
    } else {
        results.innerHTML = '<div class="col-12 text-white text-center py-5">No result found</div>';
    }
}

function openRecipe(mealId) {
    window.location.href = `recipe.html?id=${mealId}`;
}