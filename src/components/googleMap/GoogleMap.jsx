import "./googleMap.css";

import { useState, useEffect } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const containerStyle = {
    width: "100%",
    height: "100%",
    minHeight: "300px",
}

const GoogleMaps = ({ data }) => {
    const [position, setPosition] = useState(null);

    useEffect(() => {
        if (data?.position) {
            setPosition(data.position)
        }
    }, [data]);

    return (
        <div className="google-map">
            {/* Підставте API-key тут  */}
            <LoadScript googleMapsApiKey="ЯКЩО_ВИ_ЦЕ_ЧИТАЄТЕ_ТО_ДЯКУЮ_ЩО_ПОГОДИЛИСЬ_ПІДСТАВИТИ_API-ключ_САМОСТІЙНО :)">
                <GoogleMap
                    mapContainerStyle={containerStyle}
                    center={position}
                    zoom={4}>

                    <Marker position={position} />
                </GoogleMap>
            </LoadScript>
        </div>
    )
}

export default GoogleMaps;