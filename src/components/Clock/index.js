import { Component } from "react"
import "./index.css"

class Clock extends Component{
    state={date:new Date()}

    componentDidMount(){
        console.log("ComponentDidMount called")
        this.timerId=setInterval(this.trick,1000)
    }

    componentWillUnmount(){
        console.log("ComponentWillUnmount called")
        clearInterval(this.timerId)
    }

    trick=()=>{
        this.setState({date:new Date()})
    }

    render(){
        const {date}=this.state
        console.log(`Render called ${date}`)
        return(
            <div className="clock-container">
                <h1 className="heading">Clock</h1>
                <p className="time">{date.toLocaleTimeString()}</p>
            </div>
        )
    }
}

export default Clock