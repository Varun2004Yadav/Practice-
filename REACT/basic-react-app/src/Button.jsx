function printHello(event){
    console.log("Hello");
}

function printBye(){
    console.log("Bye");
}



export default function Button(){
    return (
    <div>
        <button onClick={printHello}>Click Me...</button>
        <p onMouseOver={printBye}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam voluptates voluptate, vitae commodi nam perferendis ipsa delectus odit, quas atque voluptatum rem esse suscipit inventore eveniet qui dolore, harum et.</p>
    </div>
)
}