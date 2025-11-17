import Price from "./Price"
import './ProductA.css'
export default function ProductA({title , description1 , description2 ,idx}) {
    let oldPrices = ["12,495","11,900","1,599","599"]
    let newPrices = ["8999","9199","899","278"]
    return (
        <div className="ProductA">
            <h3> {title}</h3>
            <p> {description1}</p>
            <p> {description2} </p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    )
}


