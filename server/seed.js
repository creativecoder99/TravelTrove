import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import DestinationGuide from './models/DestinationGuide.js';
import User from './models/User.js';
import TripItinerary from './models/TripItinerary.js';
import Review from './models/Review.js';
import TravelGroup from './models/TravelGroup.js';

dotenv.config();

// Connect to database
connectDB();

const seedDatabase = async () => {
  try {
    // Clear existing data and drop collections to remove old indexes
    await User.collection.drop().catch(() => console.log('User collection does not exist'));
    await DestinationGuide.collection.drop().catch(() => console.log('DestinationGuide collection does not exist'));
    await TripItinerary.collection.drop().catch(() => console.log('TripItinerary collection does not exist'));
    await Review.collection.drop().catch(() => console.log('Review collection does not exist'));
    await TravelGroup.collection.drop().catch(() => console.log('TravelGroup collection does not exist'));
    
    // Recreate collections with proper indexes
    await User.createIndexes();
    await DestinationGuide.createIndexes();
    await TripItinerary.createIndexes();
    await Review.createIndexes();
    await TravelGroup.createIndexes();
    
    console.log('Cleared existing data and recreated indexes');

    // Create Admin User
    const admin = new User({
      name: 'Admin User',
      email: 'admin@traveltrove.com',
      password: 'admin123',
      role: 'admin'
    });
    await admin.save();
    console.log('✅ Admin user created');

    // Create Regular Users
    const user1 = new User({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'user'
    });
    await user1.save();

    const user2 = new User({
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password123',
      role: 'user'
    });
    await user2.save();

    const user3 = new User({
      name: 'Mike Johnson',
      email: 'mike@example.com',
      password: 'password123',
      role: 'user'
    });
    await user3.save();

    console.log('✅ Regular users created');

    const adminId = admin._id;

    const destinations = [
      {
        title: 'Bali Paradise',
        city: 'Ubud',
        country: 'Indonesia',
        continent: 'Asia',
        summary: 'Experience the tropical paradise of Bali with its stunning beaches, rice terraces, and vibrant culture.',
        description: 'Bali is an Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches and coral reefs. The island is home to religious sites such as cliffside Uluwatu Temple. To the south, the beachside city of Kuta has lively bars, while Seminyak, Sanur and Nusa Dua are popular resort towns.',
        photos: [
          'http://localhost:5000/assets/images/destinations/bali-1.jpg',
          'http://localhost:5000/assets/images/destinations/bali-2.jpg'
        ],
        tags: ['beach', 'culture', 'adventure', 'tropical'],
        attractions: [
          { name: 'Tanah Lot Temple', type: 'Temple', entryFee: '$3', description: 'Ancient Hindu temple on a rock formation' },
          { name: 'Tegallalang Rice Terraces', type: 'Nature', entryFee: '$1', description: 'UNESCO rice paddies' },
          { name: 'Sacred Monkey Forest', type: 'Wildlife', entryFee: '$5', description: 'Sanctuary with hundreds of monkeys' }
        ],
        lodging: [
          { name: 'Ubud Hanging Gardens', type: 'Luxury Resort', priceRange: '$$$', description: '5-star jungle resort with infinity pool' },
          { name: 'Kuta Beach Hostel', type: 'Hostel', priceRange: '$', description: 'Budget-friendly beachside accommodation' }
        ],
        dining: [
          { name: 'Locavore', cuisine: 'Modern Indonesian', priceRange: '$$$', description: 'Fine dining with local ingredients' },
          { name: 'Warung Biah Biah', cuisine: 'Traditional', priceRange: '$', description: 'Authentic Balinese street food' }
        ],
        activities: [
          { name: 'Surfing Lessons', type: 'Water Sports', duration: '2 hours', cost: '$40', description: 'Learn to surf at Kuta Beach' },
          { name: 'Mount Batur Sunrise Trek', type: 'Hiking', duration: '6 hours', cost: '$50', description: 'Hike an active volcano' },
          { name: 'Balinese Cooking Class', type: 'Cultural', duration: '4 hours', cost: '$35', description: 'Learn traditional recipes' }
        ],
        bestTimeToVisit: 'April to October (dry season)',
        averageCost: '$50-100 per day',
        createdBy: adminId
      },
      {
        title: 'Paris - City of Light',
        city: 'Paris',
        country: 'France',
        continent: 'Europe',
        summary: 'Discover the romance and elegance of Paris, with its iconic landmarks, world-class museums, and exquisite cuisine.',
        description: 'Paris, France\'s capital, is a major European city and a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine.',
        photos: [
          'http://localhost:5000/assets/images/destinations/paris-1.jpg',
          'http://localhost:5000/assets/images/destinations/paris-2.jpg'
        ],
        tags: ['culture', 'art', 'romance', 'food'],
        attractions: [
          { name: 'Eiffel Tower', type: 'Landmark', entryFee: '$25', description: 'Iconic iron tower with city views' },
          { name: 'Louvre Museum', type: 'Museum', entryFee: '$18', description: 'World\'s largest art museum' },
          { name: 'Notre-Dame Cathedral', type: 'Cathedral', entryFee: 'Free', description: 'Gothic masterpiece (currently under renovation)' }
        ],
        lodging: [
          { name: 'Hotel Plaza Athénée', type: 'Luxury Hotel', priceRange: '$$$', description: '5-star palace hotel' },
          { name: 'Generator Paris', type: 'Hostel', priceRange: '$', description: 'Stylish budget accommodation' }
        ],
        dining: [
          { name: 'Le Jules Verne', cuisine: 'French', priceRange: '$$$', description: 'Michelin-starred restaurant in Eiffel Tower' },
          { name: 'L\'As du Fallafel', cuisine: 'Middle Eastern', priceRange: '$', description: 'Best falafel in the Marais' }
        ],
        activities: [
          { name: 'Seine River Cruise', type: 'Boat Tour', duration: '1.5 hours', cost: '$20', description: 'Scenic river tour past landmarks' },
          { name: 'Versailles Palace Tour', type: 'Cultural', duration: '4 hours', cost: '$65', description: 'Visit the opulent royal palace' },
          { name: 'Wine Tasting in Montmartre', type: 'Food & Drink', duration: '2 hours', cost: '$80', description: 'Sample French wines' }
        ],
        bestTimeToVisit: 'April-June, September-October',
        averageCost: '$100-200 per day',
        createdBy: adminId
      },
      {
        title: 'Tokyo Adventures',
        city: 'Tokyo',
        country: 'Japan',
        continent: 'Asia',
        summary: 'Experience the perfect blend of ancient traditions and cutting-edge technology in Japan\'s vibrant capital.',
        description: 'Tokyo, Japan\'s busy capital, mixes the ultramodern and the traditional, from neon-lit skyscrapers to historic temples. The opulent Meiji Shinto Shrine is known for its towering gate and surrounding woods.',
        photos: [
          'http://localhost:5000/assets/images/destinations/tokyo-1.jpg',
          'http://localhost:5000/assets/images/destinations/tokyo-2.jpg'
        ],
        tags: ['technology', 'culture', 'food', 'urban'],
        attractions: [
          { name: 'Senso-ji Temple', type: 'Temple', entryFee: 'Free', description: 'Tokyo\'s oldest Buddhist temple' },
          { name: 'Tokyo Skytree', type: 'Observation Deck', entryFee: '$20', description: 'Tallest structure in Japan' },
          { name: 'Tsukiji Outer Market', type: 'Market', entryFee: 'Free', description: 'Famous fish and food market' }
        ],
        lodging: [
          { name: 'Park Hyatt Tokyo', type: 'Luxury Hotel', priceRange: '$$$', description: '5-star hotel with city views' },
          { name: 'Capsule Hotel Anshin Oyado', type: 'Capsule Hotel', priceRange: '$', description: 'Unique Japanese budget stay' }
        ],
        dining: [
          { name: 'Sukiyabashi Jiro', cuisine: 'Sushi', priceRange: '$$$', description: '3-Michelin-star sushi restaurant' },
          { name: 'Ichiran Ramen', cuisine: 'Ramen', priceRange: '$', description: 'Famous tonkotsu ramen chain' }
        ],
        activities: [
          { name: 'Sumo Wrestling Match', type: 'Cultural', duration: '3 hours', cost: '$50', description: 'Watch traditional sumo' },
          { name: 'Tea Ceremony Experience', type: 'Cultural', duration: '1.5 hours', cost: '$40', description: 'Traditional Japanese tea ritual' },
          { name: 'Shibuya & Harajuku Tour', type: 'City Tour', duration: '4 hours', cost: '$60', description: 'Explore trendy neighborhoods' }
        ],
        bestTimeToVisit: 'March-May (cherry blossoms), September-November',
        averageCost: '$80-150 per day',
        createdBy: adminId
      },
      {
        title: 'Santorini Sunsets',
        city: 'Santorini',
        country: 'Greece',
        continent: 'Europe',
        summary: 'Witness breathtaking sunsets in this stunning Greek island paradise with white-washed buildings and blue domes.',
        description: 'Santorini is one of the Cyclades islands in the Aegean Sea. It was devastated by a volcanic eruption in the 16th century BC, forever shaping its rugged landscape. The whitewashed, cubiform houses of its 2 principal towns, Fira and Oia, cling to cliffs above an underwater caldera.',
        photos: [
          'http://localhost:5000/assets/images/destinations/santorini-1.jpg',
          'http://localhost:5000/assets/images/destinations/santorini-2.jpg'
        ],
        tags: ['beach', 'romance', 'island', 'sunset'],
        attractions: [
          { name: 'Oia Village', type: 'Village', entryFee: 'Free', description: 'Famous for stunning sunsets' },
          { name: 'Red Beach', type: 'Beach', entryFee: 'Free', description: 'Unique red volcanic sand beach' },
          { name: 'Akrotiri Archaeological Site', type: 'Ruins', entryFee: '$12', description: 'Ancient Minoan city' }
        ],
        lodging: [
          { name: 'Katikies Hotel', type: 'Luxury Cave Hotel', priceRange: '$$$', description: 'Cliffside luxury with infinity pool' },
          { name: 'Caveland Hostel', type: 'Hostel', priceRange: '$', description: 'Cave-style budget rooms' }
        ],
        dining: [
          { name: 'Ambrosia Restaurant', cuisine: 'Greek', priceRange: '$$$', description: 'Fine dining with caldera views' },
          { name: 'Lucky\'s Souvlakis', cuisine: 'Greek Street Food', priceRange: '$', description: 'Best gyros on the island' }
        ],
        activities: [
          { name: 'Volcano Boat Tour', type: 'Boat Tour', duration: '5 hours', cost: '$70', description: 'Visit volcano and hot springs' },
          { name: 'Wine Tasting Tour', type: 'Wine Tour', duration: '4 hours', cost: '$90', description: 'Sample volcanic wines' },
          { name: 'Sunset Catamaran Cruise', type: 'Boat Tour', duration: '5 hours', cost: '$120', description: 'Sail around the caldera at sunset' }
        ],
        bestTimeToVisit: 'April-November',
        averageCost: '$100-250 per day',
        createdBy: adminId
      },
      {
        title: 'Iceland Expedition',
        city: 'Reykjavik',
        country: 'Iceland',
        continent: 'Europe',
        summary: 'Explore the land of fire and ice, featuring glaciers, volcanoes, hot springs, and the magical Northern Lights.',
        description: 'Iceland, a Nordic island nation, is defined by its dramatic landscape with volcanoes, geysers, hot springs and lava fields. Massive glaciers are protected in Vatnajökull and Snæfellsjökull national parks.',
        photos: [
          'http://localhost:5000/assets/images/destinations/iceland-1.jpg',
          'http://localhost:5000/assets/images/destinations/iceland-2.jpg'
        ],
        tags: ['nature', 'adventure', 'northern lights', 'geothermal'],
        attractions: [
          { name: 'Blue Lagoon', type: 'Geothermal Spa', entryFee: '$70', description: 'Famous geothermal spa' },
          { name: 'Gullfoss Waterfall', type: 'Waterfall', entryFee: 'Free', description: 'Massive golden waterfall' },
          { name: 'Thingvellir National Park', type: 'National Park', entryFee: '$5', description: 'UNESCO World Heritage site' }
        ],
        lodging: [
          { name: 'The Retreat at Blue Lagoon', type: 'Luxury Resort', priceRange: '$$$', description: '5-star geothermal spa resort' },
          { name: 'Kex Hostel', type: 'Hostel', priceRange: '$', description: 'Hipster hostel in Reykjavik' }
        ],
        dining: [
          { name: 'Dill Restaurant', cuisine: 'New Nordic', priceRange: '$$$', description: 'Michelin-starred Icelandic cuisine' },
          { name: 'Bæjarins Beztu Pylsur', cuisine: 'Hot Dogs', priceRange: '$', description: 'Famous hot dog stand' }
        ],
        activities: [
          { name: 'Northern Lights Tour', type: 'Nature Tour', duration: '4 hours', cost: '$85', description: 'Chase the aurora borealis' },
          { name: 'Glacier Hiking', type: 'Adventure', duration: '5 hours', cost: '$120', description: 'Hike on a glacier' },
          { name: 'Golden Circle Tour', type: 'Sightseeing', duration: '8 hours', cost: '$100', description: 'Visit top natural wonders' }
        ],
        bestTimeToVisit: 'June-August (midnight sun), September-March (Northern Lights)',
        averageCost: '$150-300 per day',
        createdBy: adminId
      }
    ];

    // Add more destinations (total 15)
    const moreDestinations = [
      {
        title: 'Dubai Luxury',
        city: 'Dubai',
        country: 'United Arab Emirates',
        continent: 'Asia',
        summary: 'Experience ultra-modern architecture, luxury shopping, and desert adventures in this Arabian gem.',
        description: 'Dubai is a city and emirate in the United Arab Emirates known for luxury shopping, ultramodern architecture and a lively nightlife scene. Burj Khalifa, an 830m-tall tower, dominates the skyscraper-filled skyline.',
        photos: [
          'http://localhost:5000/assets/images/destinations/dubai-1.jpg',
          'http://localhost:5000/assets/images/destinations/dubai-2.jpg'
        ],
        tags: ['luxury', 'shopping', 'desert', 'modern'],
        attractions: [
          { name: 'Burj Khalifa', type: 'Skyscraper', entryFee: '$40', description: 'Tallest building in the world' },
          { name: 'Dubai Mall', type: 'Shopping', entryFee: 'Free', description: 'Largest mall in the world' }
        ],
        lodging: [
          { name: 'Burj Al Arab', type: 'Luxury Hotel', priceRange: '$$$', description: '7-star iconic sail-shaped hotel' }
        ],
        dining: [
          { name: 'At.mosphere', cuisine: 'International', priceRange: '$$$', description: 'Restaurant on 122nd floor' }
        ],
        activities: [
          { name: 'Desert Safari', type: 'Adventure', duration: '6 hours', cost: '$80', description: 'Dune bashing and BBQ dinner' },
          { name: 'Ski Dubai', type: 'Indoor Skiing', duration: '4 hours', cost: '$60', description: 'Ski in the desert' }
        ],
        bestTimeToVisit: 'November-March',
        averageCost: '$150-400 per day',
        createdBy: adminId
      },
      {
        title: 'New Zealand Adventure',
        city: 'Queenstown',
        country: 'New Zealand',
        continent: 'Oceania',
        summary: 'Adventure capital with stunning fjords, mountains, and extreme sports opportunities.',
        description: 'New Zealand is an island country known for its stunning natural beauty, from fjords to mountains. The country offers world-class hiking, adventure sports, and was the filming location for Lord of the Rings.',
        photos: [
          'http://localhost:5000/assets/images/destinations/newzealand-1.jpg',
          'http://localhost:5000/assets/images/destinations/newzealand-2.jpg'
        ],
        tags: ['adventure', 'nature', 'hiking', 'fjords'],
        attractions: [
          { name: 'Milford Sound', type: 'Fjord', entryFee: '$50', description: 'Stunning fjord with waterfalls' },
          { name: 'Mount Cook', type: 'Mountain', entryFee: 'Free', description: 'Highest peak in NZ' }
        ],
        lodging: [
          { name: 'The Rees Hotel', type: 'Luxury Resort', priceRange: '$$$', description: 'Lakeside luxury resort' }
        ],
        dining: [
          { name: 'Rata', cuisine: 'Contemporary NZ', priceRange: '$$$', description: 'Chef-owned restaurant' }
        ],
        activities: [
          { name: 'Bungee Jumping', type: 'Extreme Sport', duration: '2 hours', cost: '$150', description: 'Original bungee jump' },
          { name: 'Milford Sound Cruise', type: 'Boat Tour', duration: '8 hours', cost: '$180', description: 'Scenic fjord cruise' }
        ],
        bestTimeToVisit: 'December-February (summer)',
        averageCost: '$100-200 per day',
        createdBy: adminId
      },
      {
        title: 'Swiss Alps',
        city: 'Interlaken',
        country: 'Switzerland',
        continent: 'Europe',
        summary: 'Alpine paradise with stunning mountains, pristine lakes, and world-class skiing.',
        description: 'Switzerland is a mountainous Central European country, home to numerous lakes, villages and the high peaks of the Alps. Its cities contain medieval quarters, with landmarks like Zürich\'s Grossmünster Cathedral.',
        photos: [
          'http://localhost:5000/assets/images/destinations/switzerland-1.jpg',
          'http://localhost:5000/assets/images/destinations/switzerland-2.jpg'
        ],
        tags: ['mountains', 'skiing', 'lakes', 'luxury'],
        attractions: [
          { name: 'Jungfraujoch', type: 'Mountain', entryFee: '$150', description: 'Top of Europe viewpoint' },
          { name: 'Lake Brienz', type: 'Lake', entryFee: 'Free', description: 'Turquoise alpine lake' }
        ],
        lodging: [
          { name: 'Victoria-Jungfrau', type: 'Grand Hotel', priceRange: '$$$', description: '5-star historic hotel' }
        ],
        dining: [
          { name: 'Restaurant Taverne', cuisine: 'Swiss', priceRange: '$$', description: 'Traditional Swiss fondue' }
        ],
        activities: [
          { name: 'Paragliding', type: 'Adventure', duration: '2 hours', cost: '$180', description: 'Fly over the Alps' },
          { name: 'Scenic Train Ride', type: 'Sightseeing', duration: '4 hours', cost: '$200', description: 'Glacier Express' }
        ],
        bestTimeToVisit: 'December-March (skiing), June-September (hiking)',
        averageCost: '$200-400 per day',
        createdBy: adminId
      },
      {
        title: 'Barcelona Gaudi',
        city: 'Barcelona',
        country: 'Spain',
        continent: 'Europe',
        summary: 'Mediterranean city famous for Gaudi\'s architecture, beaches, and vibrant culture.',
        description: 'Barcelona, the cosmopolitan capital of Spain\'s Catalonia region, is known for its art and architecture. The fantastical Sagrada Família church and other modernist landmarks designed by Antoni Gaudí dot the city.',
        photos: [
          'http://localhost:5000/assets/images/destinations/barcelona-1.jpg',
          'http://localhost:5000/assets/images/destinations/barcelona-2.jpg'
        ],
        tags: ['architecture', 'beach', 'culture', 'food'],
        attractions: [
          { name: 'Sagrada Familia', type: 'Church', entryFee: '$35', description: 'Gaudi\'s unfinished masterpiece' },
          { name: 'Park Güell', type: 'Park', entryFee: '$10', description: 'Colorful mosaic park' }
        ],
        lodging: [
          { name: 'Hotel Arts Barcelona', type: 'Luxury Hotel', priceRange: '$$$', description: 'Beachfront 5-star hotel' }
        ],
        dining: [
          { name: 'Tickets', cuisine: 'Tapas', priceRange: '$$$', description: 'Avant-garde tapas bar' }
        ],
        activities: [
          { name: 'Gothic Quarter Walking Tour', type: 'City Tour', duration: '3 hours', cost: '$30', description: 'Explore medieval streets' },
          { name: 'Flamenco Show', type: 'Cultural', duration: '2 hours', cost: '$45', description: 'Traditional dance performance' }
        ],
        bestTimeToVisit: 'May-June, September-October',
        averageCost: '$80-150 per day',
        createdBy: adminId
      },
      {
        title: 'New York City',
        city: 'New York',
        country: 'United States',
        continent: 'North America',
        summary: 'The city that never sleeps, with iconic landmarks, world-class museums, and diverse culture.',
        description: 'New York City comprises 5 boroughs sitting where the Hudson River meets the Atlantic Ocean. At its core is Manhattan, a densely populated borough that\'s among the world\'s major commercial, financial and cultural centers.',
        photos: [
          'http://localhost:5000/assets/images/destinations/newyork-1.jpg',
          'http://localhost:5000/assets/images/destinations/newyork-2.jpg'
        ],
        tags: ['urban', 'culture', 'shopping', 'entertainment'],
        attractions: [
          { name: 'Statue of Liberty', type: 'Monument', entryFee: '$25', description: 'Iconic American symbol' },
          { name: 'Central Park', type: 'Park', entryFee: 'Free', description: 'Massive urban park' },
          { name: 'Times Square', type: 'Landmark', entryFee: 'Free', description: 'Bright lights and billboards' }
        ],
        lodging: [
          { name: 'The Plaza Hotel', type: 'Luxury Hotel', priceRange: '$$$', description: 'Historic 5-star hotel' }
        ],
        dining: [
          { name: 'Le Bernardin', cuisine: 'Seafood', priceRange: '$$$', description: '3-Michelin-star restaurant' }
        ],
        activities: [
          { name: 'Broadway Show', type: 'Entertainment', duration: '3 hours', cost: '$150', description: 'World-class theater' },
          { name: 'Empire State Building', type: 'Observation Deck', duration: '2 hours', cost: '$45', description: 'Iconic skyscraper views' }
        ],
        bestTimeToVisit: 'April-June, September-November',
        averageCost: '$150-300 per day',
        createdBy: adminId
      },
      {
        title: 'Machu Picchu Trek',
        city: 'Cusco',
        country: 'Peru',
        continent: 'South America',
        summary: 'Ancient Incan citadel high in the Andes mountains, one of the New Seven Wonders of the World.',
        description: 'Machu Picchu is an Incan citadel set high in the Andes Mountains in Peru. This 15th-century site is believed to have been a royal estate or sacred religious site for Inca leaders.',
        photos: [
          'http://localhost:5000/assets/images/destinations/machupicchu-1.jpg',
          'http://localhost:5000/assets/images/destinations/machupicchu-2.jpg'
        ],
        tags: ['history', 'hiking', 'mountains', 'adventure'],
        attractions: [
          { name: 'Machu Picchu Ruins', type: 'Archaeological Site', entryFee: '$60', description: 'Ancient Incan city' },
          { name: 'Huayna Picchu', type: 'Mountain', entryFee: '$10', description: 'Peak overlooking ruins' }
        ],
        lodging: [
          { name: 'Belmond Sanctuary Lodge', type: 'Luxury Hotel', priceRange: '$$$', description: 'Only hotel at the entrance' }
        ],
        dining: [
          { name: 'Tinkuy Restaurant', cuisine: 'Peruvian', priceRange: '$$', description: 'Buffet with local cuisine' }
        ],
        activities: [
          { name: 'Inca Trail Hike', type: 'Hiking', duration: '4 days', cost: '$600', description: 'Classic 4-day trek' },
          { name: 'Guided Ruins Tour', type: 'Cultural', duration: '3 hours', cost: '$40', description: 'Expert-led tour' }
        ],
        bestTimeToVisit: 'April-October (dry season)',
        averageCost: '$60-120 per day',
        createdBy: adminId
      },
      {
        title: 'Morocco Magic',
        city: 'Marrakech',
        country: 'Morocco',
        continent: 'Africa',
        summary: 'Exotic blend of markets, palaces, and Sahara desert adventures in North Africa.',
        description: 'Morocco is a North African country bordering the Atlantic Ocean and Mediterranean Sea, distinguished by its Berber, Arabian and European cultural influences.',
        photos: [
          'http://localhost:5000/assets/images/destinations/morocco-1.jpg',
          'http://localhost:5000/assets/images/destinations/morocco-2.jpg'
        ],
        tags: ['culture', 'desert', 'markets', 'adventure'],
        attractions: [
          { name: 'Jemaa el-Fnaa', type: 'Market Square', entryFee: 'Free', description: 'Bustling market square' },
          { name: 'Majorelle Garden', type: 'Garden', entryFee: '$7', description: 'Colorful botanical garden' }
        ],
        lodging: [
          { name: 'La Mamounia', type: 'Luxury Riad', priceRange: '$$$', description: 'Historic palace hotel' }
        ],
        dining: [
          { name: 'Le Jardin', cuisine: 'Moroccan', priceRange: '$$', description: 'Garden restaurant with tagines' }
        ],
        activities: [
          { name: 'Sahara Desert Tour', type: 'Adventure', duration: '3 days', cost: '$300', description: 'Camel trek and desert camp' },
          { name: 'Cooking Class', type: 'Culinary', duration: '4 hours', cost: '$50', description: 'Learn to make tagine' }
        ],
        bestTimeToVisit: 'March-May, September-November',
        averageCost: '$50-100 per day',
        createdBy: adminId
      },
      {
        title: 'Thailand Tropical',
        city: 'Bangkok',
        country: 'Thailand',
        continent: 'Asia',
        summary: 'Land of smiles with stunning temples, tropical beaches, and delicious street food.',
        description: 'Thailand is a Southeast Asian country known for tropical beaches, opulent royal palaces, ancient ruins and ornate temples displaying figures of Buddha.',
        photos: [
          'http://localhost:5000/assets/images/destinations/thailand-1.jpg',
          'http://localhost:5000/assets/images/destinations/thailand-2.jpg'
        ],
        tags: ['beach', 'culture', 'food', 'temples'],
        attractions: [
          { name: 'Grand Palace', type: 'Palace', entryFee: '$15', description: 'Ornate royal palace complex' },
          { name: 'Phi Phi Islands', type: 'Islands', entryFee: '$5', description: 'Stunning island beaches' }
        ],
        lodging: [
          { name: 'The Peninsula Bangkok', type: 'Luxury Hotel', priceRange: '$$$', description: '5-star riverside hotel' }
        ],
        dining: [
          { name: 'Jay Fai', cuisine: 'Thai Street Food', priceRange: '$$', description: 'Michelin-starred street food' }
        ],
        activities: [
          { name: 'Thai Cooking Class', type: 'Culinary', duration: '4 hours', cost: '$35', description: 'Learn Thai recipes' },
          { name: 'Island Hopping', type: 'Boat Tour', duration: '8 hours', cost: '$60', description: 'Visit multiple islands' }
        ],
        bestTimeToVisit: 'November-February',
        averageCost: '$30-70 per day',
        createdBy: adminId
      },
      {
        title: 'Vietnam Adventure',
        city: 'Hanoi',
        country: 'Vietnam',
        continent: 'Asia',
        summary: 'Rich history, stunning landscapes, and incredible cuisine from Halong Bay to Ho Chi Minh City.',
        description: 'Vietnam is a Southeast Asian country known for its beaches, rivers, Buddhist pagodas and bustling cities. Hanoi, the capital, pays homage to the nation\'s iconic Communist-era leader, Ho Chi Minh.',
        photos: [
          'http://localhost:5000/assets/images/destinations/vietnam-1.jpg',
          'http://localhost:5000/assets/images/destinations/vietnam-2.jpg'
        ],
        tags: ['culture', 'food', 'history', 'nature'],
        attractions: [
          { name: 'Halong Bay', type: 'Bay', entryFee: '$25', description: 'UNESCO World Heritage site with limestone islands' },
          { name: 'Hoi An Ancient Town', type: 'Historic Town', entryFee: '$7', description: 'Well-preserved trading port' }
        ],
        lodging: [
          { name: 'Sofitel Legend Metropole', type: 'Historic Hotel', priceRange: '$$$', description: 'Colonial-era luxury hotel' }
        ],
        dining: [
          { name: 'Pho Gia Truyen', cuisine: 'Vietnamese', priceRange: '$', description: 'Famous pho restaurant' }
        ],
        activities: [
          { name: 'Halong Bay Cruise', type: 'Boat Tour', duration: '2 days', cost: '$150', description: 'Overnight bay cruise' },
          { name: 'Motorbike Food Tour', type: 'Food Tour', duration: '4 hours', cost: '$45', description: 'Street food on scooter' }
        ],
        bestTimeToVisit: 'February-April, August-October',
        averageCost: '$25-60 per day',
        createdBy: adminId
      },
      {
        title: 'Norway Fjords',
        city: 'Bergen',
        country: 'Norway',
        continent: 'Europe',
        summary: 'Dramatic fjords, Northern Lights, and stunning Scandinavian landscapes.',
        description: 'Norway is a Scandinavian country encompassing mountains, glaciers and deep coastal fjords. The country is known for its natural beauty, Viking history, and high standard of living.',
        photos: [
          'http://localhost:5000/assets/images/destinations/norway-1.jpg',
          'http://localhost:5000/assets/images/destinations/norway-2.jpg'
        ],
        tags: ['fjords', 'nature', 'northern lights', 'hiking'],
        attractions: [
          { name: 'Geirangerfjord', type: 'Fjord', entryFee: 'Free', description: 'UNESCO World Heritage fjord' },
          { name: 'Preikestolen', type: 'Cliff', entryFee: 'Free', description: 'Dramatic cliff viewpoint' }
        ],
        lodging: [
          { name: 'Hotel Union Geiranger', type: 'Historic Hotel', priceRange: '$$$', description: 'Fjord-view hotel' }
        ],
        dining: [
          { name: 'Enhjørningen', cuisine: 'Seafood', priceRange: '$$$', description: 'Fresh local seafood' }
        ],
        activities: [
          { name: 'Fjord Cruise', type: 'Boat Tour', duration: '5 hours', cost: '$80', description: 'Scenic fjord tour' },
          { name: 'Trolltunga Hike', type: 'Hiking', duration: '10 hours', cost: '$40', description: 'Epic cliff formation hike' }
        ],
        bestTimeToVisit: 'May-September (fjords), September-March (Northern Lights)',
        averageCost: '$150-300 per day',
        createdBy: adminId
      }
    ];

    // Indian Destinations
    const indianDestinations = [
      {
        title: 'Taj Mahal Wonder',
        city: 'Agra',
        country: 'India',
        continent: 'Asia',
        summary: 'Visit the eternal symbol of love, one of the Seven Wonders of the World, and explore Mughal heritage.',
        description: 'The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal. The monument is a UNESCO World Heritage Site and represents the finest example of Mughal architecture.',
        photos: [
          'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200',
          'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200'
        ],
        tags: ['history', 'architecture', 'culture', 'unesco'],
        attractions: [
          { name: 'Taj Mahal', type: 'Monument', entryFee: 'Paid Entry', description: 'Iconic white marble mausoleum' },
          { name: 'Agra Fort', type: 'Fort', entryFee: 'Paid Entry', description: 'Red sandstone Mughal fort' },
          { name: 'Fatehpur Sikri', type: 'Historic City', entryFee: 'Paid Entry', description: 'Abandoned Mughal city' },
          { name: 'Mehtab Bagh', type: 'Garden', entryFee: 'Paid Entry', description: 'Garden with sunset Taj view' }
        ],
        lodging: [
          { name: 'The Oberoi Amarvilas', type: 'Luxury Hotel', priceRange: 'Premium', description: 'Taj-view luxury resort' },
          { name: 'Zostel Agra', type: 'Hostel', priceRange: 'Budget', description: 'Backpacker-friendly hostel' },
          { name: 'ITC Mughal', type: 'Heritage Hotel', priceRange: 'Mid-Range', description: 'Mughal-inspired luxury property' }
        ],
        dining: [
          { name: 'Peshawri', cuisine: 'North Indian', priceRange: 'Fine Dining', description: 'Authentic Northwest frontier cuisine' },
          { name: 'Pinch of Spice', cuisine: 'Multi-Cuisine', priceRange: 'Casual', description: 'Popular local restaurant' },
          { name: 'Joney\'s Place', cuisine: 'Italian & Continental', priceRange: 'Mid-Range', description: 'Rooftop restaurant with Taj view' }
        ],
        activities: [
          { name: 'Sunrise Taj Mahal Tour', type: 'Sightseeing', duration: '3 hours', cost: 'Guided Tour', description: 'Experience Taj at sunrise' },
          { name: 'Agra Heritage Walk', type: 'Cultural Walk', duration: '2 hours', cost: 'Walking Tour', description: 'Explore old Agra markets' },
          { name: 'Mughal Cooking Class', type: 'Culinary', duration: '3 hours', cost: 'Workshop', description: 'Learn Mughlai recipes' }
        ],
        bestTimeToVisit: 'October to March (pleasant weather)',
        averageCost: 'Budget-friendly destination with options for all',
        createdBy: adminId
      },
      {
        title: 'Jaipur - The Pink City',
        city: 'Jaipur',
        country: 'India',
        continent: 'Asia',
        summary: 'Explore royal palaces, majestic forts, and vibrant bazaars in Rajasthan\'s capital city.',
        description: 'Jaipur, the capital of Rajasthan, is known as the Pink City due to its distinctive colored buildings. Founded in 1727 by Maharaja Sawai Jai Singh II, the city showcases stunning architecture, rich culture, and royal heritage. It forms part of India\'s Golden Triangle tourist circuit with Delhi and Agra.',
        photos: [
          'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200',
          'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200'
        ],
        tags: ['palaces', 'culture', 'shopping', 'heritage'],
        attractions: [
          { name: 'Hawa Mahal', type: 'Palace', entryFee: 'Entry Fee', description: 'Iconic Palace of Winds' },
          { name: 'Amber Fort', type: 'Fort', entryFee: 'Entry Fee', description: 'Hilltop fort with elephant rides' },
          { name: 'City Palace', type: 'Palace', entryFee: 'Entry Fee', description: 'Royal residence and museum' },
          { name: 'Jantar Mantar', type: 'Observatory', entryFee: 'Entry Fee', description: 'UNESCO astronomical observatory' }
        ],
        lodging: [
          { name: 'Rambagh Palace', type: 'Heritage Hotel', priceRange: 'Luxury', description: 'Former royal palace, now Taj hotel' },
          { name: 'Samode Haveli', type: 'Heritage Haveli', priceRange: 'Mid-Range', description: 'Traditional mansion hotel' },
          { name: 'Moustache Hostel', type: 'Hostel', priceRange: 'Budget', description: 'Colorful backpacker hostel' }
        ],
        dining: [
          { name: 'Suvarna Mahal', cuisine: 'Rajasthani', priceRange: 'Fine Dining', description: 'Royal dining at Rambagh' },
          { name: 'Laxmi Misthan Bhandar', cuisine: 'Sweets & Snacks', priceRange: 'Budget', description: 'Famous for sweets since 1727' },
          { name: 'Chokhi Dhani', cuisine: 'Rajasthani', priceRange: 'Mid-Range', description: 'Village-themed dining experience' }
        ],
        activities: [
          { name: 'Hot Air Balloon Ride', type: 'Adventure', duration: '2 hours', cost: 'Activity Fee', description: 'Aerial view of Jaipur' },
          { name: 'Block Printing Workshop', type: 'Cultural', duration: '3 hours', cost: 'Workshop Fee', description: 'Learn traditional textile printing' },
          { name: 'Vintage Car Tour', type: 'Sightseeing', duration: '4 hours', cost: 'Tour Fee', description: 'City tour in royal vintage cars' }
        ],
        bestTimeToVisit: 'October to March',
        averageCost: 'Affordable with luxury options available',
        createdBy: adminId
      },
      {
        title: 'Kerala Backwaters',
        city: 'Alleppey',
        country: 'India',
        continent: 'Asia',
        summary: 'Experience serene backwaters, lush greenery, and authentic Kerala houseboat stays in God\'s Own Country.',
        description: 'Kerala, located on India\'s tropical Malabar Coast, is known for its palm-lined beaches, backwaters (a network of canals), and lush hill stations. Alleppey (Alappuzha) is the hub of Kerala\'s backwaters and is famous for its houseboat cruises, beaches, and Ayurvedic treatments.',
        photos: [
          'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200',
          'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=1200'
        ],
        tags: ['backwaters', 'nature', 'houseboats', 'ayurveda'],
        attractions: [
          { name: 'Alleppey Backwaters', type: 'Waterways', entryFee: 'Cruise Booking', description: 'Network of scenic canals' },
          { name: 'Marari Beach', type: 'Beach', entryFee: 'Free', description: 'Pristine coastal beach' },
          { name: 'Kumarakom Bird Sanctuary', type: 'Wildlife', entryFee: 'Entry Fee', description: 'Bird watching paradise' },
          { name: 'Ambalapuzha Temple', type: 'Temple', entryFee: 'Free', description: 'Ancient Krishna temple' }
        ],
        lodging: [
          { name: 'Luxury Houseboat', type: 'Houseboat', priceRange: 'Premium', description: 'Private backwater houseboat' },
          { name: 'Marari Beach Resort', type: 'Beach Resort', priceRange: 'Mid-Range', description: 'Eco-friendly beach resort' },
          { name: 'Backwater Homestay', type: 'Homestay', priceRange: 'Budget', description: 'Authentic local experience' }
        ],
        dining: [
          { name: 'Thaff Restaurant', cuisine: 'Kerala', priceRange: 'Casual', description: 'Authentic Kerala meals' },
          { name: 'Harbour Restaurant', cuisine: 'Seafood', priceRange: 'Mid-Range', description: 'Fresh coastal seafood' },
          { name: 'Houseboat Kitchen', cuisine: 'Traditional', priceRange: 'Included', description: 'Meals cooked on houseboat' }
        ],
        activities: [
          { name: 'Houseboat Cruise', type: 'Boat Tour', duration: '24 hours', cost: 'Cruise Package', description: 'Overnight backwater experience' },
          { name: 'Ayurvedic Massage', type: 'Wellness', duration: '2 hours', cost: 'Treatment Fee', description: 'Traditional Kerala therapy' },
          { name: 'Village Cycling Tour', type: 'Adventure', duration: '3 hours', cost: 'Tour Fee', description: 'Explore rural Kerala' },
          { name: 'Toddy Tapping Demo', type: 'Cultural', duration: '1 hour', cost: 'Experience Fee', description: 'Learn traditional palm wine extraction' }
        ],
        bestTimeToVisit: 'September to March',
        averageCost: 'Mid-range destination with budget options',
        createdBy: adminId
      },
      {
        title: 'Goa Beach Paradise',
        city: 'Panaji',
        country: 'India',
        continent: 'Asia',
        summary: 'India\'s beach capital with Portuguese heritage, vibrant nightlife, and water sports.',
        description: 'Goa is India\'s smallest state, known for its beaches, Portuguese colonial architecture, and vibrant nightlife. The state attracts millions of visitors each year with its unique blend of Indian and Portuguese cultures, beautiful beaches, and laid-back atmosphere.',
        photos: [
          'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200',
          'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=1200'
        ],
        tags: ['beaches', 'nightlife', 'water sports', 'heritage'],
        attractions: [
          { name: 'Basilica of Bom Jesus', type: 'Church', entryFee: 'Free', description: 'UNESCO World Heritage church' },
          { name: 'Fort Aguada', type: 'Fort', entryFee: 'Free', description: '17th-century Portuguese fort' },
          { name: 'Dudhsagar Falls', type: 'Waterfall', entryFee: 'Jeep Safari', description: 'Majestic four-tiered waterfall' },
          { name: 'Anjuna Flea Market', type: 'Market', entryFee: 'Free', description: 'Wednesday beach market' }
        ],
        lodging: [
          { name: 'Taj Exotica', type: 'Beach Resort', priceRange: 'Luxury', description: '5-star beachfront resort' },
          { name: 'Beach Shack', type: 'Beach Hut', priceRange: 'Budget', description: 'Rustic beach accommodation' },
          { name: 'Pousada by the Beach', type: 'Boutique Hotel', priceRange: 'Mid-Range', description: 'Portuguese-style guesthouse' }
        ],
        dining: [
          { name: 'Fisherman\'s Wharf', cuisine: 'Goan Seafood', priceRange: 'Mid-Range', description: 'Riverside Goan cuisine' },
          { name: 'Beach Shack Restaurant', cuisine: 'Continental & Goan', priceRange: 'Casual', description: 'Dining with sea views' },
          { name: 'Vinayak Family Restaurant', cuisine: 'Goan', priceRange: 'Budget', description: 'Local favorite for fish curry rice' }
        ],
        activities: [
          { name: 'Parasailing', type: 'Water Sports', duration: '15 minutes', cost: 'Activity Fee', description: 'Beach water sports' },
          { name: 'Scuba Diving', type: 'Water Sports', duration: '3 hours', cost: 'Diving Package', description: 'Explore underwater life' },
          { name: 'Spice Plantation Tour', type: 'Nature Tour', duration: '4 hours', cost: 'Tour Fee', description: 'Visit organic spice farms' },
          { name: 'Sunset Cruise', type: 'Boat Tour', duration: '2 hours', cost: 'Cruise Fee', description: 'Evening cruise on Mandovi River' }
        ],
        bestTimeToVisit: 'November to February',
        averageCost: 'Wide range from budget to luxury',
        createdBy: adminId
      },
      {
        title: 'Varanasi Spiritual Journey',
        city: 'Varanasi',
        country: 'India',
        continent: 'Asia',
        summary: 'Experience the spiritual heart of India on the banks of the holy Ganges River.',
        description: 'Varanasi, also known as Benares or Kashi, is one of the oldest continuously inhabited cities in the world. Situated on the banks of the sacred Ganges River, it is the spiritual capital of India and a major pilgrimage site for Hindus. The city is famous for its ghats (riverfront steps), temples, and the mesmerizing evening Ganga Aarti ceremony.',
        photos: [
          'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200',
          'https://images.unsplash.com/photo-1582276323136-e82aad16a65b?w=1200'
        ],
        tags: ['spiritual', 'culture', 'temples', 'heritage'],
        attractions: [
          { name: 'Dashashwamedh Ghat', type: 'Ghat', entryFee: 'Free', description: 'Main ghat with evening aarti' },
          { name: 'Kashi Vishwanath Temple', type: 'Temple', entryFee: 'Free', description: 'Sacred Shiva temple' },
          { name: 'Sarnath', type: 'Buddhist Site', entryFee: 'Entry Fee', description: 'Where Buddha gave first sermon' },
          { name: 'Assi Ghat', type: 'Ghat', entryFee: 'Free', description: 'Peaceful ghat for yoga and meditation' }
        ],
        lodging: [
          { name: 'BrijRama Palace', type: 'Heritage Hotel', priceRange: 'Luxury', description: 'Palace hotel on the Ganges' },
          { name: 'Ganges View Guesthouse', type: 'Guesthouse', priceRange: 'Budget', description: 'Simple rooms with river views' },
          { name: 'Suryauday Haveli', type: 'Boutique Hotel', priceRange: 'Mid-Range', description: 'Restored haveli with spa' }
        ],
        dining: [
          { name: 'Brown Bread Bakery', cuisine: 'Cafe', priceRange: 'Budget', description: 'NGO-run cafe with great food' },
          { name: 'Varuna Restaurant', cuisine: 'North Indian', priceRange: 'Mid-Range', description: 'Rooftop dining with Ganga views' },
          { name: 'Kashi Chat Bhandar', cuisine: 'Street Food', priceRange: 'Budget', description: 'Famous for local chaat' }
        ],
        activities: [
          { name: 'Sunrise Boat Ride', type: 'Boat Tour', duration: '2 hours', cost: 'Boat Hire', description: 'Watch sunrise over Ganges' },
          { name: 'Ganga Aarti Ceremony', type: 'Spiritual', duration: '1 hour', cost: 'Free', description: 'Evening prayer ritual' },
          { name: 'Walking Tour of Old City', type: 'Cultural Walk', duration: '3 hours', cost: 'Guide Fee', description: 'Explore narrow lanes and temples' },
          { name: 'Silk Weaving Workshop', type: 'Crafts', duration: '2 hours', cost: 'Workshop Fee', description: 'Learn Banarasi silk weaving' }
        ],
        bestTimeToVisit: 'October to March',
        averageCost: 'Very budget-friendly destination',
        createdBy: adminId
      }
    ];

    // Combine all destinations
    const allDestinations = [...destinations, ...moreDestinations, ...indianDestinations];

    // Insert destinations one by one using .save() to avoid casting issues
    const savedDestinations = [];
    for (const destinationData of allDestinations) {
      const destination = new DestinationGuide(destinationData);
      await destination.save();
      savedDestinations.push(destination);
    }

    console.log(`✅ Successfully seeded ${allDestinations.length} destinations!`);

    // Create Sample Itineraries
    const itinerary1 = new TripItinerary({
      title: '10 Days in Bali Paradise',
      destination: savedDestinations[0]._id, // Bali
      user: user1._id,
      startDate: new Date('2025-06-01'),
      endDate: new Date('2025-06-10'),
      budget: 2000,
      travelers: 2,
      dayPlans: [
        {
          day: 1,
          title: 'Arrival Day',
          activities: [
            { time: '14:00', activity: 'Arrive in Bali', location: 'Ngurah Rai Airport' },
            { time: '16:00', activity: 'Check into hotel in Ubud', location: 'Ubud' },
            { time: '18:00', activity: 'Visit Ubud Monkey Forest', location: 'Monkey Forest Road' }
          ]
        },
        {
          day: 2,
          title: 'Rice Terraces & Culture',
          activities: [
            { time: '08:00', activity: 'Tegallalang Rice Terraces', location: 'Tegallalang' },
            { time: '11:00', activity: 'Coffee plantation tour', location: 'Ubud' },
            { time: '13:00', activity: 'Lunch at Locavore', location: 'Ubud', notes: 'Reserve in advance' }
          ]
        },
        {
          day: 3,
          title: 'Mount Batur Adventure',
          activities: [
            { time: '03:00', activity: 'Mount Batur sunrise trek', location: 'Mount Batur' },
            { time: '10:00', activity: 'Hot springs', location: 'Toya Devasya' },
            { time: '14:00', activity: 'Return to Ubud', location: 'Ubud' }
          ]
        }
      ],
      notes: 'Book surfing lessons in advance',
      isPublic: true
    });
    await itinerary1.save();

    const itinerary2 = new TripItinerary({
      title: 'Paris Weekend Getaway',
      destination: savedDestinations[1]._id, // Paris
      user: user2._id,
      startDate: new Date('2025-07-15'),
      endDate: new Date('2025-07-18'),
      budget: 1500,
      travelers: 2,
      dayPlans: [
        {
          day: 1,
          title: 'Iconic Landmarks',
          activities: [
            { time: '10:00', activity: 'Arrive in Paris', location: 'Charles de Gaulle Airport' },
            { time: '15:00', activity: 'Visit Eiffel Tower', location: 'Champ de Mars' },
            { time: '19:00', activity: 'Seine River Cruise', location: 'Port de la Bourdonnais' }
          ]
        },
        {
          day: 2,
          title: 'Art & Culture',
          activities: [
            { time: '09:00', activity: 'Louvre Museum', location: 'Rue de Rivoli', notes: 'Book tickets online' },
            { time: '13:00', activity: 'Lunch in Le Marais', location: 'Le Marais' },
            { time: '15:00', activity: 'Notre-Dame area', location: 'Île de la Cité' }
          ]
        },
        {
          day: 3,
          title: 'Versailles Day Trip',
          activities: [
            { time: '08:00', activity: 'Versailles Palace day trip', location: 'Versailles' },
            { time: '18:00', activity: 'Evening at Montmartre', location: 'Montmartre' }
          ]
        }
      ],
      isPublic: true
    });
    await itinerary2.save();

    const itinerary3 = new TripItinerary({
      title: 'Tokyo Culture Trip',
      destination: savedDestinations[2]._id, // Tokyo
      user: user3._id,
      startDate: new Date('2025-09-01'),
      endDate: new Date('2025-09-07'),
      budget: 2500,
      travelers: 1,
      dayPlans: [
        {
          day: 1,
          title: 'Modern Tokyo',
          activities: [
            { time: '14:00', activity: 'Arrive in Tokyo', location: 'Narita Airport' },
            { time: '17:00', activity: 'Shibuya Crossing', location: 'Shibuya' },
            { time: '19:00', activity: 'Harajuku fashion district', location: 'Harajuku' }
          ]
        },
        {
          day: 2,
          title: 'Traditional Tokyo',
          activities: [
            { time: '09:00', activity: 'Senso-ji Temple', location: 'Asakusa' },
            { time: '13:00', activity: 'Akihabara electronics', location: 'Akihabara' },
            { time: '16:00', activity: 'Tokyo Skytree', location: 'Sumida' }
          ]
        }
      ],
      isPublic: true
    });
    await itinerary3.save();

    console.log('✅ Sample itineraries created');

    // Create Reviews
    const review1 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[0]._id, // Bali
      user: user1._id,
      userName: user1.name,
      rating: 5,
      title: 'Amazing Experience!',
      comment: 'Bali exceeded all my expectations. The rice terraces are breathtaking, the people are incredibly friendly, and the food is delicious. Highly recommend Ubud for a cultural experience!',
      location: 'Ubud, Bali',
      activity: 'Culture & Adventure',
      visitDate: new Date('2024-12-01'),
      helpful: 15
    });
    await review1.save();

    const review2 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[0]._id, // Bali
      user: user2._id,
      userName: user2.name,
      rating: 4,
      title: 'Beautiful but crowded',
      comment: 'Bali is stunning, but some tourist areas can be very crowded. I recommend visiting during off-season for a more peaceful experience.',
      location: 'Seminyak, Bali',
      activity: 'Beach & Relaxation',
      visitDate: new Date('2024-11-15'),
      helpful: 8
    });
    await review2.save();

    const review3 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[1]._id, // Paris
      user: user3._id,
      userName: user3.name,
      rating: 5,
      title: 'City of Dreams',
      comment: 'Paris is magical! Every corner is picture-perfect. The Louvre is a must-visit, and don\'t miss the sunset from Sacré-Cœur.',
      location: 'Paris',
      activity: 'History & Sightseeing',
      visitDate: new Date('2024-10-20'),
      helpful: 22
    });
    await review3.save();

    const review4 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[2]._id, // Tokyo
      user: user1._id,
      userName: user1.name,
      rating: 5,
      title: 'Modern Meets Traditional',
      comment: 'Tokyo is an incredible city where ancient temples sit alongside futuristic skyscrapers. The food scene is unmatched!',
      location: 'Tokyo',
      activity: 'Culture & Adventure',
      visitDate: new Date('2024-09-05'),
      helpful: 18
    });
    await review4.save();

    const review5 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[3]._id, // Santorini
      user: user2._id,
      userName: user2.name,
      rating: 5,
      title: 'Most Beautiful Sunset Ever',
      comment: 'Santorini sunsets in Oia are absolutely mesmerizing. The white and blue architecture is iconic. A bit pricey but worth it!',
      location: 'Santorini',
      activity: 'Nature & Photography',
      visitDate: new Date('2024-08-10'),
      helpful: 30
    });
    await review5.save();

    // Additional reviews for more destinations
    const review6 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[4]._id,
      user: user3._id,
      userName: user3.name,
      rating: 4,
      title: 'Great experience but crowded',
      comment: 'Amazing views from the top, but be prepared for long queues. Book tickets in advance to skip the lines. The sparkling lights show at night is magical.',
      location: 'Paris',
      activity: 'Tourism',
      visitDate: new Date('2024-07-15'),
      helpful: 12
    });
    await review6.save();

    const review7 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[5]._id,
      user: user1._id,
      userName: user1.name,
      rating: 5,
      title: 'Dream vacation come true',
      comment: 'Perfect weather, crystal clear waters, and friendly locals. The beaches are pristine and the sunsets are unforgettable. Already planning to return!',
      location: 'Bali',
      activity: 'Beach & Relaxation',
      visitDate: new Date('2024-06-20'),
      helpful: 25
    });
    await review7.save();

    const review8 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[6]._id,
      user: user2._id,
      userName: user2.name,
      rating: 5,
      title: "Shopper's paradise!",
      comment: 'The shopping experience is unparalleled. From luxury malls to street markets, you\'ll find everything. The food courts offer amazing local cuisine too!',
      location: 'Tokyo',
      activity: 'Shopping',
      visitDate: new Date('2024-05-10'),
      helpful: 18
    });
    await review8.save();

    const review9 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[7]._id,
      user: user3._id,
      userName: user3.name,
      rating: 4,
      title: 'Beautiful beaches and nightlife',
      comment: 'Great for beach lovers and party-goers. The island has something for everyone. Rent a scooter to explore hidden beaches. Watch out for traffic!',
      location: 'Phuket',
      activity: 'Beach & Nightlife',
      visitDate: new Date('2024-04-15'),
      helpful: 14
    });
    await review9.save();

    const review10 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[8]._id,
      user: user1._id,
      userName: user1.name,
      rating: 5,
      title: 'Historical marvel',
      comment: 'Walking through the Colosseum gave me goosebumps. The history comes alive here. Book a guided tour to truly appreciate the significance of this place.',
      location: 'Rome',
      activity: 'History & Sightseeing',
      visitDate: new Date('2024-03-20'),
      helpful: 28
    });
    await review10.save();

    const review11 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[9]._id,
      user: user2._id,
      userName: user2.name,
      rating: 5,
      title: 'Best pizza and pasta ever!',
      comment: 'The authentic Italian cuisine alone makes this trip worthwhile. Every meal was a culinary adventure. Don\'t skip the gelato shops!',
      location: 'Rome',
      activity: 'Food & Dining',
      visitDate: new Date('2024-02-14'),
      helpful: 32
    });
    await review11.save();

    const review12 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[10]._id,
      user: user3._id,
      userName: user3.name,
      rating: 4,
      title: 'Incredible skyline views',
      comment: 'The view from Marina Bay Sands is spectacular. The Gardens by the Bay light show is a must-see. Clean, safe, and well-organized city.',
      location: 'Singapore',
      activity: 'Sightseeing',
      visitDate: new Date('2024-01-10'),
      helpful: 20
    });
    await review12.save();

    const review13 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[11]._id,
      user: user1._id,
      userName: user1.name,
      rating: 5,
      title: 'Food heaven!',
      comment: 'Hawker centers offer the best local food at reasonable prices. Try the chili crab and chicken rice. The variety is mind-blowing!',
      location: 'Singapore',
      activity: 'Food & Culture',
      visitDate: new Date('2023-12-15'),
      helpful: 26
    });
    await review13.save();

    const review14 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[12]._id,
      user: user2._id,
      userName: user2.name,
      rating: 5,
      title: 'Spiritual and serene',
      comment: 'Visiting the ancient temples was a deeply moving experience. The city has a unique charm that blends tradition with modernity. Very peaceful.',
      location: 'Kyoto',
      activity: 'Culture & Spirituality',
      visitDate: new Date('2023-11-20'),
      helpful: 22
    });
    await review14.save();

    const review15 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[13]._id,
      user: user3._id,
      userName: user3.name,
      rating: 5,
      title: 'Times Square is electrifying!',
      comment: 'The energy of NYC is unmatched. From Broadway shows to world-class museums, there\'s never a dull moment. Walking through Central Park was so refreshing.',
      location: 'New York',
      activity: 'Entertainment & Culture',
      visitDate: new Date('2023-10-05'),
      helpful: 35
    });
    await review15.save();

    const review16 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[14]._id,
      user: user1._id,
      userName: user1.name,
      rating: 4,
      title: 'Amazing food diversity',
      comment: 'You can find cuisine from every corner of the world here. The pizza is legendary. Don\'t miss the street food in Queens!',
      location: 'New York',
      activity: 'Food & Dining',
      visitDate: new Date('2023-09-12'),
      helpful: 19
    });
    await review16.save();

    const review17 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[15]._id,
      user: user2._id,
      userName: user2.name,
      rating: 5,
      title: 'Vibrant and diverse',
      comment: 'London has so much to offer - from royal palaces to modern art galleries. The tube makes getting around super easy. Book museums in advance!',
      location: 'London',
      activity: 'Culture & History',
      visitDate: new Date('2023-08-08'),
      helpful: 24
    });
    await review17.save();

    const review18 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[16]._id,
      user: user3._id,
      userName: user3.name,
      rating: 4,
      title: 'Pub culture and fish & chips',
      comment: 'Experiencing authentic British pub culture was fantastic. The fish and chips are as good as advertised. Hyde Park is perfect for a relaxing afternoon.',
      location: 'London',
      activity: 'Food & Leisure',
      visitDate: new Date('2023-07-20'),
      helpful: 16
    });
    await review18.save();

    const review19 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[17]._id,
      user: user1._id,
      userName: user1.name,
      rating: 5,
      title: 'Stunning mountain views',
      comment: 'The Swiss Alps are absolutely breathtaking. Did the gondola ride up to Jungfraujoch - worth every penny. Perfect for nature lovers and photographers.',
      location: 'Swiss Alps',
      activity: 'Nature & Adventure',
      visitDate: new Date('2023-06-15'),
      helpful: 29
    });
    await review19.save();

    const review20 = new Review({
      reviewType: 'destination',
      destination: savedDestinations[18]._id,
      user: user2._id,
      userName: user2.name,
      rating: 3,
      title: 'Nice but overpriced',
      comment: 'Beautiful location but everything is quite expensive. The experience is good but manage your budget carefully. Still worth visiting once.',
      location: 'Paris',
      activity: 'Tourism',
      visitDate: new Date('2023-05-10'),
      helpful: 10
    });
    await review20.save();

    console.log('✅ Sample reviews created (20 reviews total)');

    // Create Travel Groups - Public and Private for each destination
    const groups = [];
    
    // Bali Groups
    const baliPublic = new TravelGroup({
      name: 'Bali Adventure Seekers',
      destination: savedDestinations[0]._id,
      creator: user1._id,
      description: 'Looking for adventure lovers to explore Bali together! Planning surfing, hiking Mount Batur, and exploring temples.',
      travelDates: {
        startDate: new Date('2025-08-01'),
        endDate: new Date('2025-08-14')
      },
      maxMembers: 8,
      currentMembers: [
        { user: user1._id, joinedAt: new Date() },
        { user: user2._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'public',
      budget: { min: 1500, max: 3000 },
      interests: ['adventure', 'surfing', 'hiking', 'culture']
    });
    await baliPublic.save();
    groups.push(baliPublic);

    const baliPrivate = new TravelGroup({
      name: 'Exclusive Bali Yoga Retreat',
      destination: savedDestinations[0]._id,
      creator: user2._id,
      description: 'Private yoga and wellness retreat in Ubud. Join by invitation only. Focus on mindfulness, healthy eating, and inner peace.',
      travelDates: {
        startDate: new Date('2025-07-10'),
        endDate: new Date('2025-07-17')
      },
      maxMembers: 6,
      currentMembers: [
        { user: user2._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'private',
      budget: { min: 2000, max: 3500 },
      interests: ['yoga', 'wellness', 'meditation', 'relaxation']
    });
    await baliPrivate.save();
    groups.push(baliPrivate);

    // Paris Groups
    const parisPublic = new TravelGroup({
      name: 'Paris Art & Culture Tour',
      destination: savedDestinations[1]._id,
      creator: user2._id,
      description: 'Join us for a week exploring Parisian museums, galleries, and historic sites. Perfect for art enthusiasts!',
      travelDates: {
        startDate: new Date('2025-09-15'),
        endDate: new Date('2025-09-22')
      },
      maxMembers: 6,
      currentMembers: [
        { user: user2._id, joinedAt: new Date() },
        { user: user3._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'public',
      budget: { min: 2000, max: 4000 },
      interests: ['art', 'museums', 'culture', 'food']
    });
    await parisPublic.save();
    groups.push(parisPublic);

    const parisPrivate = new TravelGroup({
      name: 'Paris Fashion Week Insider Group',
      destination: savedDestinations[1]._id,
      creator: user3._id,
      description: 'Private group for fashion industry professionals attending Paris Fashion Week. Exclusive invites to shows and events.',
      travelDates: {
        startDate: new Date('2025-09-25'),
        endDate: new Date('2025-10-02')
      },
      maxMembers: 5,
      currentMembers: [
        { user: user3._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'private',
      budget: { min: 5000, max: 10000 },
      interests: ['fashion', 'luxury', 'networking', 'shopping']
    });
    await parisPrivate.save();
    groups.push(parisPrivate);

    // Tokyo Groups
    const tokyoPublic = new TravelGroup({
      name: 'Tokyo Foodie Adventure',
      destination: savedDestinations[2]._id,
      creator: user1._id,
      description: 'Explore Tokyo\'s incredible food scene! From Michelin-star sushi to street ramen. All food lovers welcome!',
      travelDates: {
        startDate: new Date('2025-10-05'),
        endDate: new Date('2025-10-12')
      },
      maxMembers: 8,
      currentMembers: [
        { user: user1._id, joinedAt: new Date() },
        { user: user2._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'public',
      budget: { min: 2000, max: 4000 },
      interests: ['food', 'culture', 'sushi', 'restaurants']
    });
    await tokyoPublic.save();
    groups.push(tokyoPublic);

    const tokyoPrivate = new TravelGroup({
      name: 'Tokyo Anime & Manga Insiders',
      destination: savedDestinations[2]._id,
      creator: user3._id,
      description: 'Private group for serious anime/manga fans. Studio tours, exclusive merch hunting, and meeting local artists.',
      travelDates: {
        startDate: new Date('2025-11-15'),
        endDate: new Date('2025-11-22')
      },
      maxMembers: 6,
      currentMembers: [
        { user: user3._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'private',
      budget: { min: 1800, max: 3000 },
      interests: ['anime', 'manga', 'culture', 'shopping']
    });
    await tokyoPrivate.save();
    groups.push(tokyoPrivate);

    // Santorini Groups
    const santoriniPublic = new TravelGroup({
      name: 'Santorini Sunset Lovers',
      destination: savedDestinations[3]._id,
      creator: user2._id,
      description: 'Experience the world\'s most beautiful sunsets in Santorini! Wine tasting, beach hopping, and photography.',
      travelDates: {
        startDate: new Date('2025-06-20'),
        endDate: new Date('2025-06-27')
      },
      maxMembers: 10,
      currentMembers: [
        { user: user2._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'public',
      budget: { min: 2500, max: 4500 },
      interests: ['sunsets', 'wine', 'photography', 'beaches']
    });
    await santoriniPublic.save();
    groups.push(santoriniPublic);

    const santoriniPrivate = new TravelGroup({
      name: 'Santorini Luxury Wedding Party',
      destination: savedDestinations[3]._id,
      creator: user1._id,
      description: 'Private group for wedding guests. Exclusive villas, private yacht, and celebration events.',
      travelDates: {
        startDate: new Date('2025-08-15'),
        endDate: new Date('2025-08-20')
      },
      maxMembers: 15,
      currentMembers: [
        { user: user1._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'private',
      budget: { min: 4000, max: 8000 },
      interests: ['wedding', 'luxury', 'celebration', 'romance']
    });
    await santoriniPrivate.save();
    groups.push(santoriniPrivate);

    // Iceland Groups
    const icelandPublic = new TravelGroup({
      name: 'Iceland Northern Lights Expedition',
      destination: savedDestinations[4]._id,
      creator: user3._id,
      description: 'Winter expedition to see the Northern Lights! Includes glacier hiking, Blue Lagoon, and Golden Circle tour.',
      travelDates: {
        startDate: new Date('2025-11-01'),
        endDate: new Date('2025-11-08')
      },
      maxMembers: 10,
      currentMembers: [
        { user: user3._id, joinedAt: new Date() },
        { user: user1._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'public',
      budget: { min: 3000, max: 5000 },
      interests: ['northern lights', 'nature', 'photography', 'adventure']
    });
    await icelandPublic.save();
    groups.push(icelandPublic);

    const icelandPrivate = new TravelGroup({
      name: 'Iceland Photography Workshop',
      destination: savedDestinations[4]._id,
      creator: user2._id,
      description: 'Private photography workshop with professional guidance. Limited to serious photographers only.',
      travelDates: {
        startDate: new Date('2025-12-01'),
        endDate: new Date('2025-12-08')
      },
      maxMembers: 8,
      currentMembers: [
        { user: user2._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'private',
      budget: { min: 4000, max: 6000 },
      interests: ['photography', 'landscapes', 'aurora', 'workshops']
    });
    await icelandPrivate.save();
    groups.push(icelandPrivate);

    // Dubai Groups
    const dubaiPublic = new TravelGroup({
      name: 'Dubai Luxury Experience',
      destination: savedDestinations[5]._id,
      creator: user1._id,
      description: 'Experience Dubai\'s luxury lifestyle! Burj Khalifa, desert safari, shopping, and fine dining.',
      travelDates: {
        startDate: new Date('2025-12-15'),
        endDate: new Date('2025-12-22')
      },
      maxMembers: 8,
      currentMembers: [
        { user: user1._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'public',
      budget: { min: 3000, max: 6000 },
      interests: ['luxury', 'shopping', 'adventure', 'desert']
    });
    await dubaiPublic.save();
    groups.push(dubaiPublic);

    const dubaiPrivate = new TravelGroup({
      name: 'Dubai Business Networking Retreat',
      destination: savedDestinations[5]._id,
      creator: user3._id,
      description: 'Private networking event for entrepreneurs and investors. Exclusive business meetings and luxury experiences.',
      travelDates: {
        startDate: new Date('2026-01-10'),
        endDate: new Date('2026-01-15')
      },
      maxMembers: 12,
      currentMembers: [
        { user: user3._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'private',
      budget: { min: 5000, max: 10000 },
      interests: ['business', 'networking', 'luxury', 'innovation']
    });
    await dubaiPrivate.save();
    groups.push(dubaiPrivate);

    // New Zealand Groups
    const nzPublic = new TravelGroup({
      name: 'New Zealand Adventure Tour',
      destination: savedDestinations[6]._id,
      creator: user2._id,
      description: 'Ultimate adventure tour! Bungee jumping, skydiving, Milford Sound cruise, and Lord of the Rings locations.',
      travelDates: {
        startDate: new Date('2026-02-01'),
        endDate: new Date('2026-02-14')
      },
      maxMembers: 12,
      currentMembers: [
        { user: user2._id, joinedAt: new Date() },
        { user: user3._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'public',
      budget: { min: 3500, max: 5500 },
      interests: ['adventure', 'extreme sports', 'nature', 'hiking']
    });
    await nzPublic.save();
    groups.push(nzPublic);

    const nzPrivate = new TravelGroup({
      name: 'NZ Film Location Scouts',
      destination: savedDestinations[6]._id,
      creator: user1._id,
      description: 'Private group for film industry professionals scouting locations. Behind-the-scenes access.',
      travelDates: {
        startDate: new Date('2026-03-05'),
        endDate: new Date('2026-03-12')
      },
      maxMembers: 6,
      currentMembers: [
        { user: user1._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'private',
      budget: { min: 4000, max: 7000 },
      interests: ['film', 'photography', 'locations', 'professional']
    });
    await nzPrivate.save();
    groups.push(nzPrivate);

    // Switzerland Groups
    const swissPublic = new TravelGroup({
      name: 'Swiss Alps Skiing Adventure',
      destination: savedDestinations[7]._id,
      creator: user3._id,
      description: 'Epic skiing trip in the Swiss Alps! All skill levels welcome. Includes lessons for beginners.',
      travelDates: {
        startDate: new Date('2026-01-20'),
        endDate: new Date('2026-01-27')
      },
      maxMembers: 10,
      currentMembers: [
        { user: user3._id, joinedAt: new Date() },
        { user: user1._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'public',
      budget: { min: 3000, max: 5000 },
      interests: ['skiing', 'mountains', 'winter sports', 'adventure']
    });
    await swissPublic.save();
    groups.push(swissPublic);

    const swissPrivate = new TravelGroup({
      name: 'Exclusive Swiss Watch Tour',
      destination: savedDestinations[7]._id,
      creator: user2._id,
      description: 'Private tour of Swiss luxury watchmakers. Factory visits, exclusive showrooms, and collector meetups.',
      travelDates: {
        startDate: new Date('2026-04-10'),
        endDate: new Date('2026-04-15')
      },
      maxMembers: 8,
      currentMembers: [
        { user: user2._id, joinedAt: new Date() }
      ],
      status: 'open',
      privacy: 'private',
      budget: { min: 6000, max: 12000 },
      interests: ['watches', 'luxury', 'collectors', 'craftsmanship']
    });
    await swissPrivate.save();
    groups.push(swissPrivate);

    console.log(`✅ Created ${groups.length} travel groups (${groups.filter(g => g.privacy === 'public').length} public, ${groups.filter(g => g.privacy === 'private').length} private)`);
    
    // Log invite links for private groups
    console.log('\n📧 Private Group Invite Links:');
    for (const group of groups.filter(g => g.privacy === 'private')) {
      console.log(`  ${group.name}: ${group.inviteLink}`);
    }

    // Add some destinations to user favorites
    user1.favorites.push(savedDestinations[0]._id, savedDestinations[2]._id, savedDestinations[4]._id);
    await user1.save();

    user2.favorites.push(savedDestinations[1]._id, savedDestinations[3]._id);
    await user2.save();

    user3.favorites.push(savedDestinations[2]._id, savedDestinations[5]._id, savedDestinations[6]._id);
    await user3.save();

    console.log('✅ User favorites added');

    console.log('\n🎉 Database seeded successfully!');
    console.log('-----------------------------------');
    console.log('Admin User:');
    console.log('  Email: admin@traveltrove.com');
    console.log('  Password: admin123');
    console.log('\nRegular Users:');
    console.log('  Email: john@example.com | Password: password123');
    console.log('  Email: jane@example.com | Password: password123');
    console.log('  Email: mike@example.com | Password: password123');
    console.log('-----------------------------------\n');

    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    console.error(error.stack);
    process.exit(1);
  }
};

seedDatabase();

