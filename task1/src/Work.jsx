import './Work.css'
import Explain from './Explain';

function Work(){
    return (
        <div style={{borderTop:"5px solid brown"}}>
            <div className='Work'>
             <h2>How does this work?</h2>
             <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus blanditiis eius soluta, repellendus consequatur ex quasi quo, minima dicta perspiciatis sapiente voluptatum eveniet error non accusamus aliquam dolor quisquam reprehenderit fugiat, natus aut? Rerum nulla mollitia, qui saepe quod nisi, a eligendi aut adipisci odio optio praesentium commodi sint expedita?</p>
             <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam asperiores placeat adipisci cum voluptates deleniti? Nemo eligendi fugit praesentium aut.</p>
             <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cum enim autem corrupti minima quaerat fuga?</p>
            </div>
            <div>
                <Explain />
            </div>
        </div>
    );
}export default Work;