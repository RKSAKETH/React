function handleFormSubmit(event){
    event.preventDefault()
    console.log("Form was submitted !")
}

export default function Form(){
    return (
        <form onSubmit={handleFormSubmit}>
            <input type="text"></input>
            <button>Submit</button>
        </form>
    )
}