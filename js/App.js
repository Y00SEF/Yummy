// Get All Element From Html
const detiels = document.getElementById("detiels");
const layer = document.getElementById("layer");
const row = document.getElementById("row");
const mealImage = document.getElementById("mealimage");
const mealname = document.getElementById("mealname");
const mealdes = document.getElementById("mealdes");
const mealarea = document.getElementById("mealarea");
const mealcat = document.getElementById("mealcat");
const mealSource = document.getElementById("mealsource");
const mealYoutube = document.getElementById("mealyoutube");
const recipes = document.getElementById("Recipes");
const category = document.getElementById("category");
const area = document.getElementById("area");
const ingredient = document.getElementById("ingredient");
const serachName = document.getElementById("serachName");
const searchLetter = document.getElementById("searchLetter");
const rowData = document.getElementById("rowData");
const searchContainer = document.getElementById("searchContainer");
const inputs = document.getElementById("inputs");
const logo = document.getElementById("logo");
const filteredIngredient = document.getElementById("filteredIngredient");
const filteredCategory = document.getElementById("filteredCategory");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const phoneInput = document.getElementById("phoneInput");
const ageInput = document.getElementById("ageInput");
const passInput = document.getElementById("passInput");
const repassInput = document.getElementById("repassInput");
const warning = document.getElementById("warning");
const warningEmail = document.getElementById("warningEmail");
const warningPhone = document.getElementById("warningPhone");
const warningAge = document.getElementById("warningAge");
const warningPassord = document.getElementById("warningPassord");
const warningRePass = document.getElementById("warningRePass");
const button = document.getElementById("button");
const contactUs = document.getElementById("contactUs");
const dialog = document.getElementById("dialog");
const close = document.getElementById("close");
let submitBtn;


// Functions For Run The Side Bar By Jquere
$(document).ready(() => {
  getItemApi("").then(() => {
    $(".spinner").fadeOut(500);
    $("body").css("overflow", "visible");
  });
});

function openSideNav() {
  $(".side-nav-menu").animate(
    {
      left: 0,
    },
    500
  );

  $(".open-close-icon").removeClass("fa-align-justify");
  $(".open-close-icon").addClass("fa-x");

  for (let i = 0; i < 5; i++) {
    $(".links li")
      .eq(i)
      .animate(
        {
          top: 0,
        },
        (i + 5) * 100
      );
  }
}

function closeSideNav() {
  let boxWidth = $(".side-nav-menu .nav-tab").outerWidth();
  $(".side-nav-menu").animate(
    {
      left: -boxWidth,
    },
    500
  );

  $(".open-close-icon").addClass("fa-align-justify");
  $(".open-close-icon").removeClass("fa-x");

  $(".links li").animate(
    {
      top: 300,
    },
    500
  );
}

closeSideNav();
$(".side-nav-menu i.open-close-icon").click(() => {
  if ($(".side-nav-menu").css("left") == "0px") {
    closeSideNav();
  } else {
    openSideNav();
  }
});


// Functions For active links in sidebar

function hideAll() {
  row.classList.add("d-none");
  category.classList.add("d-none");
  area.classList.add("d-none");
  ingredient.classList.add("d-none");
  detiels.classList.add("d-none");
  inputs.classList.add("d-none");
  serachName.classList.add("d-none");
  searchLetter.classList.add("d-none");
  filteredArea.classList.add("d-none");
  filteredCategory.classList.add("d-none");
  filteredIngredient.classList.add("d-none");
}

function goToHome() {
  hideAll();
  row.classList.remove("d-none");
  contactUs.classList.add("d-none");

}

function showInputsSearch() {
  hideAll();
  inputs.classList.remove("d-none");
  serachName.classList.remove("d-none");
  searchLetter.classList.remove("d-none");
  contactUs.classList.add("d-none");
  

}

function showCategory() {
  hideAll();
  category.classList.remove("d-none");
    contactUs.classList.add("d-none");


}

function showArea() {
  hideAll();
  area.classList.remove("d-none");
  contactUs.classList.add("d-none");

}

function showIngredient() {
  hideAll();
  ingredient.classList.remove("d-none");
  contactUs.classList.add("d-none");

}

function showContactUs() {
  hideAll();
  contactUs.classList.remove("d-none");
}
// Functions For Search Inputs
serachName.addEventListener("input", function () {
  getItemApi(serachName.value);
  row.classList.remove("d-none");
  showLoading();
});
searchLetter.addEventListener("input", function () {
  searchLetter.value = searchLetter.value.slice(0, 1); 
  getItemApi(searchLetter.value);
  row.classList.remove("d-none");
  showLoading();
});
//
async function serchbyLetter(letter) {
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
  );

  if (response.ok) {
    let data = await response.json();
    showData(data.meals);
  }
}
/*Api For Search Section */

async function getItemApi(search) {
  showLoading();
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
  );

  if (response.ok) {
    let data = await response.json();
    hideLoading();

    showData(data.meals);
  } else {
    console.log("error");
  }
}
getItemApi("");
async function getdeteilsApi(id) {
  showLoading();

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );

  if (response.ok) {
    let data = await response.json();
    hideLoading();

    clasess(data);
    row.classList.add("d-none");
    category.classList.add("d-none");
    area.classList.add("d-none");
    ingredient.classList.add("d-none");
    inputs.classList.add("d-none");
    serachName.classList.add("d-none");
    searchLetter.classList.add("d-none");
    filteredArea.classList.add("d-none");
    filteredCategory.classList.add("d-none");
    filteredIngredient.classList.add("d-none");
  }
}

function showData(arr) {
  if (!arr);
  if (!arr || arr.length === 0) {
    row.innerHTML = `
      <div class="text-center w-100 mt-5">
        <h2 class="text-danger">No results found</h2>
      </div>
    `;
  }

  let cartona = "";

  for (let i = 0; i < arr.length; i++) {
    cartona += `
    <div class="col-md-3 food overflow-hidden mt-5 position-relative">

      <div class="innerr">
        <img class="w-100" src="${arr[i].strMealThumb}" alt="" />
      </div>

      <div
        onclick='getdeteilsApi(${arr[i].idMeal})'

        class="slide bg-opacity-75 text-black cursor-pointer bg-white position-absolute top-0 w-100 h-100 d-flex justify-content-center align-items-center"
      >
        <h1>${arr[i].strMeal}</h1>
      </div>

    </div>
    `;
  }

  row.innerHTML = cartona;
}

function clasess(data) {
  detiels.classList.remove("d-none");
  row.classList.add("d-none");
  category.classList.add("d-none");
  area.classList.add("d-none");
  ingredient.classList.add("d-none");

  mealImage.setAttribute("src", `${data.meals[0].strMealThumb}`);
  mealname.innerHTML = `${data.meals[0].strMeal}`;
  mealdes.innerHTML = `${data.meals[0].strInstructions}`;
  mealarea.innerHTML = `${data.meals[0].strArea}`;
  mealcat.innerHTML = `${data.meals[0].strCategory}`;
  mealSource.setAttribute("href", `${data.meals[0].strSource}`);
  mealYoutube.setAttribute("href", `${data.meals[0].strYoutube}`);

  // Loop For Display Ingredients

  let lists = "";

  for (let i = 1; i <= 20; i++) {
    let mealmes = data.meals[0][`strMeasure${i}`];
    let mealing = data.meals[0][`strIngredient${i}`];

    if (mealmes && mealing) {
      lists += `
      <li class="bg-primary ll p-2 fs-5 m-2 rounded-pill">
        ${mealmes} ${mealing}
      </li>`;
    }
  }

  recipes.innerHTML = lists;
  serachName.classList.add("d-none");
  searchLetter.classList.add("d-none");
}

/*Api For Category Section */

async function catApi() {
  showLoading();

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/categories.php`
  );

  if (response.ok) {
    let data = await response.json();
    hideLoading();

    displayCat(data.categories);
  }
}
catApi();

function displayCat(arr) {
  let cartona = "";

  for (let i = 0; i < arr.length; i++) {
    cartona += `

    <div  class="col-md-3 food overflow-hidden rounded mt-5 position-relative">

      <div class="innerr">
        <img class="w-100" src="${arr[i].strCategoryThumb}" alt="" />
      </div>

      <div
      
      onclick="mealsApi('${arr[i].strCategory}')"
        class="slide bg-opacity-75 text-black cursor-pointer bg-white position-absolute top-0 w-100 h-100 d-flex justify-content-center flex-column align-items-center text-center"
      >
        <h3>${arr[i].strCategory}</h3>
        <p>${
          arr[i].strCategoryDescription.split(" ").slice(0, 15).join(" ") +
          "..."
        }</p>
      </div>

    </div>
    
    
    `;
  }

  category.innerHTML = cartona;
}

async function mealsApi(meal) {
  showLoading();
  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${meal}`
  );

  if (response.ok) {
    let data = await response.json();
    hideLoading();

    displayMeals(data.meals);
  }
}

function displayMeals(arr) {
  let display = "";
  for (i = 0; i < arr.length; i++) {
    display += `
    <div class="col-md-3 food overflow-hidden mt-5 position-relative">

      <div class="innerr">
        <img class="w-100" src="${arr[i].strMealThumb}" alt="" />
      </div>

      <div
        onclick='getdeteilsApi(${arr[i].idMeal})'

        class="slide bg-opacity-75 text-black cursor-pointer bg-white position-absolute top-0 w-100 h-100 d-flex justify-content-center align-items-center text-center fs-6"
      >
        <p class="fs-4">${arr[i].strMeal}</p>
      </div>

    </div>
    `;
  }
  hideAll();
  filteredCategory.classList.remove("d-none");
  filteredCategory.innerHTML = display;
}

/*Api For Area Section */

async function areaApi() {
  showLoading();

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
  );
  if (response.ok) {
    let data = await response.json();
    hideLoading();

    displayArea(data.meals);
  }
}
areaApi();

function displayArea(arr) {
  let display = "";
  for (i = 0; i < arr.length; i++) {
    display += `
    <div
    onclick="filterAreaApi('${arr[i].strArea}')"
     class="col-md-3 food text-center cursor-pointer mt-5 position-relative">

      <div class="innerr">
        <p class="fs-1"><i class="fa-solid fa-globe"></i></p>

      <p>${arr[i].strArea}</p>
      </div>

      

    </div>
    `;
  }
  area.innerHTML = display;
}

async function filterAreaApi(can) {
  showLoading();

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${can}`
  );
  if (response.ok) {
    let data = await response.json();
    hideLoading();

    displayFilterArea(data.meals);
  }
}

function displayFilterArea(arr) {
  let display = "";
  for (i = 0; i < arr.length; i++) {
    display += `
    <div class="col-md-3 food overflow-hidden mt-5 position-relative">

      <div class="innerr">
        <img class="w-100" src="${arr[i].strMealThumb}" alt="" />
      </div>

      <div
        onclick='getdeteilsApi(${arr[i].idMeal})'

        class="slide bg-opacity-75 text-black cursor-pointer bg-white position-absolute top-0 w-100 h-100 d-flex justify-content-center align-items-center text-center fs-6"
      >
        <p class="fs-4">${arr[i].strMeal}</p>
      </div>

    </div>
    `;
  }
  hideAll();
  filteredArea.classList.remove("d-none");
  filteredArea.innerHTML = display;
}

/*Api For Ingredient Section */

async function ingredientApi() {
  showLoading();

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
  );
  if (response.ok) {
    let data = await response.json();
    hideLoading();

    displayingredient(data.meals);
  }
}
ingredientApi();

function displayingredient(arr) {
  let display = "";
  for (i = 0; i < arr.length && i < 20; i++) {
    display += `
    <div
    onclick="ingreApi('${arr[i].strIngredient}')"
     class="col-md-3 food text-center cursor-pointer mt-5 position-relative">

      <div class="innerr">
        <p class="fs-1"><i class="fa-solid fa-bowl-food"></i></p>

      <p>${arr[i].strIngredient}</p>
      </div>

      

    </div>
    `;
  }
  ingredient.innerHTML = display;
}

async function ingreApi(ingre) {
  showLoading();

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingre}`
  );

  if (response.ok) {
    let data = await response.json();
    hideLoading();

    displayIngre(data.meals);
  }
}

function displayIngre(arr) {
  let ingre = "";
  for (i = 0; i < arr.length; i++) {
    ingre += `
    <div class="col-md-3 food overflow-hidden mt-5 position-relative">

      <div class="innerr">
        <img class="w-100" src="${arr[i].strMealThumb}" alt="" />
      </div>

      <div
        onclick='getdeteilsApi(${arr[i].idMeal})'

        class="slide bg-opacity-75 text-black cursor-pointer bg-white position-absolute top-0 w-100 h-100 d-flex justify-content-center align-items-center text-center fs-6"
      >
        <p class="fs-4">${arr[i].strMeal}</p>
      </div>

    </div>
    
    `;
    hideAll();
    filteredIngredient.classList.remove("d-none");
    filteredIngredient.innerHTML = ingre;
  }
}

function closeModal() {
  dialog.classList.add("d-none");
}

// Validation For All Inputs From Contact Us Section

function validName() {
  let text = nameInput.value;
  let pattern = /^[a-zA-Z0-9_]{5,20}$/;

  if (pattern.test(text)) {
    nameInput.classList.remove("is-invalid");
    nameInput.classList.add("is-valid");
    warning.classList.add("d-none");

    return true;
  } else {
    nameInput.classList.remove("is-valid");
    nameInput.classList.add("is-invalid");
    warning.classList.remove("d-none");

    return false;
  }
}

function validEmail() {
  let text = emailInput.value;
  let pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (pattern.test(text)) {
    emailInput.classList.remove("is-invalid");
    emailInput.classList.add("is-valid");
    warningEmail.classList.add("d-none");

    return true;
  } else {
    emailInput.classList.remove("is-valid");
    emailInput.classList.add("is-invalid");
    warningEmail.classList.remove("d-none");

    return false;
  }
}

function validphone() {
  let text = phoneInput.value;
  let pattern = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/gim;

  if (pattern.test(text)) {
    phoneInput.classList.remove("is-invalid");
    phoneInput.classList.add("is-valid");
    warningPhone.classList.add("d-none");

    return true;
  } else {
    phoneInput.classList.remove("is-valid");
    phoneInput.classList.add("is-invalid");
    warningPhone.classList.remove("d-none");

    return false;
  }
}
function validAge() {
  let text = ageInput.value;
  let pattern = /^\d{1,2}$/;

  if (pattern.test(text)) {
    ageInput.classList.remove("is-invalid");
    ageInput.classList.add("is-valid");
    warningAge.classList.add("d-none");

    return true;
  } else {
    ageInput.classList.remove("is-valid");
    ageInput.classList.add("is-invalid");
    warningAge.classList.remove("d-none");

    return false;
  }
}

function validPass() {
  let text = passInput.value;
  let pattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  if (pattern.test(text)) {
    passInput.classList.remove("is-invalid");
    passInput.classList.add("is-valid");
    warningPassord.classList.add("d-none");

    return true;
  } else {
    passInput.classList.remove("is-valid");
    passInput.classList.add("is-invalid");
    warningPassord.classList.remove("d-none");

    return false;
  }
}

function validRePass() {
  let text = repassInput.value;
  let pass = passInput.value;
  if (text == pass) {
    repassInput.classList.remove("is-invalid");
    repassInput.classList.add("is-valid");
    warningRePass.classList.add("d-none");

    return true;
  } else {
    repassInput.classList.remove("is-valid");
    repassInput.classList.add("is-invalid");
    warningRePass.classList.remove("d-none");

    return false;
  }
}

// Valid For open Button 
function checkAll() {
  if (
    validName() &&
    validEmail() &&
    validAge() &&
    validPass() &&
    validRePass() &&
    validphone()
  ) {
    button.removeAttribute("disabled");
  } else {
    button.setAttribute("disabled", true);
  }
}

nameInput.addEventListener("input", checkAll);
emailInput.addEventListener("input", checkAll);
phoneInput.addEventListener("input", checkAll);
ageInput.addEventListener("input", checkAll);
passInput.addEventListener("input", checkAll);
repassInput.addEventListener("input", checkAll);

button.addEventListener("click", function () {
  dialog.classList.remove("d-none");
});

// Functions For Loading Icon to Run It
function showLoading() {
  document.getElementById("loading").style.display = "flex";
}

function hideLoading() {
  document.getElementById("loading").style.display = "none";
}
