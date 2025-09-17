const getProducts= async ()=>{
const res= await fetch ('http:localhost:3000/json/products.json');
const data= await res.json();
return data;
}
export default function Products (){
getProducts();
    return (
        <div>
            <h2> all Products</h2>
            <div>
                {
                    
                    Products.map(product =>(
                        <div key={product.id}>
                            <h2> {product.name}</h2>
                        </div>
                    ))
                }
            </div>
        </div>
    )
} 