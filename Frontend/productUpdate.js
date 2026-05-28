
document.getElementById("updateForm").addEventListener("submit",async function(e){
    e.preventDefault();
    const _id=localStorage.getItem("_id");
    const name=document.getElementById("pName").value;
    const price=document.getElementById("pPrice").value;
    const ratings=document.getElementById("pRatings").value;
    const quantity=document.getElementById("pQuantity").value;
    try{
        const response=await fetch(`http://127.0.0.1:8000/update_product/${_id}`,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name:name,
                price:price,
                ratings:ratings,
                quantity:quantity
            })
        })
        const data=await response.json()
        if(response.ok){
            localStorage.removeItem("_id")
            console.log(data.message)
        }
        else{
            console.log(data.detail)
        }
    }catch(err){
        console.log(err)
    }
})
