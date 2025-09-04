function getLocalCheckWishlist() {
    try {
        let productGrid = document.querySelector(".product-grid");
        productGrid.innerHTML = "";

        let getlocalFindWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

        if (getlocalFindWishlist.length > 0) {
            getlocalFindWishlist.map((item) => {
                productGrid.innerHTML += `
                   <div class="product-card">
                    <div class="product-image">
                        <img src="${item.image}" alt="">
                        <span class="badge sale">SALE</span>

                        <div class="hover-icons">
                            <button class="Quick View"><i class="fa-regular fa-eye"></i></button>
                            <button class="Quick View"><i class="fa-solid fa-basket-shopping"></i></button>
                            <button onclick="removeWishlist('${item.id}')" class="trash-btnn"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h4 class="name">${item.title}</h4>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-regular fa-star"></i>
                        </div>
                        <div class="price">
                            <span class="current">${item.price} $ </span>
                            <span class="old">${item.discountPrice} $ </span>
                        </div>
                    </div>
                </div>`;
            });
        } else {

            productGrid.innerHTML = '<h4 class="wishlist-text">Your wishlist is empty.</h4>';
        }

    } catch (error) {
        console.log(error);
    }
}
getLocalCheckWishlist();

function removeWishlist(id) {
    let getlocalFindWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let createWishlist = getlocalFindWishlist.filter((item) => item.id != id);
    localStorage.setItem("wishlist", JSON.stringify(createWishlist));
    getLocalCheckWishlist();
}







// /* <button class="Compare"><i class="fa-solid fa-code-compare"></i></button>  */







