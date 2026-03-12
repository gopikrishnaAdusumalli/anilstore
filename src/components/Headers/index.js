
import {Link} from 'react-router-dom'


import './index.css'


const Headers = () => {

    return (
        <div className = "bg-container">
        <div className = "container">
        <Link to = "/" className = "item-link"><h1 className = "heading">Sri kavya digital Enterprises</h1></Link>
        <div className = "small-container">

        <Link className = "item-link" to = "/home"><p className = "paragraph">Home</p></Link>
        <Link className = "item-link" to = "/about"><p className = "paragraph">About</p></Link>
        <Link className = "item-link" to = "/services"><p className = "paragraph">Services</p></Link>
        <Link className = "item-link" to = "/contact"><p className = "paragraph">Contact</p></Link>

        </div>

        </div>
        </div>

    )
}

export default Headers 