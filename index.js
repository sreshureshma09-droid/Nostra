var sidenav = document.querySelector(".side-navbar");
var offercontainer = document.querySelector(".offer-container")

function showNavbar() {
  sidenav.style.left = "0"

}

function closeNavbar() {
  sidenav.style.left = "-60%"
}
function closeXicon() {
  offercontainer.style.display = "none"
}


let currentIndex = 0
const contents = document.querySelectorAll(".slider-content")
const maxIndex = contents.length - 1
if (contents.length > 0) {
  contents[0].classList.add("active");

  function nextImage() {
    currentIndex++

    if (currentIndex > maxIndex) {
      currentIndex = 0
    }
    contents.forEach(function (content) {
      content.classList.remove('active')
    })
    contents[currentIndex].classList.add('active')
  }
  setInterval(nextImage, 3000)
}

/************scroll bar*********/

const scrollContainer = document.querySelector('.new-arrivals');
if (scrollContainer) {
  let isDown = false;
  let startX;
  let scrollLeft;


  scrollContainer.addEventListener('mousedown', (e) => {
    isDown = true;
    scrollContainer.classList.add('active');
    startX = e.pageX - scrollContainer.offsetLeft;
    scrollLeft = scrollContainer.scrollLeft;
  });

  scrollContainer.addEventListener('mouseleave', () => {
    isDown = false;
    scrollContainer.classList.remove('active');
  });

  scrollContainer.addEventListener('mouseup', () => {
    isDown = false;
    scrollContainer.classList.remove('active');
  });

  scrollContainer.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollContainer.offsetLeft;
    const walk = (x - startX) * 2; // scroll speed
    scrollContainer.scrollLeft = scrollLeft - walk;
  });



}
/*****collection */
var productContainer = document.getElementById("products")
var search = document.getElementById("search")
var productlist = productContainer.querySelectorAll("div")


function hideProductScroll() {
  document.getElementById("products").style.display = "none";
}


search.addEventListener("keyup", function () {
  var enteredValue = event.target.value.toUpperCase()

  for (count = 0; count < productlist.length; count = count + 1) {
    var productname = productlist[count].querySelector("p").textContent

    if (productname.toUpperCase().indexOf(enteredValue) < 0) {
      productlist[count].style.display = "none"
    }
    else {
      productlist[count].style.display = "block"

    }
  }

})

/*******collection checkbox */

var checkboxes = document.querySelectorAll('.filter-checkbox');

checkboxes.forEach(function (checkbox) {
  checkbox.addEventListener('change', function () {
    filterProducts();
  });
});

function filterProducts() {
  var activeFilters = [];
  checkboxes.forEach(function (checkbox) {
    if (checkbox.checked) {
      activeFilters.push(checkbox.value.toUpperCase());
    }
  });

  for (var i = 0; i < productlist.length; i++) {
    var productName = productlist[i].querySelector("p").textContent.toUpperCase();
    var match = activeFilters.length === 0 || activeFilters.some(filter => productName.includes(filter));

    productlist[i].style.display = match ? "block" : "none";
  }
}
