let products=JSON.parse(localStorage.getItem("products"))||[];

function addProduct(){
products.push({
id:Date.now(),
name:name.value,
price:price.value,
image:image.value
});
localStorage.setItem("products",JSON.stringify(products));
location.reload();
}

adminProducts.innerHTML="";
products.forEach(p=>{
adminProducts.innerHTML+=`
<div class="product">
<img src="${p.image}" width="80"><br>
${p.name}<br>₹${p.price}
</div>`;
});