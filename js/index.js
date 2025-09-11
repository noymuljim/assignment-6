const loadCatagories=()=>{
    fetch('https://openapi.programming-hero.com/api/categories')
    .then(res=>res.json())
    .then(data=>displayCatagories(data.categories))
}

const loadCatData=(id)=>{
    const url=`https://openapi.programming-hero.com/api/category/${id}
`
    fetch(url)
    .then(res=>res.json())
    .then(data=>displayPlants(data.plants))
}


const displayPlants=(plants)=>{
console.log(plants)
const plantCardContainer=document.getElementById('plant-Container')
plantCardContainer.innerHTML='';



plants.forEach( plant => {
    console.log(plant)
    const plantDiv=document.createElement('div');
    plantDiv.innerHTML=`
    <div class="bg-white rounded-lg w-full h-full  p-4 space-y-4">

    <div class="">
    <img src="${plant.image}" alt="">
</div>
<h1 class="text-[14px] font-semibold">${plant.name}</h1>
<p class="text-[12px] text-gray-400">${plant.description}</p>
<div class="flex justify-between">
    <h1>${plant.category}</h1>
    <h1> ৳ <span>${plant.price}</span></h1>
</div>
<button class="bg-[#15803D] rounded-3xl p-3 text-white w-full">Add to Cart</button>
</div>
    `
    plantCardContainer.append(plantDiv)
})
}





const displayCatagories=(cats=>{
    //console.log(cats))
    const catagoryContainer=document.getElementById('Catagories-container')
    catagoryContainer.innerHTML="";

    cats.forEach(cat=>{
        //console.log(cat)
        const catDiv=document.createElement('div');
        catDiv.innerHTML=`
                         <button onclick="loadCatData(${cat.id})"  class="hover:bg-[#15803D] w-full text-left hover:text-white col-span-1 p-2 rounded-md">${cat.category_name}</button>

        `
        catagoryContainer.append(catDiv);
    })

    
    
})
loadCatagories();