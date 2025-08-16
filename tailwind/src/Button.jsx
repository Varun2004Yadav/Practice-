export const Button = ( {
    disabled,
    children,
    onClick

}) => {
    return <button onClick={onClick} 
    className = {`px-8 py-2 text-white cursor-pointer ${
        disabled ? "bg-blue-200" : "bg-green-400"} `}>

        {children}

    </button>
}
