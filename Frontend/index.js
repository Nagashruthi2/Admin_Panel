const name=document.getElementById("name");
const price=document.getElementById("price");
const ratings=document.getElementById("ratings");
const form=document.getElementById("admin");
const quantity=document.getElementById("quantity");
const productStatus=document.getElementById("productStatus");

form.addEventListener("submit",async(e)=>{
    e.preventDefault();
    try{
        const response=await fetch("http://127.0.0.1:8000/products",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name:name.value,
                price:price.value,
                ratings:ratings.value,
                quantity:quantity.value
            })
        })
        const data=await response.json()
        if(response.ok){
            productStatus.innerHTML=`<p>${data.message}</p>`
            productStatus.classList.remove("error")
            productStatus.classList.add("success")
        }
        else{
            productStatus.innerHTML=`<p>${data.detail}</p>`
            productStatus.classList.remove("success")
            productStatus.classList.add("error")
        }

        setTimeout(()=>{
            productStatus.classList.remove("success")
            productStatus.classList.remove("error")
            productStatus.innerHTML=""

        },1600)
        setTimeout(()=>{
            productStatus.classList.add("show")

        },100)
        setTimeout(()=>{

            productStatus.classList.remove("show")

        },3000)
    }catch(err){
        console.log(err)
    }
})