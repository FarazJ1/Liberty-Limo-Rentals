import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, User, ArrowRight, Tag, Clock } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  tags: string[];
}

const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const form = e.target as HTMLFormElement;
      const submitData = new FormData(form);
      
      const response = await fetch('https://formspree.io/f/mgvzgyrn', {
        method: 'POST',
        body: submitData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSubmitted(true);
        setEmail('');
      }
    } catch (error) {
      console.error('Newsletter signup error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const blogPosts: BlogPost[] = [
    {
      id: 'wedding-transportation-guide',
      title: 'The Ultimate Guide to Wedding Transportation Planning',
      excerpt: 'Everything you need to know about planning luxury transportation for your special day, from choosing the right vehicle to coordinating with your venue.',
      content: `# The Ultimate Guide to Wedding Transportation Planning

Your wedding day is one of the most important days of your life, and every detail matters – including how you and your wedding party arrive at your venue. Wedding transportation isn't just about getting from point A to point B; it's about making a statement, ensuring comfort, and creating unforgettable memories.

## Why Wedding Transportation Matters

Wedding transportation serves multiple purposes beyond simple logistics. It provides a moment of calm before the ceremony, ensures your bridal party arrives together and on time, and creates stunning photo opportunities. The right vehicle becomes part of your wedding story.

## Choosing the Perfect Vehicle

### For the Bride and Groom
- **Classic Stretch Limousine**: Timeless elegance with privacy partition
- **Luxury SUV**: Modern comfort with ample space for dress preservation
- **Vintage Rolls Royce**: Ultimate luxury for a fairy-tale entrance

### For the Wedding Party
- **Party Bus**: Keep the celebration going with music and refreshments
- **Coach Bus**: Comfortable group transportation for larger parties
- **Multiple Limousines**: Coordinate arrivals with matching vehicles

## Timeline Planning Tips

**6 Months Before**: Book your transportation to secure your preferred vehicles
**2 Months Before**: Confirm pickup times and locations with your coordinator
**1 Week Before**: Provide final headcount and any special requests
**Day Of**: Relax and enjoy your luxury transportation experience

## What's Included in Professional Wedding Transportation

- Professional chauffeur in formal attire
- Complimentary champagne service
- Red carpet treatment
- Decorated vehicle (upon request)
- Flexible scheduling for photos
- Coordination with wedding planner

## Making the Most of Your Wedding Transportation

Use travel time for final touch-ups, quiet moments together, and capturing candid photos. Your chauffeur can suggest scenic routes for photography and ensure you arrive relaxed and ready for your big moment.

Ready to plan your perfect wedding transportation? Contact us today for a personalized consultation and quote.`,
      author: 'Sarah Williams',
      date: '2025-01-10',
      category: 'Weddings',
      image: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg',
      readTime: '8 min read',
      tags: ['Wedding', 'Planning', 'Luxury']
    },
    {
      id: 'prom-party-bus-tips',
      title: '10 Tips for the Perfect Prom Night Party Bus Experience',
      excerpt: 'Make your prom night unforgettable with these expert tips for booking and enjoying your party bus rental.',
      content: `# 10 Tips for the Perfect Prom Night Party Bus Experience

Prom night is a milestone celebration that deserves to be unforgettable. A party bus rental can transform your prom experience from ordinary to extraordinary. Here are our top 10 tips for making the most of your prom party bus adventure.

## 1. Book Early for Best Selection

Prom season books up fast! Reserve your party bus 2-3 months in advance to ensure you get your preferred vehicle and date. Popular buses and peak dates fill up quickly.

## 2. Choose the Right Size

Count your group carefully and add 2-3 extra spots for comfort. A 20-passenger bus for 18 people is much more comfortable than cramming 20 into a 20-passenger vehicle.

## 3. Plan Your Route

- Pre-prom photos at scenic locations
- Dinner reservations (if applicable)
- Arrival time at prom venue
- After-prom activities
- Safe drop-off at designated locations

## 4. Set Ground Rules

Establish expectations with your group about behavior, music choices, and respect for the vehicle. Most companies have zero-tolerance policies for damage or inappropriate behavior.

## 5. Coordinate with Parents

Keep parents informed about pickup times, routes, and drop-off locations. Many companies provide real-time tracking for parent peace of mind.

## 6. Pack Smart

- Phone chargers
- Touch-up makeup
- Comfortable shoes for dancing
- Small snacks and water
- Emergency contact information

## 7. Capture the Memories

Take advantage of photo opportunities during the ride. Many party buses have great lighting and fun backdrops for group photos.

## 8. Respect the Schedule

Be ready at pickup time and communicate any changes immediately. Your chauffeur has a schedule to maintain for everyone's safety and enjoyment.

## 9. Tip Your Chauffeur

A 15-20% tip is standard for excellent service. Your chauffeur ensures your safety and helps make your night special.

## 10. Have a Backup Plan

Weather, traffic, or venue changes can happen. Work with your transportation company to have contingency plans in place.

Ready to book your prom party bus? Contact us today for availability and pricing!`,
      author: 'Jennifer Davis',
      date: '2025-01-05',
      category: 'Prom',
      image: 'https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg',
      readTime: '6 min read',
      tags: ['Prom', 'Party Bus', 'Tips']
    },
    {
      id: 'corporate-event-transportation',
      title: 'Elevating Corporate Events with Professional Transportation',
      excerpt: 'How luxury transportation can enhance your corporate events and impress clients and employees alike.',
      content: `# Elevating Corporate Events with Professional Transportation

In the corporate world, first impressions matter immensely. Professional transportation services can significantly enhance your corporate events, from client meetings to company celebrations, making a lasting impression on attendees while ensuring seamless logistics.

## The Business Case for Professional Transportation

Corporate transportation isn't just about luxury – it's a strategic business decision that demonstrates professionalism, ensures punctuality, and allows executives to be productive during travel time.

### Key Benefits:
- **Professional Image**: Arrive in style and make a strong first impression
- **Productivity**: Use travel time for calls, emails, and preparation
- **Reliability**: Professional chauffeurs ensure on-time arrivals
- **Safety**: Fully licensed, insured, and background-checked drivers
- **Convenience**: Door-to-door service eliminates parking concerns

## Types of Corporate Events Perfect for Luxury Transportation

### Executive Meetings
Impress clients and partners with executive sedan or luxury SUV service. Quiet, comfortable interiors provide the perfect environment for final preparations or confidential calls.

### Corporate Conferences
Coordinate group transportation to ensure all attendees arrive together and on time. Coach buses and party buses work well for larger groups.

### Client Entertainment
Wine tours, sporting events, and dinner outings become more enjoyable when transportation is handled professionally.

### Airport Transfers
Ensure VIP clients and executives experience seamless airport pickup and drop-off service with flight monitoring and meet-and-greet service.

## Choosing the Right Vehicle for Your Event

**Executive Sedans**: 1-3 passengers, perfect for C-level executives
**Luxury SUVs**: 4-6 passengers, ideal for small teams
**Stretch Limousines**: 8-10 passengers, great for client entertainment
**Party Buses**: 15-40 passengers, perfect for team building events
**Coach Buses**: 25-56 passengers, ideal for large group transportation

## Planning Corporate Transportation

### 30 Days Before
- Determine transportation needs and passenger counts
- Request quotes from professional transportation companies
- Book vehicles and confirm availability

### 1 Week Before
- Confirm final passenger counts and pickup locations
- Share itinerary details with transportation coordinator
- Distribute pickup information to attendees

### Day Of Event
- Arrive 5 minutes early at pickup locations
- Have contact information for transportation coordinator
- Provide feedback for future improvements

## Maximizing ROI on Corporate Transportation

Track the impact of professional transportation on your events:
- Client satisfaction scores
- On-time arrival rates
- Employee feedback
- Business development outcomes

Professional transportation is an investment in your company's image and your team's productivity. Contact us today to discuss your corporate transportation needs.`,
      author: 'Marcus Johnson',
      date: '2025-01-01',
      category: 'Corporate',
      image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg',
      readTime: '5 min read',
      tags: ['Corporate', 'Business', 'Professional']
    },
    {
      id: 'bachelor-party-ideas',
      title: 'Epic Bachelor Party Ideas with Luxury Transportation',
      excerpt: 'Creative bachelor party ideas that incorporate luxury party bus rentals for an unforgettable celebration.',
      content: `# Epic Bachelor Party Ideas with Luxury Transportation

Planning the perfect bachelor party requires creativity, coordination, and most importantly, safe transportation. A luxury party bus or limousine can transform an ordinary night out into an epic celebration that the groom and his friends will remember forever.

## Why Choose Luxury Transportation for Bachelor Parties

Bachelor parties often involve multiple venues, late-night activities, and celebratory drinks. Professional transportation ensures everyone stays safe while maximizing the fun.

### Safety and Convenience
- Professional designated driver for the entire event
- No need to coordinate multiple cars or rideshares
- Safe transportation between venues
- No parking hassles at busy nightlife districts

### Party Atmosphere
- Keep the celebration going between stops
- Premium sound system for your playlist
- LED lighting and party amenities
- Space for the entire bachelor party group

## Epic Bachelor Party Ideas

### The Ultimate Pub Crawl
Transform a traditional pub crawl into a VIP experience:
- **Route Planning**: Hit 4-5 of the city's best bars and breweries
- **VIP Treatment**: Skip lines with group reservations
- **Party Bus**: Keep the energy high between venues
- **Professional Photos**: Capture memories at each stop

### Casino Night Adventure
- **Luxury Transportation**: Arrive in style at premier casinos
- **Group Coordination**: Keep everyone together
- **Late Night Service**: Professional pickup whenever you're ready
- **Comfort**: Relax between gaming sessions

### Sporting Event Extravaganza
- **Tailgate Party**: Party bus becomes mobile tailgate headquarters
- **Game Transportation**: Avoid traffic and parking hassles
- **Post-Game Celebration**: Continue the party after the game
- **Team Spirit**: Decorate the bus in team colors

### Wine Country Bachelor Party
- **Sophisticated Celebration**: Wine tasting with the guys
- **Scenic Routes**: Enjoy beautiful vineyard views
- **Educational Experience**: Learn about wine making
- **Luxury Comfort**: Climate-controlled transportation

### Adventure Day Trip
- **Golf Tournament**: Transportation to premium golf courses
- **Outdoor Activities**: Hiking, fishing, or adventure sports
- **Equipment Storage**: Plenty of space for gear
- **Comfort**: Air conditioning and comfortable seating

## Choosing the Right Vehicle

### Party Bus (15-40 passengers)
**Perfect for**: Large groups, club hopping, extended celebrations
**Features**: Dance floor, bar area, premium sound system, LED lighting

### Stretch Limousine (8-14 passengers)
**Perfect for**: Smaller groups, upscale venues, sophisticated celebrations
**Features**: Luxury seating, mini bar, privacy partition, elegant atmosphere

### Luxury SUV (6-8 passengers)
**Perfect for**: Intimate groups, business-style events, golf outings
**Features**: Executive comfort, professional appearance, ample storage

## Planning Timeline

### 6-8 Weeks Before
- Book transportation and secure preferred vehicle
- Create guest list and collect contact information
- Plan route and make venue reservations

### 2-3 Weeks Before
- Confirm final headcount with transportation company
- Share itinerary with all participants
- Arrange any special decorations or amenities

### Week Of
- Confirm pickup times and locations
- Share emergency contact information
- Prepare playlist and any special requests

## Bachelor Party Etiquette

### Respect the Vehicle
- Follow all company policies
- Keep the party fun but respectful
- No damage to interior or equipment

### Tip Your Chauffeur
- 15-20% gratuity is standard for excellent service
- Your driver ensures everyone's safety and fun

### Plan for Everyone
- Consider all group members' preferences
- Have backup plans for weather or venue issues
- Ensure everyone has safe transportation home

## Making It Memorable

### Photo Opportunities
- Professional group photos at each venue
- Fun candid shots inside the party bus
- Social media worthy moments throughout the night

### Special Touches
- Custom decorations in team or theme colors
- Surprise elements planned with the transportation company
- Personalized playlist featuring the groom's favorite music

## Safety First

Remember, the goal is to create amazing memories while keeping everyone safe. Professional transportation allows you to focus on celebrating while leaving the driving to the experts.

Ready to plan an epic bachelor party? Contact us today to discuss your celebration and find the perfect luxury transportation for your group!`,
      author: 'David Chen',
      date: '2024-12-28',
      category: 'Bachelor Parties',
      image: 'https://images.pexels.com/photos/2533092/pexels-photo-2533092.jpeg',
      readTime: '7 min read',
      tags: ['Bachelor Party', 'Ideas', 'Celebration']
    },
    {
      id: 'atlanta-wine-tours',
      title: 'Discovering America\'s Best Wine Tours in Style',
      excerpt: 'Explore the nation\'s wine regions with luxury transportation to the country\'s best wineries and tasting rooms.',
      content: `# Discovering America's Best Wine Tours in Style

Wine touring has become one of America's most popular luxury experiences, and there's no better way to explore the country's finest vineyards than with professional transportation. From Napa Valley to the Finger Lakes, luxury wine tours offer the perfect blend of sophistication, safety, and unforgettable memories.

## Why Choose Professional Wine Tour Transportation

Wine tasting is meant to be enjoyed responsibly, and professional transportation ensures you can savor every moment without worrying about driving. Our luxury vehicles provide the perfect atmosphere for your wine country adventure.

### Safety First
- Professional designated driver for the entire day
- No worrying about parking at busy wineries
- Safe transportation between multiple locations
- Peace of mind for you and your group

### Enhanced Experience
- Luxury comfort between tastings
- Climate-controlled environment for wine purchases
- Professional knowledge of wine regions
- Flexible itinerary based on your preferences

## Popular Wine Regions We Serve

### California Wine Country
- **Napa Valley**: World-renowned for Cabernet Sauvignon
- **Sonoma County**: Diverse varietals and boutique wineries
- **Paso Robles**: Emerging region with innovative winemakers
- **Santa Barbara**: Cool climate wines and scenic beauty

### East Coast Wine Regions
- **Finger Lakes, New York**: Famous for Riesling and ice wines
- **Virginia Wine Country**: Historic region with modern techniques
- **Long Island**: Maritime climate perfect for Bordeaux varietals

### Emerging Wine Destinations
- **Texas Hill Country**: Rapidly growing wine scene
- **Oregon's Willamette Valley**: Pinot Noir paradise
- **Washington State**: Diverse climates and grape varieties

## Planning Your Perfect Wine Tour

### Group Size Considerations
- **Intimate Tours (2-6 people)**: Luxury SUV or sedan
- **Small Groups (8-14 people)**: Stretch limousine or party bus
- **Large Groups (15+ people)**: Coach bus or multiple vehicles

### Timing Your Visit
- **Harvest Season (August-October)**: Most exciting but busiest time
- **Spring (March-May)**: Beautiful scenery with fewer crowds
- **Winter (November-February)**: Intimate tastings and special events

### What to Expect
- Professional meet and greet at your location
- Comfortable transportation between wineries
- Cooled storage for wine purchases
- Flexible schedule based on your preferences
- Return transportation to your hotel or residence

## Wine Tour Etiquette and Tips

### Tasting Best Practices
- Pace yourself throughout the day
- Stay hydrated with water between tastings
- Take notes on wines you enjoy
- Ask questions - winemakers love to share their passion

### What to Bring
- Comfortable walking shoes
- Light jacket for cellar tours
- Camera for memorable moments
- Designated wine carrier or let us handle storage

## Luxury Amenities for Wine Tours

Our wine tour vehicles come equipped with:
- Climate-controlled wine storage
- Comfortable seating for relaxation
- Bluetooth connectivity for your playlist
- Complimentary water and light refreshments
- Professional chauffeur with wine region knowledge

## Booking Your Wine Tour Experience

Whether you're celebrating a special occasion or simply want to explore America's wine regions in style, our luxury transportation makes every wine tour unforgettable.

Contact us today to plan your perfect wine country adventure. We'll handle the driving while you focus on discovering your new favorite wines.`,
      author: 'Sarah Williams',
      date: '2024-12-20',
      category: 'Wine Tours',
      image: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg',
      readTime: '9 min read',
      tags: ['Wine Tours', 'America', 'Luxury']
    },
    {
      id: 'airport-transfer-benefits',
      title: 'Why Choose Professional Airport Transfer Services',
      excerpt: 'The benefits of booking professional airport transfers versus other transportation options for business and leisure travel.',
      content: `# Why Choose Professional Airport Transfer Services

Airport transportation can make or break the start and end of your trip. While there are many options available, professional airport transfer services offer unmatched reliability, comfort, and peace of mind for both business and leisure travelers.

## The Airport Transportation Challenge

Modern air travel comes with enough stress - flight delays, security lines, baggage concerns. Your ground transportation shouldn't add to that stress. Professional airport transfers eliminate the uncertainty and hassle of getting to and from the airport.

## Benefits of Professional Airport Transfers

### Reliability You Can Count On
- **Flight Monitoring**: We track your flight status in real-time
- **Punctual Service**: Professional drivers arrive early and wait
- **No Surge Pricing**: Fixed rates regardless of demand or weather
- **Guaranteed Availability**: Reserved vehicle specifically for you

### Comfort and Convenience
- **Door-to-Door Service**: Pickup and drop-off at your exact location
- **Luggage Assistance**: Professional help with bags and equipment
- **Climate Control**: Comfortable temperature regardless of weather
- **Spacious Vehicles**: Room to relax and prepare for your journey

### Professional Service
- **Licensed and Insured**: Fully certified commercial transportation
- **Background-Checked Drivers**: Professional, courteous chauffeurs
- **Local Knowledge**: Efficient routes and traffic awareness
- **Business Amenities**: Wi-Fi, charging ports, quiet environment

## Comparing Transportation Options

### Professional Airport Transfers vs. Rideshare
**Reliability**: 
- Professional: Guaranteed pickup, flight monitoring
- Rideshare: Variable availability, no flight tracking

**Cost Predictability**:
- Professional: Fixed rates, no surge pricing
- Rideshare: Dynamic pricing, especially during peak times

**Service Quality**:
- Professional: Uniformed chauffeurs, luxury vehicles
- Rideshare: Variable vehicle condition and driver experience

### Professional Transfers vs. Taxi Services
**Advance Planning**:
- Professional: Pre-booked, guaranteed service
- Taxi: Hope one is available, especially during busy times

**Vehicle Quality**:
- Professional: Well-maintained luxury fleet
- Taxi: Variable condition and cleanliness

**Pricing Transparency**:
- Professional: Fixed rates quoted in advance
- Taxi: Meter-based, can vary significantly

### Professional Transfers vs. Public Transportation
**Convenience**:
- Professional: Door-to-door service with luggage help
- Public: Multiple transfers, carrying your own bags

**Time Efficiency**:
- Professional: Direct route, no stops
- Public: Multiple stops, potential delays

**Comfort**:
- Professional: Private, climate-controlled luxury
- Public: Crowded, limited luggage space

## Business Travel Benefits

### Productivity on the Move
- **Mobile Office**: Wi-Fi and charging capabilities
- **Quiet Environment**: Make calls and review presentations
- **Stress Reduction**: Arrive refreshed and prepared
- **Professional Image**: Impress clients and colleagues

### Corporate Account Benefits
- **Simplified Billing**: One monthly invoice for all trips
- **Expense Tracking**: Detailed receipts for accounting
- **Priority Service**: Preferred scheduling and vehicle selection
- **Account Management**: Dedicated support for your company

## Leisure Travel Advantages

### Vacation Starts Immediately
- **Stress-Free Beginning**: No parking or navigation worries
- **Celebration Mode**: Start your vacation in luxury
- **Group Coordination**: Everyone travels together
- **Luggage Security**: Professional handling of belongings

### Special Occasions
- **Anniversary Trips**: Romantic start to your getaway
- **Family Vacations**: Comfortable space for everyone
- **Destination Weddings**: Elegant arrival for the wedding party
- **Milestone Celebrations**: VIP treatment for special trips

## Service Types Available

### Executive Sedan Service
**Perfect for**: Business travelers, couples, small groups
**Features**: Professional luxury, quiet environment, business amenities

### SUV Service
**Perfect for**: Families, groups with luggage, comfort priority
**Features**: Spacious interior, ample luggage capacity, all-weather capability

### Group Transportation
**Perfect for**: Corporate groups, family reunions, wedding parties
**Features**: Multiple passengers, coordinated service, group rates

## Booking Best Practices

### Advance Reservations
- **Book Early**: Especially during peak travel seasons
- **Provide Flight Details**: Enable flight monitoring service
- **Special Requests**: Communicate any specific needs
- **Contact Information**: Ensure we can reach you if needed

### Day of Travel
- **Confirm Details**: Double-check pickup time and location
- **Stay Connected**: Keep phone accessible for driver communication
- **Be Ready**: Professional service means punctual pickup
- **Communicate Changes**: Alert us immediately of any flight changes

## Cost Considerations

While professional airport transfers may cost more upfront than some alternatives, consider the total value:
- **Time Savings**: Direct routes and no waiting
- **Stress Reduction**: Priceless peace of mind
- **Reliability**: No missed flights due to transportation issues
- **Professional Image**: Important for business travelers

## Making the Right Choice

Professional airport transfer services are an investment in your travel experience. Whether you're traveling for business or pleasure, the reliability, comfort, and peace of mind are worth the investment.

Ready to experience stress-free airport transportation? Contact us today to book your professional airport transfer and start your journey in comfort and style.`,
      author: 'Marcus Johnson',
      date: '2024-12-15',
      category: 'Airport Transfers',
      image: 'https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg',
      readTime: '4 min read',
      tags: ['Airport', 'Travel', 'Convenience']
    }
  ];

  const categories = ['All', 'Weddings', 'Prom', 'Corporate', 'Bachelor Parties', 'Wine Tours', 'Airport Transfers'];

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPost = blogPosts[0];

  return (
    <div className="min-h-screen bg-gray-900 pt-32">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-30"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/2533092/pexels-photo-2533092.jpeg)'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 px-4"
          >
            <span className="text-amber-400">Luxury Transportation</span> Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto px-4"
          >
            Expert tips, planning guides, and insider insights for luxury limousine rentals, party bus services, wedding transportation, prom planning, corporate events, and special occasion celebrations.
          </motion.p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Article</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-80 object-cover"
                />
                <div className="absolute top-4 left-4 bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                  Featured
                </div>
              </div>
              
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <span className="bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                    {featuredPost.category}
                  </span>
                  <div className="flex items-center space-x-2 text-gray-400 text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-4">{featuredPost.title}</h3>
                <p className="text-gray-300 mb-6 text-lg leading-relaxed">{featuredPost.excerpt}</p>
                
                <div className="flex items-center space-x-4 mb-6">
                  <User className="w-5 h-5 text-amber-400" />
                  <span className="text-gray-300">By {featuredPost.author}</span>
                </div>
                
                <Link
                  to={`/blog/${featuredPost.id}`}
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-gray-900'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section ref={ref} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredPosts.slice(1).map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent" />
                    <div className="absolute top-4 right-4 bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                      {post.category}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-4 mb-3 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-400 mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-gray-700 text-gray-300 px-2 py-1 rounded text-xs"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-gray-400 text-sm">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                      
                      <Link
                        to={`/blog/${post.id}`}
                        className="text-amber-400 hover:text-amber-300 font-semibold text-sm flex items-center space-x-1 group-hover:translate-x-1 transition-transform"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gradient-to-r from-amber-400 to-yellow-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Stay in the Loop
            </h2>
            <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for the latest tips, event ideas, and exclusive offers from Liberty Limo Rentals.
            </p>
            
            {isSubmitted ? (
              <div className="bg-green-100 text-green-800 p-4 rounded-lg max-w-md mx-auto">
                <p className="font-semibold">Thank you for subscribing!</p>
                <p className="text-sm">You'll receive our latest updates and exclusive offers.</p>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit} 
                className="max-w-md mx-auto flex gap-4"
              >
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                  className="flex-1 bg-white border border-gray-300 rounded-full px-6 py-3 text-gray-900 focus:outline-none focus:border-gray-600"
                />
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-8 py-3 rounded-full font-semibold transition-colors ${
                    isSubmitting 
                      ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;