import "./appHeader.css";

const AppHeader = ({ data }) => {
    const { lat, lng } = data?.position || {};

    return (
        <div className="app-header">
            <div className="iss-info">
                <div className="iss-info__title">
                    ISS is now located at:
                </div>
                
                <div className="iss-info__location">
                    longitude: {lng}, latitude: {lat}
                </div>
            </div>

            <div className="date-time">
                <span className="date-time__clock">Сurrent UTC time: {data.time}</span>
                <br />{data.date}
            </div>
        </div>
    )
}

export default AppHeader;