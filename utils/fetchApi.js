// import { mockProperties } from './mockData';

// export const baseUrl = 'https://bayut.p.rapidapi.com';

// export const fetchApi = async (url) => {
//   // ignore  'url' parameter & the axios request.
//   return {
//     hits: mockProperties
//   };
// };
/**import { mockProperties } from './mockData';

export const baseUrl = 'https://bayut.p.rapidapi.com';

export const fetchApi = async (url) => {
  // 1. We use JavaScript's built-in URL parser to read the query parameters
  const parsedUrl = new URL(url);
  
  // 2. We extract the exact filters you are clicking on the screen
  const purpose = parsedUrl.searchParams.get('purpose');
  const minPrice = parseInt(parsedUrl.searchParams.get('priceMin')) || 0;
  const maxPrice = parseInt(parsedUrl.searchParams.get('priceMax')) || 10000000;
  const roomsMin = parseInt(parsedUrl.searchParams.get('roomsMin')) || 0;

  // 3. We filter our fake database based on those rules!
  const filteredProperties = mockProperties.filter((property) => {
    
    // Filter by Rooms
    if (property.rooms < roomsMin) return false;

    // Filter by Price
    if (property.price < minPrice || property.price > maxPrice) return false;

    // Filter by Purpose (We will pretend properties over 100k are for sale, under are for rent)
    if (purpose === 'for-sale' && property.price < 100000) return false;
    if (purpose === 'for-rent' && property.price >= 100000) return false;

    return true; // Keep the property if it passes all tests
  });

  // 4. Return the newly filtered list
  return {
    hits: filteredProperties
  };
};**/
import { mockProperties } from './mockData';

export const baseUrl = 'https://bayut.p.rapidapi.com';

export const fetchApi = async (url) => {
  const parsedUrl = new URL(url);

  // ---------------------------------------------------------
  // NEW FEATURE: Are we asking for a specific property detail?
  // ---------------------------------------------------------
  const externalID = parsedUrl.searchParams.get('externalID');
  
  if (externalID) {
    // 1. Find the specific property the user clicked on
    const property = mockProperties.find((p) => p.externalID === externalID) || mockProperties[0];

    // 2. Inject all the rich details your PropertyDetails page needs!
    return {
      ...property, // Keep the existing price, title, rooms, etc.
      description: "This is a beautiful, premium property featuring modern architecture, spacious living areas, and a prime location. It is perfect for families or professionals looking for a blend of luxury and convenience in a quiet neighborhood.",
      type: "Apartment",
      purpose: property.price > 100000 ? "for-sale" : "for-rent",
      furnishingStatus: "Furnished",
      amenities: [
        { amenities: [{ text: "Swimming Pool" }, { text: "Gymnasium" }] },
        { amenities: [{ text: "Central A/C" }, { text: "Balcony" }] }
      ],
      // We give it an array of 3 high-quality Unsplash photos for your ImageScrollbar
      photos: [
        property.coverPhoto, 
        { url: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1000&q=80" },
        { url: "https://images.unsplash.com/photo-1505691938895-1758d7def511?auto=format&fit=crop&w=1000&q=80" }
      ]
    };
  }

  // ---------------------------------------------------------
  // OLD FEATURE: Are we just searching the list?
  // ---------------------------------------------------------
  const purpose = parsedUrl.searchParams.get('purpose');

  const filteredProperties = mockProperties.filter((property) => {
    if (purpose === 'for-sale') return property.price >= 100000;
    if (purpose === 'for-rent') return property.price < 100000;
    return true; 
  });

  return {
    hits: filteredProperties.length > 0 ? filteredProperties : mockProperties
  };
};