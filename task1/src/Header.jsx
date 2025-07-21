import Intro from './Intro'
import './Header.css'

function Header(){
    return(
        <div style={{borderBottom:"5px solid brown"}}>
            <div className='Header'>
             <h1>HTML Only</h1>
             <button>Navigation &#9660;</button>
             <select>
                <option></option>
                <option>Work</option>
                <option>Explain</option>
            </select>  
               
            <div>
                <Intro />
            </div>
            
            </div>
                      
        </div>
    ); 
}export default Header;