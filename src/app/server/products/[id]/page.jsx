export default async function Sub({params}){
    process.env.NODE_TLS_REJECT_UNAUTHORIZED ='0';
    const {id}= await params;
    const api= 'https://dummyjson.com/products/'+id;
    const res= await fetch(api);
    const product = await res.json();
    return (
        <div>
            {product.id}
            <img src={product.thumbnail} alt="" />
       </div>
    )

}