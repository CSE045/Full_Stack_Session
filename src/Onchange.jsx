import React from 'react'
function Onchange() {
    const [name,setName] = React.useState(' ');
    const handleChange = (e) => {
        setName(e.target.value);
    }
    return (
        <div>Name
        <input type="text" value={name} onChange = {handleChange} />
        <h1>{name}</h1>
        </div>
    )
}
export default Onchange




















