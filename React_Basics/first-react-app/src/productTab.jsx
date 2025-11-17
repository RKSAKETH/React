import Product from "./Product";
function ProductTab() {
    let options = ["1","2","3"]
    return (
        <>
            <Product title="Phone" price={ 2000/2 } features={options} />
            {/* <Product title="Laptop" price= {40000} features={ {a: "night" , b: "morning"} }  /> */}
            <Product title="Laptop" price= {40000} features={options} />
        </>
    )   
}
export default ProductTab