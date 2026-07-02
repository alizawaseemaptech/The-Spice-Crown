let orders = JSON.parse(
    localStorage.getItem("orders")
) || [];


let container =
document.getElementById("orders-list");



if(orders.length === 0){

container.innerHTML =
`
<h2>
No Orders Available
</h2>
`;

}



orders.forEach((order,index)=>{


container.innerHTML += `

<div class="order-card">


<h2>
Order #${index + 1}
</h2>


<p>
Name: ${order.customerName}
</p>


<p>
Email: ${order.email}
</p>


<p>
Phone: ${order.phone}
</p>


<p>
Address: ${order.address}
</p>


<p>
Payment: ${order.payment}
</p>


<p>
Total: Rs ${order.total}
</p>


<p>
Date: ${order.orderDate}
</p>



<button onclick="deleteOrder(${index})">
Delete
</button>


</div>

`;

});





function deleteOrder(index){


orders.splice(index,1);


localStorage.setItem(
"orders",
JSON.stringify(orders)
);


location.reload();


}