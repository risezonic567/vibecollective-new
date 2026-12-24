const summer = ["March", "April", "May", "June"];
const winter = ["October", "November", "December", "January", "February"];
const allYear = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const packageRecords = [
  { slug: "romantic-kashmir-escape", title: "Romantic Kashmir Escape", destinationSlug: "kashmir", destinationName: "Kashmir", themes: ["honeymoon", "adventure"], nights: 5, days: 6, price: 34999, oldPrice: 39999, offer: "15% off", months: winter, shortDescription: "A private shikara ride, mountain views and a cosy valley stay.", highlights: ["Dal Lake shikara ride", "Gulmarg day trip", "Breakfast and private transfers"] },
  { slug: "manali-family-break", title: "Manali Family Break", destinationSlug: "manali", destinationName: "Manali", themes: ["family", "adventure"], nights: 4, days: 5, price: 24999, months: allYear, shortDescription: "A relaxed mountain holiday with a private cab and family-friendly stays.", highlights: ["Solang Valley excursion", "Family room stay", "Private transfers"] },
  { slug: "kerala-backwater-trail", title: "Kerala Backwater Trail", destinationSlug: "kerala", destinationName: "Kerala", themes: ["family", "beach-holidays"], nights: 6, days: 7, price: 29999, oldPrice: 34999, offer: "Limited seats", months: allYear, shortDescription: "Sail the backwaters, explore tea country and unwind by the coast.", highlights: ["Alleppey houseboat stay", "Munnar sightseeing", "Breakfast and transfers"] },
  { slug: "goa-beach-getaway", title: "Goa Beach Getaway", destinationSlug: "goa", destinationName: "Goa", themes: ["beach-holidays", "friends-group"], nights: 3, days: 4, price: 12999, months: allYear, shortDescription: "Easy beach days, lively markets and a comfortable north Goa stay.", highlights: ["Candolim hotel", "North Goa tour", "Airport transfers"] },
  { slug: "jaipur-royal-weekend", title: "Jaipur Royal Weekend", destinationSlug: "jaipur", destinationName: "Jaipur", themes: ["family", "weekend-getaways"], nights: 2, days: 3, price: 10999, months: winter, shortDescription: "Discover Jaipur's grand forts, colourful bazaars and local food.", highlights: ["Amber Fort visit", "City Palace tour", "Heritage hotel stay"] },
  { slug: "ladakh-high-pass-adventure", title: "Ladakh High Pass Adventure", destinationSlug: "ladakh", destinationName: "Ladakh", themes: ["adventure", "friends-group"], nights: 7, days: 8, price: 58999, months: summer, shortDescription: "Cross dramatic high passes and spend quiet nights under mountain skies.", highlights: ["Nubra Valley", "Pangong Lake", "Leh airport transfers"] },
  { slug: "goa-honeymoon-hideaway", title: "Goa Honeymoon Hideaway", destinationSlug: "goa", destinationName: "Goa", themes: ["honeymoon", "beach-holidays"], nights: 4, days: 5, price: 27999, oldPrice: 31999, offer: "12% off", months: allYear, shortDescription: "A private, slow-paced escape with a sunset cruise and beachside stay.", highlights: ["Candlelight dinner", "Sunset cruise", "Private airport transfers"] },
  { slug: "kashmir-family-valley-tour", title: "Kashmir Family Valley Tour", destinationSlug: "kashmir", destinationName: "Kashmir", themes: ["family", "adventure"], nights: 6, days: 7, price: 42999, months: summer, shortDescription: "Share the valleys, gardens and mountain scenery on a family trip.", highlights: ["Srinagar and Pahalgam", "Shikara experience", "Family-friendly hotels"] },
  { slug: "manali-weekend-retreat", title: "Manali Weekend Retreat", destinationSlug: "manali", destinationName: "Manali", themes: ["weekend-getaways", "friends-group"], nights: 2, days: 3, price: 11999, months: winter, shortDescription: "A quick mountain break with a warm stay and time to explore Old Manali.", highlights: ["Old Manali walk", "Mountain-view room", "Volvo transfer assistance"] },
  { slug: "kerala-honeymoon-bliss", title: "Kerala Honeymoon Bliss", destinationSlug: "kerala", destinationName: "Kerala", themes: ["honeymoon", "beach-holidays"], nights: 5, days: 6, price: 38999, oldPrice: 44999, offer: "Save ₹6,000", months: allYear, shortDescription: "A romantic houseboat and hill-station stay made for two.", highlights: ["Private houseboat", "Munnar plantation visit", "Special honeymoon room setup"] },
  { slug: "jaipur-family-heritage-holiday", title: "Jaipur Family Heritage Holiday", destinationSlug: "jaipur", destinationName: "Jaipur", themes: ["family", "weekend-getaways"], nights: 3, days: 4, price: 18999, months: winter, shortDescription: "A colourful introduction to Jaipur's forts, food and local crafts.", highlights: ["Amber Fort and Hawa Mahal", "Local craft walk", "Breakfast included"] },
  { slug: "ladakh-culture-trail", title: "Ladakh Culture Trail", destinationSlug: "ladakh", destinationName: "Ladakh", themes: ["adventure", "pilgrimage"], nights: 5, days: 6, price: 47999, months: summer, shortDescription: "Ancient monasteries and high-desert landscapes at an easy pace.", highlights: ["Thiksey Monastery", "Leh local tour", "Acclimatisation day"] },
  { slug: "goa-family-coast-holiday", title: "Goa Family Coast Holiday", destinationSlug: "goa", destinationName: "Goa", themes: ["family", "beach-holidays"], nights: 5, days: 6, price: 32999, months: allYear, shortDescription: "A roomy resort stay with easy beach access and family activities.", highlights: ["Family resort", "South Goa day tour", "Breakfast daily"] },
  { slug: "kashmir-winter-wonderland", title: "Kashmir Winter Wonderland", destinationSlug: "kashmir", destinationName: "Kashmir", themes: ["friends-group", "adventure"], nights: 4, days: 5, price: 31999, oldPrice: 36999, offer: "Winter offer", months: ["December", "January", "February"], shortDescription: "Experience winter in the valley with snowy views and warm stays.", highlights: ["Srinagar houseboat", "Gulmarg snow day", "Heated accommodation"] },
  { slug: "manali-honeymoon-escape", title: "Manali Honeymoon Escape", destinationSlug: "manali", destinationName: "Manali", themes: ["honeymoon", "adventure"], nights: 5, days: 6, price: 36999, months: winter, shortDescription: "A private mountain retreat with scenic drives and cosy evenings.", highlights: ["Candlelight dinner", "Solang Valley", "Honeymoon room decor"] },
  { slug: "kerala-family-nature-tour", title: "Kerala Family Nature Tour", destinationSlug: "kerala", destinationName: "Kerala", themes: ["family", "adventure"], nights: 7, days: 8, price: 44999, months: allYear, shortDescription: "From Munnar's tea hills to Kerala's peaceful waterways.", highlights: ["Munnar and Thekkady", "Periyar boat ride", "Private family cab"] },
  { slug: "jaipur-desert-and-palace-trail", title: "Jaipur Desert and Palace Trail", destinationSlug: "jaipur", destinationName: "Jaipur", themes: ["adventure", "friends-group"], nights: 5, days: 6, price: 27999, months: winter, shortDescription: "Pair Jaipur's royal landmarks with a night beneath desert stars.", highlights: ["Amber Fort", "Desert camp night", "Cultural evening"] },
  { slug: "ladakh-friends-road-trip", title: "Ladakh Friends Road Trip", destinationSlug: "ladakh", destinationName: "Ladakh", themes: ["friends-group", "adventure"], nights: 8, days: 9, price: 74999, oldPrice: 82999, offer: "Group offer", months: summer, shortDescription: "A road trip through Ladakh's iconic lakes, valleys and mountain passes.", highlights: ["Nubra and Pangong", "Local driver-guide", "Group stays"] },
  { slug: "goa-weekend-sun-break", title: "Goa Weekend Sun Break", destinationSlug: "goa", destinationName: "Goa", themes: ["weekend-getaways", "friends-group"], nights: 2, days: 3, price: 9999, months: allYear, shortDescription: "A simple long weekend of sunshine, local cafés and the sea.", highlights: ["Central beach stay", "Flexible check-in assistance", "Local recommendations"] },
  { slug: "kashmir-pilgrimage-and-valley", title: "Kashmir Pilgrimage and Valley", destinationSlug: "kashmir", destinationName: "Kashmir", themes: ["pilgrimage", "family"], nights: 7, days: 8, price: 54999, months: summer, shortDescription: "A thoughtfully paced spiritual journey through the Himalayan region.", highlights: ["Guided pilgrimage visits", "Srinagar stay", "Dedicated transfers"] },
  { slug: "manali-adventure-week", title: "Manali Adventure Week", destinationSlug: "manali", destinationName: "Manali", themes: ["adventure", "friends-group"], nights: 6, days: 7, price: 42999, months: summer, shortDescription: "Make room for river views, mountain trails and outdoor adventure.", highlights: ["Guided day hike", "River activity options", "Local transfers"] },
  { slug: "kerala-pilgrim-retreat", title: "Kerala Pilgrim Retreat", destinationSlug: "kerala", destinationName: "Kerala", themes: ["pilgrimage", "family"], nights: 4, days: 5, price: 26999, months: allYear, shortDescription: "A calm temple trail paired with Kerala's green landscapes.", highlights: ["Temple visits", "Comfortable centrally located stay", "Private transfers"] },
  { slug: "jaipur-honeymoon-royal-stay", title: "Jaipur Honeymoon Royal Stay", destinationSlug: "jaipur", destinationName: "Jaipur", themes: ["honeymoon", "weekend-getaways"], nights: 3, days: 4, price: 31999, oldPrice: 35999, offer: "10% off", months: winter, shortDescription: "Heritage hospitality, intimate dining and Jaipur's timeless charm.", highlights: ["Heritage hotel", "Private city tour", "Dinner for two"] },
  { slug: "ladakh-family-discovery", title: "Ladakh Family Discovery", destinationSlug: "ladakh", destinationName: "Ladakh", themes: ["family", "adventure"], nights: 6, days: 7, price: 69999, months: summer, shortDescription: "A family-friendly route with time to adjust to the high altitude.", highlights: ["Leh acclimatisation", "Nubra Valley", "Private family vehicle"] },
];

const destinationOverviews = {
  goa: "Enjoy Goa at your own pace, from relaxed beach mornings to lively local markets and coastal food. This plan balances included sightseeing with enough free time to make the trip your own.",
  kashmir: "Take in Kashmir's lakes, gardens and mountain scenery with a thoughtfully paced itinerary. Comfortable stays and private transfers make it easy to enjoy the valley along the way.",
  manali: "Spend time among Himalayan views, pine forests and the welcoming cafés of Manali. The itinerary combines scenic excursions with restful time at your stay.",
  kerala: "Discover Kerala's green hills, peaceful waterways and warm coastal culture. This itinerary pairs memorable local experiences with comfortable stays and transfers.",
  jaipur: "Explore Jaipur's forts, palaces and colourful bazaars with time to enjoy its local crafts and cuisine. A comfortable city stay keeps the Pink City's highlights close by.",
  ladakh: "Travel through Ladakh's high-altitude landscapes, monasteries and remarkable mountain lakes. The itinerary allows time to acclimatise and enjoy the region at a considered pace.",
};

function buildItinerary(item) {
  return Array.from({ length: item.days }, (_, index) => {
    const day = index + 1;
    if (day === 1) return { day, title: `Arrive in ${item.destinationName}`, description: `Meet your local representative, transfer to your stay in ${item.destinationName} and take time to settle in.` };
    if (day === item.days) return { day, title: "Departure", description: `Enjoy breakfast and a final relaxed morning before your transfer for the onward journey from ${item.destinationName}.` };
    const highlight = item.highlights[(day - 2) % item.highlights.length];
    return { day, title: highlight, description: `Spend the day discovering ${highlight.toLowerCase()} with time for scenic stops and a comfortable return to your ${item.destinationName} stay.` };
  });
}

export const packages = packageRecords.map(item => ({
  ...item,
  gallery: Array.from({ length: 5 }, (_, index) => ({ slug: `${item.slug}-photo-${index + 1}`, alt: `${item.destinationName} holiday photo ${index + 1}`, label: `Photo ${index + 1}` })),
  overview: `${item.shortDescription} ${destinationOverviews[item.destinationSlug]}`,
  itinerary: buildItinerary(item),
  inclusions: [
    `Accommodation for ${item.nights} nights in ${item.destinationName}`,
    "Daily breakfast at the hotel",
    "Private transfers as listed in the itinerary",
    "Sightseeing and experiences listed in the package highlights",
    "On-trip assistance from our local support team",
  ],
  exclusions: [
    "Airfare or train tickets unless listed in the inclusions",
    "Lunch, dinner and drinks unless specified",
    "Personal expenses, tips and optional activities",
    "Travel insurance and expenses caused by delays or weather",
  ],
  faqs: [
    { slug: `${item.slug}-customise`, question: "Can I customise this itinerary?", answer: `Yes. We can adjust the ${item.destinationName} itinerary to suit your dates, pace and preferences. Request a quote and tell us what you would like to change.` },
    { slug: `${item.slug}-booking`, question: "How do I confirm this package?", answer: "Send an enquiry with your travel dates and group size. Our team will confirm availability and share the final itinerary, inclusions and payment schedule before you book." },
    { slug: `${item.slug}-price`, question: "Is the displayed price per person?", answer: "Yes. The starting price is per person based on the standard room and group assumptions shared in your final quote. The price may change with dates, hotel choice or group size." },
  ],
  policies: [
    { title: "Booking and payment", description: "A package is confirmed after you approve the final itinerary and make the advance payment shown on your quote. The remaining balance is due before travel." },
    { title: "Changes and cancellation", description: "Change and cancellation charges depend on how close the request is to departure and the terms of the hotels and transport providers. Your quote will include the applicable terms." },
    { title: "Travel documents and local conditions", description: "Travellers are responsible for carrying valid identification and any permits required for their route. Itineraries may be adjusted for weather, safety or local operating conditions." },
  ],
  hotels: [{ name: `Selected stay in ${item.destinationName}`, category: "Sample 3–4 star stay", area: item.destinationName, note: "Final property is confirmed with your travel-date quote." }],
}));
