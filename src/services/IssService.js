import {
    useHttp
} from "../hooks/http.hook";


const useIssService = () => {
    const {
        loading,
        error,
        request,
        clearError
    } = useHttp();

    const getIssInfo = async () => {
        const res = await request("/api/iss-now.json");

        return _transformIssInfo(res);
    }

    const getCrewInfo = async () => {
        const res = await request("/api/astros.json")

        return _transformCrewInfo(res);
    }

    const _transformIssInfo = (data) => {
        return {
            position: {
                lat: +data.iss_position.latitude,
                lng: +data.iss_position.longitude,
            },

            date: new Date(data.timestamp * 1000).toLocaleDateString("en-GB", {
                timeZone: "UTC"
            }),
            time: new Date(data.timestamp * 1000).toLocaleTimeString("en-GB", {
                timeZone: "UTC"
            }),
        }
    }

    const _transformCrewInfo = (data) => {
        const crewmans = data.people
            .filter((item) => item.craft === "ISS")
            .map((item) => item.name);

        return crewmans
    }

    return {
        loading,
        error,
        clearError,
        getIssInfo,
        getCrewInfo,
    };
}

export default useIssService;