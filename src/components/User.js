import { useState } from "react";

const User = (props) => {

    const [count] = useState(0)
    const [count2] = useState(2)

    return (
        <div className="user-card">
            <h1>Count : {count}</h1>
            <h1>Count2 : {count2}</h1>
            <h1>{props.name}</h1>
            <h2>Bhopal</h2>
            <h1>@SatyamSahu20</h1>
        </div>
    )
}

export default User;