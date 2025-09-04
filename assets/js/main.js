let db;

async function getCallApi() {
    try {

        await axios.get("https://68b6e29e73b3ec66cec30a00.mockapi.io/Details/Products").then((res) => {
            let productGrid = document.querySelector(".product-grid")
            db = res.data
            db.map((item) => {
                productGrid.innerHTML += `
                                <div class="product-card">

                    <div class="product-image">
                        <img src="${item.image}" alt="">
                        <span class="badge sale">SALE</span>

                        <div class="hover-icons">
                            <button onclick="getAddWishlist('${item.id}')" class="wishlist"><i class="fa-regular fa-heart"></i></button>
                            <button class="quick View"><i class="fa-regular fa-eye"></i></button>
                            <button class="compare"><i class="fa-solid fa-code-compare"></i></button>
                            <button class="quick View"><i class="fa-solid fa-basket-shopping"></i></button>
                        </div>

                    </div>
                    <div class="product-info">

                        <h4 class="name">${item.title}"</h4>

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

                </div>`

            })
        });

    } catch (error) {
        console.log(error);

    }
}
getCallApi()


function getAddWishlist(id) {
    let result = db.find((item) => item.id == id)
    if (result) {
        let getWishlist = JSON.parse(localStorage.getItem("wishlist")) || []
        let checkWishlist = getWishlist.find((item) => item.id == id)
        if (checkWishlist) {
            alert("Wishlist daxil edilib")

        } else {
            getWishlist.push(result)
            localStorage.setItem("wishlist", JSON.stringify(getWishlist))
        }

    }

}



















// const track = document.querySelector('.carousel-track');
// const slides = Array.from(document.querySelectorAll('.carousel-slide'));
// const prevBtn = document.getElementById('prevBtn');
// const nextBtn = document.getElementById('nextBtn');

// let currentIndex = 0;
// const totalSlides = slides.length;

// function updateCarousel() {
//     const slideWidth = slides[0].offsetWidth;
//     track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
// }

// // İrəli düyməsi
// nextBtn.addEventListener('click', () => {
//     if (currentIndex < totalSlides - 1) {
//         currentIndex++;
//     } else {
//         currentIndex = 0; // axırıncıdan sonra başa qayıtsın
//     }
//     updateCarousel();
// });

// // Geri düyməsi
// prevBtn.addEventListener('click', () => {
//     if (currentIndex > 0) {
//         currentIndex--;
//     } else {
//         currentIndex = totalSlides - 1; // başdan geriyə getsin
//     }
//     updateCarousel();
// });

// Smooth animasiya


//   // All Categories click Js
// const tabBtns =document.querySelectorAll(".tab-btn");
// const tabContents=document.querySelectorAll(".categories-mega");

// console.log(tabBtns);

// tabBtns.forEach((btn,index)=>{
//   btn.addEventListener("click",()=>{

//     tabBtns.forEach((b)=>b.classList.remove("tab-active-btn"));

//     btn.classList.add("tab-active-btn");

//     tabContents.forEach((content)=>{
//       content.classList.remove("column-active")
//     })

//     tabContents[index].classList.add("column-active")
//   })
// })


// // Engilish and dolar menu click Js
// const btn1 = document.getElementById("dropdownBtn1");
// const language = document.getElementById("dropdownList1");
// const btn2 = document.getElementById("dropdownBtn2");
// const currency = document.getElementById("dropdownList2");

// btn1.addEventListener("click", () => {
//     currency.classList.remove("visible");
//     language.classList.toggle("visible");
// });

// btn2.addEventListener("click", () => {
//     language.classList.remove("visible");
//     currency.classList.toggle("visible");
// });


// //-------------------------------Carousel-------------------------------
// const slides = document.querySelectorAll('.hero-slide');
// const dots = document.querySelectorAll('.dot');
// const prev = document.querySelector('.prev');
// const next = document.querySelector('.next');
// const slideContainer = document.querySelector('.hero-slide-container');

// let currentIndex = 0;
// let slideInterval = setInterval(nextSlide, 5000);

// function showSlide(index) {
//     slides.forEach((slide, i) => {
//         slide.classList.remove('active');
//         dots[i].classList.remove('active');
//     });

//     slides[index].classList.add('active');
//     dots[index].classList.add('active');
//     currentIndex = index;
// }

// function nextSlide() {
//     let nextIndex = (currentIndex + 1) % slides.length;
//     showSlide(nextIndex);
// }

// function prevSlide() {
//     let prevIndex = (currentIndex - 1 + slides.length) % slides.length;
//     showSlide(prevIndex);
// }

// dots.forEach(dot => {
//     dot.addEventListener('click', () => {
//         let index = parseInt(dot.getAttribute('data-slide'));
//         showSlide(index);
//         resetInterval();
//     });
// });

// next.addEventListener('click', () => {
//     nextSlide();
//     resetInterval();
// });

// prev.addEventListener('click', () => {
//     prevSlide();
//     resetInterval();
// });

// slideContainer.addEventListener('mouseenter', () => {
//     clearInterval(slideInterval);
// });

// slideContainer.addEventListener('mouseleave', () => {
//     slideInterval = setInterval(nextSlide, 5000);
// });

// function resetInterval() {
//     clearInterval(slideInterval);
//     slideInterval = setInterval(nextSlide, 5000);
// } 