
const loadAllPlants=()=>{
    fetch('https://openapi.programming-hero.com/api/plants')
    .then(res=>res.json())
    .then(data=>displayAllPlants(data.plants))
}



// {
//     "id": 1,
//     "image": "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg",
//     "name": "Mango Tree",
//     "description": "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.",
//     "category": "Fruit Tree",
//     "price": 500
// }


const loadPlantDetail=async (id)=>{
    const url=(`https://openapi.programming-hero.com/api/plant/${id}
`)

// console.log(url)
const res=await fetch(url);
const details=await res.json();
 displayPlantsDetails(details.plants)


};

const displayPlantsDetails=(plant)=>{
console.log(plant)
const detailsBox=document.getElementById('details-container')
detailsBox.innerHTML=`
<div>
<h1 class="text-lg font-bold">${plant.name}</h1>
    <img class="w-full h-[300px]" src="${plant.image}" alt="">
    <h1 class="font-semibold">Catagory: <span class="font-normal text-gray-600">${plant.category}</span></h1>
    <h1 class="font-semibold">Price: <span  class="font-normal text-green-600">${plant.price}</span></h1>
    <h1 class="font-semibold">Description: <span  class="font-normal text-gray-600">${plant.description}</span></h1>
</div>


`;
document.getElementById('my_modal_5').showModal();
}







const loadPlantDetails=async (id)=>{
    const url=(`https://openapi.programming-hero.com/api/plant/${id}
`)

// console.log(url)
const res=await fetch(url);
const details=await res.json();
 displayPlantsDetail(details.plants)


};

const displayPlantsDetail=(plant)=>{
console.log(plant)
const detailsBox=document.getElementById('details-container')
detailsBox.innerHTML=`
<div>
<h1 class="text-lg font-bold">${plant.name}</h1>
    <img class="w-full h-[300px]" src="${plant.image}" alt="">
    <h1 class="font-semibold">Catagory: <span class="font-normal text-gray-600">${plant.category}</span></h1>
    <h1 class="font-semibold">Price: <span  class="font-normal text-green-600">${plant.price}</span></h1>
    <h1 class="font-semibold">Description: <span  class="font-normal text-gray-600">${plant.description}</span></h1>
</div>


`;
document.getElementById('my_modal_5').showModal();
}


const getbtn=(id)=>{
fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
.then(res=>res.json())
    .then(data=>displaybtndata(data.plants))
}

const displaybtndata=(btndata)=>{
console.log(btndata)
const cartContainer=document.getElementById('cart')
cartContainer.innerHTML=`

<div>

              <div class="flex justify-between items-center bg-[#F0FDF4] p-3">
             <div >
                    <h1 class="font-semibold">${btndata.name}</h1>
                    <p class="text-gray-400">৳<span>${btndata.price}</span> x <span> 1</span></p>
            </div>
            <div>
                <i class="fa-solid fa-xmark"></i>
            </div>
           </div>
           <div class="flex justify-between items-center py-4">
            <h1 class="font-semibold">Total:</h1>
            <h1>৳<span>0</span></h1>
           </div>
             
          </div>
`
document.getElementById('cart')
;



}



const displayAllPlants=(all)=>{
    //console.log(all)



        const plantsDivContainer=document.getElementById('plant-Container');
       plantsDivContainer.innerText='';


    all.forEach(allPlants=>{
       //console.log(allPlants)
       

       const plantsDiv=document.createElement('div')
       plantsDiv.innerHTML=`
       <div class=" bg-white rounded-lg p-4 h-full w-full space-y-4">

    <div>
    <img class="rounded-lg" src="${allPlants.image}" alt="">
</div>
<h1 onclick="loadPlantDetail(${allPlants.id})" class="text-[14px] cursor-pointer font-semibold">${allPlants.name}</h1>
<p class="text-[12px] text-gray-400">${allPlants.description}</p>
<div class="flex justify-between items-center">
           <h1 class="bg-[#DCFCE7] text-[#15803D] rounded-3xl px-3 py-1 text-[14px]" >${allPlants.category}</h1>
    <h1 class="text-[14px]" > ৳ <span>${allPlants.price}</span></h1>
</div>
<button onclick="getbtn(${allPlants.id})" class="bg-[#15803D] rounded-3xl p-2 text-white w-full">Add to Cart</button>
</div>
       
       `
       plantsDivContainer.append(plantsDiv);
    })


}
loadAllPlants();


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
    <div class="bg-white rounded-lg p-4 space-y-4">

    <div>
    <img class="rounded-lg" src="${plant.image}" alt="">
</div>
<h1 onclick="loadPlantDetails(${plant.id})" class="text-[14px] cursor-pointer font-semibold">${plant.name}</h1>
<p class="text-[12px] text-gray-400">${plant.description}</p>
<div  class="flex justify-between items-center">
    <h1 class="bg-[#DCFCE7] text-[#15803D] rounded-3xl px-3 py-1 text-[14px]">${plant.category}</h1>
    <h1 class="text-[14px]"> ৳ <span>${plant.price}</span></h1>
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
    catagoryContainer.innerHTML='';

    cats.forEach(cat=>{
        //console.log(cat)
        const catDiv=document.createElement('div');
        catDiv.innerHTML=`
                         <button onclick="loadCatData(${cat.id})"  class=" hover:bg-[#15803D] w-full text-left hover:text-white col-span-1 p-2 rounded-md">${cat.category_name}</button>

        `
        catagoryContainer.append(catDiv);
    })

    
    
})


loadCatagories();




