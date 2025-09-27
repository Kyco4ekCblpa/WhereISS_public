import "./crewInfo.css";

const CrewInfo = ({ crew }) => {

    return (
        <div className="crew-info">
            <div className="crew-info__list">
                {crew.map((crewman, i) => (
                    <div className="crew-info__item" key={i}>
                        <img className="crew-info__img" src="https://placehold.co/45" alt="Crewman photo" />
                       
                        <div className="crew-info__name">
                            {crewman}
                        </div>
                    </div>
                ))}
            </div>

            <div className="crew-info__footer">
                Total amount: {crew.length} people on ISS
            </div>
        </div>
    )
}

export default CrewInfo;