
let muneItems = [
    {
        name: "LASAL CHEESE",
        price: '$18.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food1.png'

    },
    {
        name: "JUMBO CRAB SHRIMP",
        price: '$24.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food2.png'

    },
    {
        name: "JUMBO CRAB SHRIMP",
        price: '$24.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food3.png',

    },
    {
        name: "CAPO STEAK",
        price: '$60.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food4.png'

    },
    {
        name: "ORGANIC FRUIT SALAD",
        price: '$8.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food5.png',

    },
    {
        name: "CHEESE PIZZA",
        price: '$18.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food6.png',

    },
    {
        name: "KOFTA MEAT",
        price: '$40.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food7.jpeg',

    },
    {
        name: "SPANISH PIES",
        price: '$14.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food8.jpeg',

    },
    {
        name: "CHEESE TOST",
        price: '$6.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food9.jpeg',

    },
    {
        name: "FRUIT SALAD",
        price: '$14.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food10.jpeg'

    },
    {
        name: "FRUIT SALAD",
        price: '$20.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food11.jpeg'

    },
    {
        name: "MEGA CHEESE PIZZA",
        price: '$30.00',
        dis: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, quos.',
        image: 'image/manu/food12.jpeg'

    },

]
// const menuData = [
//     {name:"LASAL CHEESE", price:"$18.00", img:"https://i.imgur.com/gzQqX0Z.jpg"},
//     {name:"JUMBO CRAB SHRIMP", price:"$24.00", img:"https://i.imgur.com/kp2iCqB.jpg"},
//     {name:"KOKTAIL JUICE", price:"$12.00", img:"https://i.imgur.com/c9kd5oC.jpg"},
//     {name:"CAPO STEAK", price:"$60.00", img:"https://i.imgur.com/JxvA6Wa.jpg"},
//     {name:"ORGANIC FRUIT SALAD", price:"$8.00", img:"https://i.imgur.com/Z8TzEpg.jpg"},
//     {name:"CHEESE PIZZA", price:"$18.00", img:"https://i.imgur.com/uVkVVK9.jpg"},

//     {name:"KOFTA MEAT", price:"$40.00", img:"https://i.imgur.com/0kT0JJa.jpg"},
//     {name:"SPANISH PIES", price:"$14.00", img:"https://i.imgur.com/gBfx2zS.jpg"},
//     {name:"CHEESE TOST", price:"$6.00", img:"https://i.imgur.com/hEL9rwv.jpg"},
//     {name:"FRUIT SALAD", price:"$14.00", img:"https://i.imgur.com/IH0dFXE.jpg"},
//     {name:"CHICKEN SHAWARMA", price:"$20.00", img:"https://i.imgur.com/f0Ni0F5.jpg"},
//     {name:"MEGA CHEESE PIZZA", price:"$30.00", img:"https://i.imgur.com/vVTXv3W.jpg"}
// ];

const menuContainer = document.getElementById("menu-container");

function buildMenu() {
    // Create two columns
    const leftCol = document.createElement("div");
    leftCol.className = "menu-column";

    const rightCol = document.createElement("div");
    rightCol.className = "menu-column";

    // Loop through menu items
    menuData.forEach((item, index) => {
        const menuItem = document.createElement("div");
        menuItem.className = "menu-item";

        menuItem.innerHTML = `
            <img src="${item.img}" alt="">
            <div class="info">
                <h4>${item.name} <span>${item.price}</span></h4>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo..</p>
            </div>
        `;

        // First 6 items → left column, rest → right column
        if (index < 6) leftCol.appendChild(menuItem);
        else rightCol.appendChild(menuItem);
    });

    // Add both columns to the container
    menuContainer.appendChild(leftCol);
    menuContainer.appendChild(rightCol);
}

// Build the menu when page loads
buildMenu();

document.getElementById("menu-btn").addEventListener("click", () => {
    alert("Redirecting to Full Menu Page...");
});


// Start Gallery Section

// Get elements
var BtnClose = document.getElementById("close");
var nextBtn = document.getElementById("next");
var prevBtn = document.getElementById("prev");
var BoxContainer = document.getElementById("boxContainer");
var boxItem = document.getElementById("boxItem");
var images = document.querySelectorAll(".img-gallery img");

// Convert NodeList to array
var imagesArr = [];
for (var i = 0; i < images.length; i++) {
    imagesArr.push(images[i]);
}

var currentIndex = 0;

// Function to display image in popup
function showImage(index) {
    boxItem.style.backgroundImage = "url(" + imagesArr[index].src +
        ")";
}



// When image is clicked → open popup
for (var j = 0; j < imagesArr.length; j++) {
    (function (j) {
        imagesArr[j].addEventListener("click", function () {
            BoxContainer.style.display = "flex";
            currentIndex = j;
            showImage(currentIndex);
        });
    })(j);
}

// Close popup
BtnClose.addEventListener("click", function () {
    BoxContainer.style.display = "none";
});

// Next image
nextBtn.addEventListener("click", function () {
    currentIndex++;
    if (currentIndex === imagesArr.length) {
        currentIndex = 0;
    }
    showImage(currentIndex);
});


// Previous image
prevBtn.addEventListener("click", function () {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = imagesArr.length - 1;
    }
    showImage(currentIndex);
});

// Close popup when clicking outside
BoxContainer.addEventListener("click", function (event) {
    if (event.target === BoxContainer) {
        BoxContainer.style.display = "none";
    }
});

// End Gallery Section