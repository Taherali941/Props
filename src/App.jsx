import { createContext } from 'react';
import ChildA from './Components/ChildA';
import './index.css'
import ChildB from './Components/ChildB';

const userContext= createContext()

function App() {

  return (
    <>
       <userContext.Provider value={"fuck off"}>
          <ChildA/>
          <ChildB />
       </userContext.Provider>
    </>
  )
}

export default App;
export {userContext};
