import image from './image.jfif'
import './Explain.css'

function Explain(){
    return(
        <div style={{borderTop:"5px solid brown"}}>
            <div className='Explain'>
                <h2>But Why?</h2>
                <img src={image} alt="img"/>
            </div>
        </div>
    ); 
}export default Explain;