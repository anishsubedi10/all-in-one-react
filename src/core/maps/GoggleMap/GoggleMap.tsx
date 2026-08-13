
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const containerStyle = {
    width: '100%',
    height: '400px'
};

const center = {
    lat: 27.7172,
    lng: 85.3240 // Kathmandu, as an example
};

function GoggleMap() {
    return (
        // <LoadScript googleMapsApiKey="YOUR_API_KEY">
        //   <GoogleMap
        //     mapContainerStyle={containerStyle}
        //     center={center}
        //     zoom={13}
        //   >
        //     <Marker position={center} />
        //   </GoogleMap>
        // </LoadScript>
        <iframe
            src="https://www.google.com/maps?q=27.7172,85.3240&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            loading="lazy"
        />
    );
}

export default GoggleMap;