import {atom, selector} from "recoil"

export const counterAtom = atom({
    default: 0,
    key: "counter"
})

//selector are derived states and depend on another.
export const evenSelector = selector({
    key: "isEvenSelector",
    get: function({get}){
        const currentCount = get(counterAtom);
        const isEven = (currentCount % 2 == 0);
        return isEven;
    }
})






//only things that are suscribed to the atoms only that are re-rendered.
//in context api when state changes then all the child component changes. when key chages everything re-renders.



// MEMO api in react