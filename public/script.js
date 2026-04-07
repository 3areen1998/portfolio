let arrForNav = [
    {href: "signup.html", displayText: "Sign up"},
    { href: "signin.html", displayText: "Sign in" },
    { href: "index.html", displayText: "Home" },
    { href: "portfolio.html", displayText: "Portfolio" },
    { href: "contactUs.html", displayText: "Contact us" }

];
function createNavBar(arrOfNavItems, thePageName) {
    let theNav = document.createElement('nav');
    let theIMG = document.createElement('img');
    theIMG.setAttribute("src",'/img/logog.png' );
    theIMG.setAttribute("alt",'logo' );
    theIMG.setAttribute("id",'myLogo' );
    theNav.appendChild(theIMG);
    for (const curr of arrOfNavItems) {
            let newA = document.createElement('a');
            newA.setAttribute("href", curr.href);
            newA.appendChild(document.createTextNode(curr.displayText));
            newA.classList.add("nav-item");
            if (curr.displayText === thePageName) {
                    newA.classList.add("active");
            }
            theNav.appendChild(newA);
    }
    return theNav;
}

const images = [
    { src: "/img/salon-tony.png", alt:"logo"},
];

function addNewCustomer (username, password) {
    const customers = JSON.parse(localStorage.getItem('customers')) || [];
    customers.push({ username, password });
    localStorage.setItem('customers', JSON.stringify(customers));
}


function updateImages() {
    const imageContainer = document.getElementById("imageContainer");
    images.forEach(image => {
        const img = document.createElement("img");
        img.src = image.src;
        img.alt = image.alt;
        imageContainer.appendChild(img);
    });
}

const clientPromos = [
    {
        howMuchInPrecent: 20,
        promoText: "20% off on all Orders"
    },
]

let clientProductPrice = 100;
const finalPrice = clientPromos.reduce((acc, curr) => { return acc - acc * 0.02* curr})
console.log(finalPrice);

