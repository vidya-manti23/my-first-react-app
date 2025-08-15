import { useState ,useEffect} from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

const Card=({title}) => {
    const [count, setCount] = useState(0);
    const[hasliked,sethasliked]=useState(false);

    useEffect(()=>{
        console.log(`${title} has been liked: ${hasliked}`);
    },[hasliked]);

    return (
        <div className="card"
             onClick={() => setCount(count+1)}>
            <h2> {title}<br/> {count||null} </h2>
            <button onClick={() => sethasliked(!hasliked)}>
                {hasliked ? '❤️' : '🤍'}
            </button>
        </div>
    );
};

const App=()=>{

    return (
        <div className="card-container" >
            <Card title="star wars"/>
            <Card title="disney princess"/>
            <Card title="snow white"/>
        </div>
    )
}

export default App


