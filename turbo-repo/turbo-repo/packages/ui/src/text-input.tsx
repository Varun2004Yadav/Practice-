interface PropType {
    placeholder : string;
    onChange?: ( e: any) => void;
}


export function TextInput({
    placeholder,
    onChange
}: PropType){
    
    
    return <input 
    placeholder={placeholder} 
    onChange={onChange}
    style={{
        padding: 10,
        margin: 10,
        borderColor: "black",
        borderWidth: 1,
      }}>

      </input>
}