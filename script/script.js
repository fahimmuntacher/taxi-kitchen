const categoryContainer = document.getElementById("category-container")

const fetchCategory = () => {
    fetch("https://taxi-kitchen-api.vercel.app/api/v1/categories").then(res => res.json()).then(data => {
        const categoryList= data.categories;
        categoryList.forEach(category => {
            const categoryName = category.categoryName;
            const categoryBtn = document.createElement("button")
            categoryBtn.innerHTML = `
                 <button id = "${category.id}" class="btn btn-block shadow btn-category">
            <img
              src="${category.categoryImg}"
              alt=""
              class="w-10"
            />${categoryName}
          </button>
            ` 
            categoryContainer.append(categoryBtn)
        });
    })
}

fetchCategory()