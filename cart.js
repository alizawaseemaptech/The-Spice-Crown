let cart = JSON.parse(localStorage.getItem("cart")) || [];


// ================= ADD TO CART =================

function addToCart(name, price) {


    let existing = cart.find(item => item.name === name);


    if(existing){

        existing.qty++;

    }
    else{

        cart.push({

            name:name,

            price:Number(price),

            qty:1

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCartCount();


    alert(name + " Added To Cart");


}





// ================= CART COUNT =================

function updateCartCount(){


    let cart = JSON.parse(localStorage.getItem("cart")) || [];


    let count = document.getElementById("cartCount");


    if(count){

        count.innerHTML = cart.reduce(
            (total,item)=> total + item.qty,
            0
        );

    }

}





// ================= SHOW CART =================

function displayCart(){


    let cartItems = document.getElementById("cartItems");

    let total = document.getElementById("total");


    if(!cartItems) return;


    cartItems.innerHTML="";


    let totalPrice = 0;



    if(cart.length === 0){


        cartItems.innerHTML = `

        <h3>Your Cart is Empty</h3>

        `;


        total.innerHTML="Total: Rs 0";


        return;

    }




    cart.forEach((item,index)=>{


        let subtotal = item.price * item.qty;


        totalPrice += subtotal;



        cartItems.innerHTML += `


        <div class="cart-box">


        <h3>${item.name}</h3>


        <p>
        Price: Rs ${item.price}
        </p>



        <button onclick="decreaseQty(${index})">
        -
        </button>


        <span>
        ${item.qty}
        </span>


        <button onclick="increaseQty(${index})">
        +
        </button>



        <p>
        Subtotal: Rs ${subtotal}
        </p>



        <button onclick="removeItem(${index})">
        Remove
        </button>



        </div>


        `;


    });




    total.innerHTML = "Total: Rs " + totalPrice;



}






// ================= INCREASE =================


function increaseQty(index){


    cart[index].qty++;


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCartCount();

    displayCart();


}






// ================= DECREASE =================


function decreaseQty(index){


    if(cart[index].qty > 1){


        cart[index].qty--;


    }
    else{


        cart.splice(index,1);


    }



    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCartCount();


    displayCart();


}






// ================= REMOVE =================


function removeItem(index){


    cart.splice(index,1);



    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );



    updateCartCount();


    displayCart();


}







// ================= PLACE ORDER =================


function placeOrder(){


    let name = document.getElementById("name").value;

    let phone = document.getElementById("phone").value;

    let address = document.getElementById("address").value;



    if(name==="" || phone==="" || address===""){


        alert("Please Fill All Details");


        return;

    }




    if(cart.length===0){


        alert("Your Cart is Empty");


        return;

    }





    let order = {


        customerName:name,


        phone:phone,


        address:address,


        payment:"Cash On Delivery",


        items:cart,


        total:cart.reduce(

            (sum,item)=>sum+(item.price * item.qty),

            0

        ),


        orderDate:new Date().toLocaleString()


    };





    // OLD ORDERS GET

    let orders = JSON.parse(

        localStorage.getItem("orders")

    ) || [];





    // NEW ORDER ADD

    orders.push(order);





    // SAVE FOR ADMIN

    localStorage.setItem(

        "orders",

        JSON.stringify(orders)

    );





    alert("Order Placed Successfully!");




    localStorage.removeItem("cart");




    window.location.href="order-success.html";



}






// PAGE LOAD

updateCartCount();