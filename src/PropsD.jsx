import React from 'react';
function Student2 ({name,age}) {
  return(
        <div>
            <h2>Name:{name}</h2>
            <p>Age:{age}</p>
        </div>
    );
}
function Student1 ({name,age}) {
  return(
        <div>
            <Student2 name = {name} age = {age} />
        </div>
    );
}
function PropsD () {
  return(
        <div>
            <h1>Props Drilling</h1>
            <Student1 name = "Deepi" age = {19} />
            <Student1 name = "kavi" age = {20} />
            <Student1 name = "Deepak" age = {18} />
        </div>
    );
}
export default PropsD;
