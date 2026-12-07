
import { Link } from 'react-router';
import Header from './Header.jsx';
import { useState } from 'react';
import PartList from './PartList.jsx';
const Home = () =>{
const [modal, setModal] = useState(false);
    function showModal(x){
        setModal(x);
    }
return (
    <div className="home" >
        <Header />
        <h1>Welcome to TwinFolio</h1>
        <h2>Two Worlds. Choose Where You Begin.</h2>
        <p>Step into multi-part speculative fiction and pick a universe below to start reading.</p>
        <div className="button">
            <a onClick={()=>showModal(true)}><h2>Conflux</h2>
            <p>Written by SalFar</p></a>
        <Link to="/1/0/0"> <h2>Greater Mankind</h2>
        <p>Written by Raka</p>   </Link>
        {modal?<PartList onClose={()=>showModal(false)}/>:null}
        </div>
    </div>
)

}

export default Home;