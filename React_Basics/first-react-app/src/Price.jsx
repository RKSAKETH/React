export default function Price({ oldPrice , newPrice }){
    let oldStyles = { textDecorationLine : "line-through"}
    let newStyles = {fontWeight : "bold"}
    let stylish = {backgroundColor : "yellow", height :"30px" , borderBottomLeftRadius :  "14px", borderBottomRightRadius : "14px"} ;
    return (
        <div style={stylish}>
            <span style={oldStyles}>{oldPrice}</span>
            &nbsp;
            <span style={newStyles}>{newPrice}</span>
        </div>
    )
}