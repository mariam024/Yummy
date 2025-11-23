const categories = document.getElementById('categories');
const categoryMeals = document.getElementById('categoryMeals');

if (categories) {
    async function getCategories() {
        categories.innerHTML = `
            <div class="col-12 d-flex justify-content-center align-items-center vh-100">
                <div class="spinner-border text-light" style="width: 40px; height: 40px;" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
        `;

        let response = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
        let data = await response.json();
        console.log(data);

        let categoryList = data.categories;
        categories.innerHTML = "";

        categoryList.forEach(category => {
            let categoryBox = `
                <div class="col-sm-12 col-md-6 col-lg-3 g-4">
                    <div class="meal-box position-relative overflow-hidden" onclick="openCategory('${category.strCategory}')">
                        <img src="${category.strCategoryThumb}" class="rounded-2 w-100 d-block" alt="">
                        <div class="meal-overlay position-absolute rounded-2 left-0 w-100 h-100 fw-medium text-center d-flex flex-column justify-content-center p-2">
                            <h3 class="mb-2">${category.strCategory}</h3>
                            <p class="px-2 mb-0" style="font-size: 14px; line-height: 1.4; overflow: hidden;">${category.strCategoryDescription.split(' ').slice(0, 15).join(' ')}...</p>
                        </div>
                    </div>
                </div>
            `;
            categories.innerHTML += categoryBox;
        });
    }

    function openCategory(categoryName) {
        window.location.href = `categoryMeals.html?category=${categoryName}`;
    }

    getCategories();
}

// صفحة وجبات الكاتيجوري
if (categoryMeals) {
    async function getCategoryMeals() {
        categoryMeals.innerHTML = `
            <div class="col-12 d-flex justify-content-center align-items-center vh-100">
                <div class="spinner-border text-light" style="width: 40px; height: 40px;" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
            </div>
        `;

        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');

        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
        let data = await response.json();
        console.log(data);

        let meals = data.meals;
        categoryMeals.innerHTML = "";

        meals.forEach(meal => {
            let mealBox = `
                <div class="col-sm-12 col-md-6 col-lg-3 g-4">
                    <div class="meal-box position-relative overflow-hidden" onclick="openRecipe('${meal.idMeal}')">
                        <img src="${meal.strMealThumb}" class="rounded-2 w-100 d-block" alt="">
                        <div class="meal-overlay position-absolute rounded-2 left-0 w-100 h-100 fw-medium">${meal.strMeal}</div>
                    </div>
                </div>
            `;
            categoryMeals.innerHTML += mealBox;
        });
    }

    function openRecipe(mealId) {
        window.location.href = `recipe.html?id=${mealId}`;
    }

    getCategoryMeals();
}