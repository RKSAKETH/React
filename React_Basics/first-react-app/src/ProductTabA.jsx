import ProductA from "./ProductA";
import Price from "./Price";
import './ProductTabA.css'

export default function ProductTabA () {
    return (
        <div className="ProductTabA">
            
            <ProductA title="Logitech MX Master" description1="8000 DPI" description2="5 Programmable Buttons" idx={0}/>
            <ProductA title="Logitech MX Master" description1="8000 DPI" description2="5 Programmable Buttons" idx={1}/>
            <ProductA title="Logitech MX Master" description1="8000 DPI" description2="5 Programmable Buttons" idx={2}/>
            <ProductA title="Logitech MX Master" description1="8000 DPI" description2="5 Programmable Buttons" idx={3}/>
        </div>

    )
}