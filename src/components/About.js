import UserContext from "../utils/UserContext";
import User from "./User";
import UserClass from "./UserClass";
import { Component } from "react";

class About extends Component {
    constructor(props) {
        super(props);
        // console.log("Parent Constructor")
    }
    
    componentDidMount() {
        // console.log("Parent Component Did Mount")
    }

    render() {
        // console.log("Parent Render")
        return (
            <div>
                <h1>About</h1>
                <UserContext.Consumer>
                    {({loggedInUser}) => <h1 className="font-bold">User : {loggedInUser}</h1>}
                </UserContext.Consumer>
                <h1>This is About Section</h1>
                {/* <UserClass name={"Satyam Sahu (Class)"} location={"Bhopal Class"}/> */}
                <UserClass name={"First Child"} location={"Bhopal"}/>
                {/* <UserClass name={"Second Child"} location={"US"}/> */}
            </div>
        );
    }
}

/*
  -Parent Constructor
  -Parent Render
      -First Child Constructor
      -First Child Render

      -Second Child Constructor
      -Second Child Render

      (DOM Updated - In Single Batch)
       
      -First Child Component Did Commit
      -Second Child Component Did Commit
      
   -Parent Component Did Commit
*/


// const About = () => {
//     return(
//         <div>
//             <h1>About</h1>
//             <h1>This is About Section</h1>
//             {/* <User name={"Satyam Sahu (Function)"}/> */}
//             <UserClass name={"Satyam Sahu (Class)"} location={"Bhopal Class"}/>
//         </div>
//     )
// }

export default About;