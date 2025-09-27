import "./App.css";

import AppHeader from "../appHeader/AppHeader";
import GoogleMaps from "../googleMap/GoogleMap";
import CrewInfo from "../crewInfo/CrewInfo";

import useIssService from "../../services/IssService";


import { useState, useEffect } from "react"


function App() {
  const { getIssInfo, getCrewInfo } = useIssService();
  const [issData, setIssData] = useState(null);
  const [crewData, setCrewData] = useState(null);

  useEffect(() => {
    loadIssInfo();
    loadCrewInfo();

    const issInterval = setInterval(loadIssInfo, 5000);
    const crewInterval = setInterval(loadCrewInfo, 5000);

    return () => {
      clearInterval(issInterval);
      clearInterval(crewInterval);
    }
  }, []);

  const loadIssInfo = () => {
    getIssInfo()
      .then(onIssInfoLoaded)
  }

  const loadCrewInfo = () => {
    getCrewInfo()
      .then(onCrewInfoLoaded)
  }

  const onIssInfoLoaded = (res) => {
    setIssData(res);
  }

  const onCrewInfoLoaded = (res) => {
    setCrewData(res);
  }


  if (!issData || !crewData) return <div className="spinner">Fetching neccessary data...</div>

  return (
    <div className="app-grid">
      <AppHeader data={issData} />
      <GoogleMaps data={issData} />
      <CrewInfo crew={crewData} />
    </div>
  )
}

export default App
