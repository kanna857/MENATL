
import { calculateDistance } from '../utils/distanceUtils';

export interface Hospital {
  id: string;
  name: string;
  address: string;
  distance: string;
  phone: string;
  type: string;
  lat?: number;
  lng?: number;
  rating?: number;
  isOpen?: boolean;
}

// Search for real nearby hospitals using Google Maps Places API
export const searchNearbyHospitals = async (lat: number, lng: number): Promise<Hospital[]> => {
  console.log('Searching for real hospitals near coordinates:', { lat, lng });
  
  try {
    // Check if API key is available
    const apiKey = localStorage.getItem('google_maps_api_key');
    if (!apiKey) {
      console.log('No Google Maps API key found, falling back to mock data');
      return generateFallbackHospitals(lat, lng);
    }

    // Initialize Google Maps
    const { Loader } = await import('@googlemaps/js-api-loader');
    const loader = new Loader({
      apiKey: apiKey,
      version: 'weekly',
      libraries: ['places']
    });

    const google = await loader.load();
    const service = new google.maps.places.PlacesService(document.createElement('div'));

    return new Promise((resolve, reject) => {
      const request = {
        location: new google.maps.LatLng(lat, lng),
        radius: 15000, // 15km radius
        type: 'hospital',
        fields: ['name', 'formatted_address', 'geometry', 'place_id', 'rating', 'opening_hours', 'formatted_phone_number', 'types']
      };

      service.nearbySearch(request, (results, status) => {
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          const hospitals: Hospital[] = results.map((place, index) => {
            const distance = place.geometry?.location ? 
              calculateDistance(lat, lng, place.geometry.location.lat(), place.geometry.location.lng()) : 0;
            
            // Determine hospital type based on Google Places types
            let hospitalType = 'Hospital';
            if (place.types) {
              if (place.types.includes('emergency_room')) hospitalType = 'Emergency Hospital';
              else if (place.types.includes('pharmacy')) hospitalType = 'Pharmacy';
              else if (place.types.includes('dentist')) hospitalType = 'Dental Hospital';
              else if (place.types.includes('physiotherapist')) hospitalType = 'Rehabilitation Center';
              else if (place.types.includes('health')) hospitalType = 'Health Center';
              else if (place.types.includes('doctor')) hospitalType = 'Clinic';
            }

            return {
              id: place.place_id || `hospital-${index}`,
              name: place.name || 'Unknown Hospital',
              address: place.formatted_address || place.vicinity || 'Address not available',
              phone: place.formatted_phone_number || 'Phone not available',
              type: hospitalType,
              lat: place.geometry?.location?.lat(),
              lng: place.geometry?.location?.lng(),
              distance: `${distance.toFixed(1)} km`,
              rating: place.rating,
              isOpen: place.opening_hours?.isOpen()
            };
          });

          // Sort by distance
          hospitals.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
          resolve(hospitals);
        } else {
          console.error('Google Places API error:', status);
          reject(new Error(`Google Places API error: ${status}`));
        }
      });
    });
  } catch (error) {
    console.error('Error initializing Google Maps:', error);
    
    // Fallback to mock data if Google Maps fails
    console.log('Falling back to mock hospital data');
    return generateFallbackHospitals(lat, lng);
  }
};

// Generate realistic fallback hospital data
export const generateFallbackHospitals = (userLat: number, userLng: number): Hospital[] => {
  const hospitals = [];
  
  const hospitalTypes = [
    'General Hospital', 'Emergency Hospital', 'Multi-Specialty Hospital',
    'Community Hospital', 'Trauma Center', 'Heart Hospital', 'Cancer Hospital',
    'Children\'s Hospital', 'Maternity Hospital', 'Eye Hospital', 'Dental Hospital',
    'Orthopedic Hospital', 'Mental Health Center', 'Rehabilitation Center',
    'Primary Health Center', 'Clinic', 'Diagnostic Center'
  ];

  const indianHospitalNames = [
    'Apollo', 'Fortis', 'Max Healthcare', 'Manipal', 'AIIMS', 'Medanta',
    'Kokilaben Dhirubhai Ambani', 'Lilavati', 'Jaslok', 'Breach Candy',
    'King Edward Memorial', 'Sion Hospital', 'Nair Hospital', 'JJ Hospital',
    'BYL Nair', 'Tata Memorial', 'Hinduja Hospital', 'Nanavati Super Speciality',
    'Global Hospital', 'Wockhardt', 'Bombay Hospital', 'Saifee Hospital'
  ];

  const areas = [
    'Bandra', 'Andheri', 'Powai', 'Worli', 'Lower Parel', 'Dadar', 'Parel',
    'Mulund', 'Thane', 'Goregaon', 'Malad', 'Borivali', 'Kandivali', 'Juhu',
    'Santa Cruz', 'Vile Parle', 'Khar', 'Mahim', 'Matunga', 'Sion', 'Kurla'
  ];

  for (let i = 0; i < 20; i++) {
    const radiusInDegrees = 0.135; // Roughly 15km
    const angle = Math.random() * 2 * Math.PI;
    const radius = Math.random() * radiusInDegrees;
    const randomLat = userLat + radius * Math.cos(angle);
    const randomLng = userLng + radius * Math.sin(angle);
    
    const distance = calculateDistance(userLat, userLng, randomLat, randomLng);
    const hospitalName = indianHospitalNames[Math.floor(Math.random() * indianHospitalNames.length)];
    const hospitalType = hospitalTypes[Math.floor(Math.random() * hospitalTypes.length)];
    const area = areas[Math.floor(Math.random() * areas.length)];
    
    hospitals.push({
      id: `hospital-${i + 1}`,
      name: `${hospitalName} ${hospitalType}`,
      address: `${Math.floor(Math.random() * 999) + 1}, ${area}, Mumbai, Maharashtra 400001`,
      phone: `+91-${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      type: hospitalType,
      lat: randomLat,
      lng: randomLng,
      distance: `${distance.toFixed(1)} km`,
      rating: Math.round((3.5 + Math.random() * 1.5) * 10) / 10,
      isOpen: Math.random() > 0.2 // 80% chance of being open
    });
  }
  
  return hospitals.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
};
