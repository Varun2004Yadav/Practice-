export default function Price({oldPrice,newPrice}){
  let oldStyles={
    textDecorationLine: "line-through",
  };
  let newStyles={
    fontWeight: "bold",
  }
  return (
<>
    <span style={oldStyles}>{oldPrice}</span>
    &nbsp;&nbsp;&nbsp;
    <span style={newStyles}>{newPrice}</span>
   
</>
    );
}