 // 1. Sample Data
        // const products = [
        //     {id: 101, name: "MacBook Pro M2", price: 129000, ratings: 4.9},
        //     {id: 102, name: "iPhone 15 Pro", price: 98000, ratings: 4.8},
        //     {id: 103, name: "Sony WH-1000XM5", price: 24000, ratings: 4.7},
        //     {id: 104, name: "Mechanical Keyboard", price: 8500, ratings: 4.5},
        //     {id: 105, name: "UltraWide Monitor", price: 45000, ratings: 4.6},
        //     {id: 106, name: "Gaming Mouse", price: 3200, ratings: 4.2}
        // ];

        const products=[]
            const getProducts=async()=>{
                try{
                    const response=await fetch("http://127.0.0.1:8000/")
                    const data=await response.json()
                    for(let i=0;i<data.length;i++){
                        products.push(data[i])
                    }
                    displayProducts(data)
                }catch(err){
                    console.log(err)
                }
            }
        getProducts()
        
        const productBody = document.getElementById('productBody');
        const searchInput = document.getElementById('productSearch');
        const noResults = document.getElementById('noResults');

        // 2. Function to Render Products
        function displayProducts(data) {
            productBody.innerHTML = "";
            
            if (data.length === 0) {
                noResults.style.display = "block";
                return;
            }

            noResults.style.display = "none";

            data.forEach(product => {
                const row = `
                    <tr>
                        <td>#${product.id}</td>
                        <td class="product-name">${product.name}</td>
                        <td><span class="badge-price">₹${product.price}</span></td>
                        <td>
                            <i class="fa-solid fa-star rating-star"></i>
                            ${product.ratings}
                        </td>
                        <td>
                        <span class="material-symbols-outlined">production_quantity_limits</span>
                        <button class="qty-btn"onclick="decreaseQuantity(${product.id})">
                         -
                        </button>
                            ${product.quantity}
                        <button class="qty-btn" onclick="increaseQuantity(${product.id})">
                        +
                        </button>
                        </td>
                        <td class="actions">
                           <a href="productUpdate.html" <button class="btn btn-update" onclick="handleUpdate(${product.id})">
                                <i class="fa-solid fa-pen"></i> Update
                            </button>
                            <button class="btn btn-delete" onclick="handleDelete(${product.id})">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </td>
                    </tr>
                `;
                productBody.innerHTML += row;
            });
        }

        // 3. Dynamic Search Functionality
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(term)
            );
            displayProducts(filtered);
        });

async function increaseQuantity(id){
    const product = products.find((p)=>p.id === id);
    if(product){
        product.quantity++;
        displayProducts(products);
        try{
            const response = await fetch(`http://127.0.0.1:8000/quantity_incre/${id}`,{
            method:"PUT"
        })
        const data=await response.json()
        console.log(data)
        }catch(err){
            console.log(err)
        }
        
    }
}

async function decreaseQuantity(id){
    const product = products.find((p)=>p.id === id);
    if(product && product.quantity > 0){
        product.quantity--;
        displayProducts(products);
        try{
            const response = await fetch(`http://127.0.0.1:8000/quantity_decre/${id}`,{
            method:"PUT"
        })
        const data=await response.json()
        console.log(data)
        }catch(err){
            console.log(err)
        }
    }
}

        // 4. Action Handlers (Dummy)
        function handleUpdate(id) {
            localStorage.setItem("_id",id)
        }

        async function handleDelete(id) {
            try{
                const delete_response=await fetch(`http://127.0.0.1:8000/delete/${id}`,{
                    method:"DELETE"
                });
                const result=await delete_response.json()
                console.log(result)
            }catch(err){
                console.log(err)
            }
        }

        // Initialize display
        displayProducts(products);