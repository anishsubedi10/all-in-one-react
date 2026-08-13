import { useEffect } from 'react';
// import './App.css'
import Api from './core/Api/Api'
import GoggleMap from './core/maps/GoggleMap/GoggleMap';
import LeafletMap from './core/maps/GoggleMap/LeafletMap/LeafletMap';
import NumberToWords from './core/NumberToWords/NumberToWords';
import ItemsApp from './core/serverPractive/ItemsApp';

function App() {

  //  useEffect(() => {
  //     position: "right", // left or right
  //     contrast: true,
  //     increaseText: true,
  //     decreaseText: true,
  //     readableFont: true,
  //     highlightLinks: true,
  //   });
  // }, []);

  return (
    <>
      {/* <p>What is your name</p> */}
      {/* <Api /> */}
      {/* <GoggleMap/> */}
      {/* <LeafletMap /> */}
      {/* <NumberToWords /> */}
      <ItemsApp/>
    </>
  )
}

export default App
