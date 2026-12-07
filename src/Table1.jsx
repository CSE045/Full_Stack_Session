
import { useEffect, useState } from "react";
import axios from "axios";

function Table1() {
    const [name,setName] = useState("");
    const[username,setuserName] = useState("");
    const[editId,setEditId] = useState(null);
    const[maxId,setMaxId] = useState("");
    const [user,setUser] = useState([]);

    const API_URL = "https://jsonplaceholder.typicode.com/users";

    //Get Data
    const fetchData=async() => 
    {
        const res = await axios.get(API_URL);
        setUser(res.data)
        const max = Math.max(...res.data.map((item) => item.id));
        setMaxId(max);
    }

    useEffect(()=>
    {
        fetchData();
    },[])

    //create data
    const handleAdd = async () => {
        const userer = {
            name:name,
            username: username,
        };
        const res = await axios.post(API_URL,userer);
        const newUser = {
            ...res.data,
            id: maxId + 1,
        };

        setUser([...user,res.data]);
        setTimeout(() => {
            alert(`User Added Successfully!

          Name: ${userer.name}
          Username: ${userer.username}`);
        }, 1000);
        setName("");
        setuserName("");
    }

    const handleUpdate = async () => {
        const res = await axios.put(`${API_URL}/${editId}`, {
            name:name,
            username: username,
        });
        setUser(
            user.map((users) =>
                users.id === editId ? {...users,name:name, username: username }: users,
            ),
        );
        setName("");
        setuserName("");
        setEditId(null);
    }

    const handleEdit = (item) => {
        setName(item.name)
        setuserName(item.username)
        setEditId(item.id);
    }

    //DeleteData
    const handleDelete = async(id) => {
        await axios.delete(`${API_URL}/${id}`);
        setUser(user.filter((user) => user.id !== id));
    };

    return (
        <div style={{
            padding: "25px",
            fontFamily: "Arial",
            background: "linear-gradient(135deg, #eff6ff, #f5f3ff)",
            borderRadius: "15px",
            overflowX: "auto"
        }}>

            <h2 style={{
                textAlign: "center",
                color: "#1e3a8a",
                marginBottom: "25px"
            }}>
                User Management - CRUD Operations
            </h2>

            <div style={{
                background: "white",
                padding: "25px",
                borderRadius: "12px",
                maxWidth: "500px",
                margin: "auto",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
            }}>

                <label style={{fontWeight: "bold", color: "#334155"}}>
                    Name
                </label>

                <input
                    type="text "
                    value={name}
                    onChange={(e) =>setName(e.target.value)}
                    style={{
                        width: "95%",
                        padding: "12px",
                        margin: "10px 0 18px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "7px",
                        outlineColor: "#2563eb"
                    }}
                />

                <label style={{fontWeight: "bold", color: "#334155"}}>
                    Username
                </label>

                <input
                    type="text"
                    value={username}
                    onChange={(e) =>setuserName(e.target.value)}
                    style={{
                        width: "95%",
                        padding: "12px",
                        margin: "10px 0 18px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "7px",
                        outlineColor: "#2563eb"
                    }}
                />

                <div style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "15px"
                }}>

                    <button onClick={handleAdd} style={{
                        background: "#16a34a",
                        color: "white",
                        padding: "11px 25px",
                        border: "none",
                        borderRadius: "7px",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }}>
                        Add
                    </button>

                    <button onClick={handleUpdate} style={{
                        background: "#2563eb",
                        color: "white",
                        padding: "11px 25px",
                        border: "none",
                        borderRadius: "7px",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }}>
                        Update
                    </button>

                </div>
            </div>

            <h3 style={{
                color: "#1e3a8a",
                marginTop: "35px"
            }}>
                User Details
            </h3>

            <table style={{
                width: "100%",
                borderCollapse: "collapse",
                background: "white",
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
            }}>

                <thead>
                    <tr style={{
                        background: "#1e3a8a",
                        color: "white"
                    }}>
                        <th style={thStyle}>ID</th>
                        <th style={thStyle}>Name</th>
                        <th style={thStyle}>Username</th>
                        <th style={thStyle}>Email</th>
                        <th style={thStyle}>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {user.map((item)=>
                        <tr key={item.id} style={{
                            textAlign: "center",
                            borderBottom: "1px solid #e2e8f0"
                        }}>

                            <td style={tdStyle}>{item.id}</td>
                            <td style={tdStyle}>{item.name}</td>
                            <td style={tdStyle}>{item.username}</td>
                            <td style={tdStyle}>{item.email}</td>

                            <td style={tdStyle}>
                                <button
                                    onClick={() => handleEdit(item)}
                                    style={{
                                        background: "#f59e0b",
                                        color: "white",
                                        border: "none",
                                        padding: "7px 12px",
                                        borderRadius: "5px",
                                        margin: "4px",
                                        cursor: "pointer"
                                    }}>
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(item.id)}
                                    style={{
                                        background: "#dc2626",
                                        color: "white",
                                        border: "none",
                                        padding: "7px 12px",
                                        borderRadius: "5px",
                                        margin: "4px",
                                        cursor: "pointer"
                                    }}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

        </div>
    )
}

const thStyle = {
    padding: "14px",
    fontSize: "14px"
};

const tdStyle = {
    padding: "12px",
    color: "#334155",
    fontSize: "14px"
};

export default Table1;
