const details = document.querySelector("#product-details")
const title = document.querySelector("#product-title")
const thumbnail = document.querySelector("#product-thumbnail")
const price = document.querySelector("#product-price")
const description = document.querySelector("#product-description")
const rating = document.querySelector("#product-rating")




export const renderProducts = (products) => {

};


export const renderProductDetails = (product) => {
    console.log("product")
    details.innerHTML = ``
    details.classList.remove("hidden")
    
    product.title.textContent = `Essence Mascara Lash Princess`
    product.thumbnail.src = `https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp`
    product.price.textContent = `9.99`

};


