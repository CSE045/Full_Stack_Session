import {useState} from 'react'
function Conditionalr() {
    const [name,setName] = useState(true);
    const change1 = () => {
        setName(!name);
    }
    return (
        <div>
            {name ? <h1>Deepi</h1>:<h1>ka</h1>}
            <button onClick={change1}>
                Change name
            </button>
        </div>
    );
}
export default Conditionalr;