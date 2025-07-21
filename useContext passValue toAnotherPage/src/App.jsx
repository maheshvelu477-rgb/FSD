import React, {useState} from 'react';
import Login from './Login';
import Nav from './Nav';
import Home from './Home';

export const Context=React.createContext();

function App(){
        const [Username, setUsername] = useState('') // To store the username
        const [page, setPage]=useState('Login');// To manage current page
    return(
        <Context.Provider value={{Username, setUsername, setPage}}> {/* Redirect the information what we want */}
            <Nav setPage={setPage} />
            {page == 'Login' ? <Login /> :""}
            {page == 'Home' ? <Home /> :""} 
        </Context.Provider>
    )

}export default App;