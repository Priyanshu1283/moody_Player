import { useState } from 'react'
import FaceExpression from './components/FacialExpression'
import './App.css'
import MoodSongs from './components/MoodSongs'
import SongUpload from './components/SongUpload'



function App() {

  const [songs, setSongs] = useState([
   
  ]);

  return (
    <>
     <FaceExpression setSongs={setSongs}/>
     <MoodSongs songs={songs}/>
     <div className=''>

     <SongUpload/>
     </div>
    </>
  )
}

export default App
