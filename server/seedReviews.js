import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Review from './models/Review.js';
import DestinationGuide from './models/DestinationGuide.js';
import User from './models/User.js';

dotenv.config();

const reviewsData = [
  {
    rating: 5,
    title: "Absolutely Breathtaking!",
    comment: "The Eiffel Tower at sunset was beyond my wildest dreams. The city of love lived up to its reputation. Highly recommend taking the evening tour!",
    location: "Paris",
    activity: "Sightseeing"
  },
  {
    rating: 4,
    title: "Great experience but crowded",
    comment: "Amazing views from the top, but be prepared for long queues. Book tickets in advance to skip the lines. The sparkling lights show at night is magical.",
    location: "Paris",
    activity: "Tourism"
  },
  {
    rating: 5,
    title: "A Must-Visit Destination",
    comment: "The architecture is stunning and the food is incredible. Spent hours just walking around and soaking in the atmosphere. Don't miss the nearby cafes!",
    location: "Paris",
    activity: "Food & Culture"
  },
  {
    rating: 3,
    title: "Nice but overpriced",
    comment: "Beautiful location but everything is quite expensive. The experience is good but manage your budget carefully. Still worth visiting once.",
    location: "Paris",
    activity: "Tourism"
  },
  {
    rating: 5,
    title: "Dream vacation come true",
    comment: "Perfect weather, crystal clear waters, and friendly locals. The beaches are pristine and the sunsets are unforgettable. Already planning to return!",
    location: "Bali",
    activity: "Beach & Relaxation"
  },
  {
    rating: 4,
    title: "Cultural paradise",
    comment: "Loved the temple visits and traditional dance performances. The Ubud rice terraces are a must-see. Great for both adventure and relaxation.",
    location: "Bali",
    activity: "Culture & Adventure"
  },
  {
    rating: 5,
    title: "Shopper's paradise!",
    comment: "The shopping experience is unparalleled. From luxury malls to street markets, you'll find everything. The food courts offer amazing local cuisine too!",
    location: "Tokyo",
    activity: "Shopping"
  },
  {
    rating: 5,
    title: "Tech wonderland",
    comment: "Visiting Akihabara was like stepping into the future. The blend of traditional and modern culture is fascinating. Public transport is incredibly efficient.",
    location: "Tokyo",
    activity: "Technology & Culture"
  },
  {
    rating: 4,
    title: "Beautiful beaches and nightlife",
    comment: "Great for beach lovers and party-goers. The island has something for everyone. Rent a scooter to explore hidden beaches. Watch out for traffic!",
    location: "Phuket",
    activity: "Beach & Nightlife"
  },
  {
    rating: 5,
    title: "Historical marvel",
    comment: "Walking through the Colosseum gave me goosebumps. The history comes alive here. Book a guided tour to truly appreciate the significance of this place.",
    location: "Rome",
    activity: "History & Sightseeing"
  },
  {
    rating: 5,
    title: "Best pizza and pasta ever!",
    comment: "The authentic Italian cuisine alone makes this trip worthwhile. Every meal was a culinary adventure. Don't skip the gelato shops!",
    location: "Rome",
    activity: "Food & Dining"
  },
  {
    rating: 4,
    title: "Incredible skyline views",
    comment: "The view from Marina Bay Sands is spectacular. The Gardens by the Bay light show is a must-see. Clean, safe, and well-organized city.",
    location: "Singapore",
    activity: "Sightseeing"
  },
  {
    rating: 5,
    title: "Food heaven!",
    comment: "Hawker centers offer the best local food at reasonable prices. Try the chili crab and chicken rice. The variety is mind-blowing!",
    location: "Singapore",
    activity: "Food & Culture"
  },
  {
    rating: 5,
    title: "Spiritual and serene",
    comment: "Visiting the ancient temples was a deeply moving experience. The city has a unique charm that blends tradition with modernity. Very peaceful.",
    location: "Kyoto",
    activity: "Culture & Spirituality"
  },
  {
    rating: 4,
    title: "Cherry blossom season is magical",
    comment: "If you can, visit during spring. The cherry blossoms are absolutely stunning. The Arashiyama bamboo grove is otherworldly.",
    location: "Kyoto",
    activity: "Nature & Photography"
  },
  {
    rating: 5,
    title: "Times Square is electrifying!",
    comment: "The energy of NYC is unmatched. From Broadway shows to world-class museums, there's never a dull moment. Walking through Central Park was so refreshing.",
    location: "New York",
    activity: "Entertainment & Culture"
  },
  {
    rating: 4,
    title: "Amazing food diversity",
    comment: "You can find cuisine from every corner of the world here. The pizza is legendary. Don't miss the street food in Queens!",
    location: "New York",
    activity: "Food & Dining"
  },
  {
    rating: 5,
    title: "Vibrant and diverse",
    comment: "London has so much to offer - from royal palaces to modern art galleries. The tube makes getting around super easy. Book museums in advance!",
    location: "London",
    activity: "Culture & History"
  },
  {
    rating: 4,
    title: "Pub culture and fish & chips",
    comment: "Experiencing authentic British pub culture was fantastic. The fish and chips are as good as advertised. Hyde Park is perfect for a relaxing afternoon.",
    location: "London",
    activity: "Food & Leisure"
  },
  {
    rating: 5,
    title: "Stunning mountain views",
    comment: "The Swiss Alps are absolutely breathtaking. Did the gondola ride up to Jungfraujoch - worth every penny. Perfect for nature lovers and photographers.",
    location: "Swiss Alps",
    activity: "Nature & Adventure"
  }
];

const seedReviews = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing reviews
    await Review.deleteMany({});
    console.log('Cleared existing reviews');

    // Drop old indexes if they exist
    try {
      await Review.collection.dropIndex('destination_1_user_1');
      console.log('Dropped old unique index');
    } catch (err) {
      // Index might not exist, that's fine
    }

    // Get all destinations and users
    const destinations = await DestinationGuide.find({});
    const users = await User.find({});

    if (destinations.length === 0) {
      console.log('No destinations found. Please seed destinations first.');
      process.exit(1);
    }

    if (users.length === 0) {
      console.log('No users found. Please seed users first.');
      process.exit(1);
    }

    console.log(`Found ${destinations.length} destinations and ${users.length} users`);

    // Create reviews
    const reviews = [];
    let reviewIndex = 0;

    for (const destination of destinations) {
      // Create 2-4 reviews per destination
      const numReviews = Math.floor(Math.random() * 3) + 2;
      
      for (let i = 0; i < numReviews && reviewIndex < reviewsData.length; i++) {
        const reviewData = reviewsData[reviewIndex % reviewsData.length];
        const randomUser = users[Math.floor(Math.random() * users.length)];
        
        reviews.push({
          reviewType: 'destination',
          destination: destination._id,
          user: randomUser._id,
          userName: randomUser.name,
          rating: reviewData.rating,
          title: reviewData.title,
          comment: reviewData.comment,
          location: destination.city || reviewData.location,
          activity: reviewData.activity,
          visitDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000), // Random date within last year
          helpful: Math.floor(Math.random() * 50)
        });
        
        reviewIndex++;
      }
    }

    const createdReviews = await Review.insertMany(reviews);
    console.log(`✅ Created ${createdReviews.length} reviews`);

    // Calculate and display stats
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    console.log(`📊 Average rating: ${avgRating.toFixed(2)}`);
    console.log(`⭐ Rating distribution:`);
    for (let i = 5; i >= 1; i--) {
      const count = reviews.filter(r => r.rating === i).length;
      console.log(`   ${i} stars: ${count} reviews`);
    }

    process.exit(0);
  } catch (error) {
    console.error('Error seeding reviews:', error);
    process.exit(1);
  }
};

seedReviews();
