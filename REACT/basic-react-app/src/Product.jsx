import "./Product.css";
import Price from "./Price";
function Product({title,idx}){

   let oldPrices = ["2,322","2,233","3,322","2,111"]
    let newPrices = ["999","999","999","999"]
    let description = ["8000DPI","Initutive","For Ipad Pro","Wireless"]
    return (
        <div className="Product">
            <h4>{title}</h4>
            <p>{description[idx]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]}/>
        </div>
    )
}

export default Product;