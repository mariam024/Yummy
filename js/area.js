const areas = document.getElementById('areas');
const areaMeals = document.getElementById('areaMeals');

if (areas) {
    async function getAreas() {
        areas.innerHTML = `
            <div class="col-12 d-flex justify-content-center align-items-center vh-100">
                <div class="spinner-border text-light" style="width: 40px; height: 40px;" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
        `;

        let response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list');
        let data = await response.json();
        console.log(data);

        let areaList = data.meals;
        areas.innerHTML = "";

        areaList.forEach(area => {
            let areaBox = `
                <div class="col-sm-12 col-md-6 col-lg-3 g-4">
                    <div class="meal-box position-relative overflow-hidden text-center" onclick="openArea('${area.strArea}')">
                        <i class="fa-solid fa-house-laptop fa-4x text-white my-3"></i>
                        <h3 class="text-white">${area.strArea}</h3>
                    </div>
                </div>
            `;
            areas.innerHTML += areaBox;
        });
    }

    function openArea(areaName) {
        window.location.href = `areaMeals.html?area=${areaName}`;
    }

    getAreas();
}

if (areaMeals) {
    async function getAreaMeals() {
        areaMeals.innerHTML = `
            <div class="col-12 d-flex justify-content-center align-items-center vh-100">
                <div class="spinner-border text-light" style="width: 40px; height: 40px;" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
        `;

        const urlParams = new URLSearchParams(window.location.search);
        const area = urlParams.get('area');

        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
        let data = await response.json();
        console.log(data);

        let meals = data.meals;
        areaMeals.innerHTML = "";

        meals.forEach(meal => {
            let mealBox = `
                <div class="col-sm-12 col-md-6 col-lg-3 g-4">
                    <div class="meal-box position-relative overflow-hidden" onclick="openRecipe('${meal.idMeal}')">
                        <img src="${meal.strMealThumb}" class="rounded-2 w-100 d-block" alt="">
                        <div class="meal-overlay position-absolute rounded-2 left-0 w-100 h-100 fw-medium">${meal.strMeal}</div>
                    </div>
                </div>
            `;
            areaMeals.innerHTML += mealBox;
        });
    }

    function openRecipe(mealId) {
        window.location.href = `recipe.html?id=${mealId}`;
    }

    getAreaMeals();
}