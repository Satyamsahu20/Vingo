import React from "react"

class UserClass extends React.Component {
    constructor(props) {
        super(props);
        // console.log(props)
        this.state = {
            // count : 0,
            // count2 : 2,
            userInfo : {
                login: "Dummy",
                id : "unknown"
            }
        }

        // console.log(this.props.name + "Child Constructor")
    }   
    async componentDidMount() {
        // console.log("First Child Component Did Mount")
        const data = await fetch("https://api.github.com/users/Satyamsahu20");
        const json = await data.json();

        this.setState({
            userInfo: json,
        })
    }

    componentDidUpdate() {
        // console.log("Component Did Update")
    }

    componentWillUnmount() {
        // console.log("Component will Unmount")
    }

    render() {
        // console.log(this.props.name + "Child Render")
        const {id, login} = this.state.userInfo

        // const {name, location} = this.props
        // const {count, count2} = this.state
        // const {count} = this.state
        
        // debugger;

        return (
            <div className="user-card">

                {/* <h1>Count : {this.state.count}</h1> */}
                {/* <h1>Count : {count}</h1>
                <button onClick={() => {
                    this.setState({
                        // count : count + 1
                        count : this.state.count + 1,
                        // count2 : this.state.count2 + 1
                    })
                }}>CountIncrease</button> */}
                {/* <h1>Count2 : {this.state.count2}</h1> */}

                {/* <h1>{this.props.name}</h1> */}
                <h1>{login}</h1>
                {/* <h2>location : {this.props.location}</h2> */}
                <h2>id: {id}</h2>
                <h1>@SatyamSahu20</h1>
            </div>
        )
    }
}

export default UserClass;

/*
 -----MOUNTING----
 -Constructor(Dummy)
 -Render(Dummy)
    <HTML (Dummy data)>

 -Component Did Mount
    (API Call)
    <this.setState> -> State Variable is Updated

-----UPDATE-----
    -Render(API Data)
    -<HTML (New API Data)>

 -Component Did Updata
 */