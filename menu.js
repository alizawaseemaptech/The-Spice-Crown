let products =
JSON.parse(localStorage.getItem("products")) || [];


let container =
document.getElementById("products");



if(products.length === 0){

container.innerHTML =
`
<h2>
No Products Available
</h2>
`;

}



products.forEach((product)=>{


container.innerHTML += `


<div class="food-card">


<img src="${product.image}">


<h3>
${product.name}
</h3>


<p>
Rs ${product.price}
</p>



<p>
${product.category}
</p>



<button onclick="addToCart('${product.name}',${product.price})">

Add To Cart

</button>



</div>


`;

});





function addToCart(name,price){


let cart =
JSON.parse(localStorage.getItem("cart")) || [];



cart.push({

name:name,

price:price

});



localStorage.setItem(
"cart",
JSON.stringify(cart)
);



alert(name + " Added To Cart");


}

function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];


    let product = {
        name: name,
        price: price
    };


    cart.push(product);


    localStorage.setItem("cart", JSON.stringify(cart));


    alert(name + " added to cart 🛒");

}