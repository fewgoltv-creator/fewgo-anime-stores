let products=JSON.parse(localStorage.getItem("products"))||[];
let box=document.getElementById("products");
products.forEach(p=>{
box.innerHTML+=`
<div class="product">
<img src="${p.image}" width="120"><br>
<b>${p.name}</b><br>
₹${p.price}<br>
<a href="product.html?id=${p.id}">Buy Now</a>
</div>`;
});