import {useId} from "react"

function Select({
    options = [],
    label,
    className ='',
    ...props,
}, ref){
    const id = useId();
    return (
        <div>
        {label && <label htmlFor={id}>{label}</label>}
        <select
        {...props}
        className={className}
        ref={ref}>
            {options.length > 0 && options.map((item) => (
                <option key={item} value={item}>{item}</option>
            ))}
        </select>
        </div>
    )
}