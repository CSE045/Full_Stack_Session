import React from 'react';
function Map() {
    const name = ["deepi","kav","deepak","sathya"];
    return (
        <div>
            <h1>Map values</h1>
            {name.map((item,index) => {
                return<p key={index}>{index}-{item}</p>
            })}
        </div>
    )
}
export default Map;