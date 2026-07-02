let products = JSON.parse(localStorage.getItem("products")) || [];


function addProduct(){

let name = document.getElementById("productName").value;
let price = document.getElementById("productPrice").value;
let image = document.getElementById("productImage").value;


let product = {
name:name,
price:price,
image:image
};


products.push(product);


localStorage.setItem(
"products",
JSON.stringify(products)
);


alert("Product Added Successfully");


displayProducts();

}



function displayProducts(){

let box = document.getElementById("admin-products");

box.innerHTML="";


products.forEach((item,index)=>{


box.innerHTML += `

<div class="food-card">

<h3>${item.name}</h3>

<p>Rs ${item.price}</p>


<button onclick="deleteProduct(${index})">
Delete
</button>


</div>

`;

});


}



function deleteProduct(index){

products.splice(index,1);


localStorage.setItem(
"products",
JSON.stringify(products)
);


displayProducts();

}



displayProducts();