import "./Product.css"

function Product({title , price, features}) {
    const list = features.map((feature) => <li>{feature}</li>)
    let styles = { backgroundColor : price < 3000 ? "pink" : "blue"}
    return (
        <div className="Product" style={styles}>
            <h1>Title : {title} </h1>
            <h2>Price : {price} </h2>
            { price > 3000 ? <p>Discount of 5%</p> : null}
        </div>
    )
}
export default Product