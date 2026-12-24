const faqsFor = name => [
  { slug: `plan-${name.toLowerCase().replaceAll(" ", "-")}`, question: `How do I plan a ${name.toLowerCase()} holiday?`, answer: `Choose a package that matches your dates and preferred pace. Our team can tailor the itinerary, stays and experiences to suit your ${name.toLowerCase()} trip.` },
  { slug: `duration-${name.toLowerCase().replaceAll(" ", "-")}`, question: `How many days should I plan?`, answer: `Most ${name.toLowerCase()} trips work well in about a week. The right duration depends on your destinations and the experiences you want to include.` },
  { slug: `customise-${name.toLowerCase().replaceAll(" ", "-")}`, question: `Can I customise a ${name.toLowerCase()} package?`, answer: `Yes. Share your travel dates, group size and preferences, and we can adjust the route, accommodation and activities.` },
];

export const themes = [
  { slug: "honeymoon", name: "Honeymoon", type: "Romantic", description: "Thoughtful escapes for two, with scenic stays, special experiences and time to unwind together.", avgDuration: 6, faqs: faqsFor("Honeymoon") },
  { slug: "family", name: "Family", type: "Popular", description: "Easy-paced holidays with comfortable stays, family-friendly sightseeing and time for everyone to enjoy.", avgDuration: 6, faqs: faqsFor("Family") },
  { slug: "adventure", name: "Adventure", type: "Outdoor", description: "Get outside with mountain trails, river experiences and memorable journeys through India's wild landscapes.", avgDuration: 7, faqs: faqsFor("Adventure") },
  { slug: "friends-group", name: "Friends group", type: "Popular", description: "Bring your favourite people together for shared discoveries, flexible days and fun group experiences.", avgDuration: 5, faqs: faqsFor("Friends group") },
  { slug: "pilgrimage", name: "Pilgrimage", type: "Spiritual", description: "Meaningful journeys to revered temples, sacred rivers and peaceful places across India.", avgDuration: 5, faqs: faqsFor("Pilgrimage") },
  { slug: "beach-holidays", name: "Beach holidays", type: "Relaxing", description: "Slow coastal days with warm sands, turquoise water, local food and island adventures.", avgDuration: 5, faqs: faqsFor("Beach holidays") },
  { slug: "hill-stations", name: "Hill stations", type: "Relaxing", description: "Breathe in crisp mountain air, explore charming hill towns and take in wide Himalayan and Nilgiri views.", avgDuration: 5, faqs: faqsFor("Hill stations") },
  { slug: "wildlife", name: "Wildlife", type: "Outdoor", description: "Explore India's forests and grasslands with guided nature experiences and chances to spot remarkable wildlife.", avgDuration: 6, faqs: faqsFor("Wildlife") },
];
