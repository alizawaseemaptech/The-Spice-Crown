let cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;


cart.forEach(item => {

total += item.price;

});



document.getElementById("checkoutTotal").innerHTML = total;




document.getElementById("checkoutForm")
.addEventListener("submit",function(e){


e.preventDefault();



let name =
document.getElementById("customerName").value;



let phone =
document.getElementById("phone").value;



let address =
document.getElementById("address").value;



let city =
document.getElementById("city").value;



let payment =
document.querySelector(
'input[name="payment"]:checked'
).value;





let order = {

name:name,

phone:phone,

address:address,

city:city,

payment:payment,

items:cart,

total:total

};





localStorage.setItem(
"customerOrder",
JSON.stringify(order)
);





let message =
`Hello The Spice Crown 👑

New Order

Name:
${name}

Phone:
${phone}

Address:
${address}

City:
${city}

Payment:
${payment}


Order:
`;





cart.forEach(item=>{

message += 
`
${item.name} - Rs ${item.price}
`;

});



message +=
`

Total:
Rs ${total}
`;





window.open(
"https://wa.me/923000000000?text="
+
encodeURIComponent(message),
"_blank"
);





localStorage.removeItem("cart");



alert("Order Placed Successfully 🎉");



window.location.href="index.html";



});