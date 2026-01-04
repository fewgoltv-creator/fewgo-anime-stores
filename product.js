let id=new URLSearchParams(location.search).get("id");
let products=JSON.parse(localStorage.getItem("products"))||[];
let p=products.find(x=>x.id==id);

box.innerHTML=`
<img src="${p.image}" width="200"><br>
<h2>${p.name}</h2>
<h3>₹${p.price}</h3>
<a href="payment.html">Proceed to Payment</a>`;