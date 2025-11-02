// rafce -> Shortcut to create instant Contact Page

const Contact = () => {
    return (
        <div>
            <h1 className="font-bold text-lg m-4 ml-20">Contact Us Page</h1>
            <form>
                <input className="border border-black m-4 p-2" placeholder="name"></input>
                <input className="border border-black m-4 p-2" placeholder="message"></input>
                <button className="bg-gray-500 m-4 p-2 rounded-md text-white">Submit</button>
            </form>
        </div>
    )
}

export default Contact;