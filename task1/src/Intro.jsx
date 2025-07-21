import './Intro.css'
import Work from './Work'

function Intro(){
    return(
        <div style={{borderTop:"5px solid brown"}}>
            <div className='Intro'>
                <h2>What is this?</h2>
                <p >Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam nam quia neque ad quam tenetur, autem adipisci consequatur minus explicabo!</p>
            </div>
            <div  >
               <Work />      
            </div>
         </div>
    )
}export default Intro; 