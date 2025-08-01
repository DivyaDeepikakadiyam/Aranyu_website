// data.js - Travel data module for Andhra Pradesh travel website

export const data = {
  packages: [
    {
      id: "pkg1",
      title: "One day package",
      description: "3 days, 2 nights in the beautiful Araku Valley with coffee plantation visits",
      price: "₹9,999 per person",
      image: "./images/araku.jpg",
      link: "oneday.html"
    },
    {
      id: "pkg2",
      title: "Two days package",
      description: "2 days, 1 night beachfront stay with water activities",
      price: "₹7,499 per person",
      image: "./images/kkd.jpg",
      link: "twoday.html"
    },
    {
      id: "pkg3",
      title: "Three days package",
      description: "3-day eco-tour with jungle stays and waterfall visits",
      price: "₹8,999 per person",
      image: "./images/mared.jpg",
      link: "threeday.html"
    },
    {
      id: "pkg4",
      title: "four days package",
      description: "2-day cultural tour covering temples and historical sites",
      price: "₹6,999 per person",
      image: "./images/vij1.jpg",
      link: "fourday.html"
    },
    {
      id: "pkg5",
      title: "five days package",
      description: "7-day tour covering Araku, Kakinada, Maredumilli and Vijayawada",
      price: "₹22,499 per person",
      image: "./images/kerala.jpg",
      link: "oneday.html"
    },
    {
      id: "pkg6",
      title: "six days package",
      description: "4-day immersive tour with tribal village visits explore vibes",
      price: "₹12,999 per person",
      image: "./images/ooty.jpg",
      link: "threeday.html"
    }
  ],

  // no changes needed for below sections
  devotional: [
    {
      id: "dev1",
      title: "Tirupati",
      description: "2 days darshan package with accommodation and transport",
      price: "₹5,999 per person",
      image: "./images/tirupati.jpg"
    },
    {
      id: "dev2",
      title: "Srisailam Temple Tour",
      description: "3 days spiritual journey to Mallikarjuna Swamy Temple",
      price: "₹7,999 per person",
      image: "./images/sri2.jpg"
    },
    {
      id: "dev3",
      title: "Annavaram",
      description: "2 days exploration of ancient Buddhist sites",
      price: "₹6,499 per person",
      image: "./images/annavaram.jpg"
    },
    {
      id: "dev4",
      title: "Simhachalam",
      description: "1 day darshan package from Visakhapatnam",
      price: "₹2,999 per person",
      image: "./images/simhachala.jpg"
    },
    {
      id: "dev5",
      title: "Puri",
      description: "7 days covering major temples of Andhra Pradesh",
      price: "₹18,999 per person",
      image: "./images/puri2.jpg"
    },
    {
      id: "dev6",
      title: "vijayawada",
      description: "7 days covering major temples of Andhra Pradesh",
      price: "₹18,999 per person",
      image: "./images/vijayawada1.jpg"
    }
  ],

  hotels: [
    {
      id: "hotel1",
      name: "Araku Hill Resort",
      location: "Araku Valley",
      price: "₹4,500/night",
      rating: "4.6",
      image: "./images/room1.jpg",
      link: "hotal1.html"
    },
    {
      id: "hotel2",
      name: "Kakinada Beachfront Hotel",
      location: "Kakinada",
      price: "₹3,800/night",
      rating: "4.3",
      image: "./images/stay1.jpg",
      link: "hotal2.html"

    },
    {
      id: "hotel3",
      name: "Maredumilli Eco Lodge",
      location: "Maredumilli",
      price: "₹2,500/night",
      rating: "4.7",
      image: "./images/room2.jpg",
      link: "hotal3.html"
    },
    {
      id: "hotel4",
      name: "Vijayawada Grand",
      location: "Vijayawada",
      price: "₹3,200/night",
      rating: "4.4",
      image: "./images/room3.jpg",
      link: "hotal4.html"
    },
    {
      id: "hotel5",
      name: "kerala peace",
      location: "Araku Valley",
      price: "₹5,200/night",
      rating: "4.8",
      image: "./images/room4.jpg",
      link: "hotal5.html"
    },
    {
      id: "hotel6",
      name: "Ooty escape",
      location: "Kakinada",
      price: "₹2,800/night",
      rating: "4.2",
      image: "./images/stay2.jpg",
      link: "hotal6.html"
    }
  ],

  transport: [
    {
      id: "trans1",
      type: "Car Rental (Self Drive)",
      description: "Ideal for flexible city drives and scenic hill station getaways",
      price: "₹1,200/day",
      image: "./images/carrent.jpg"
    },
    {
      id: "trans2",
      type: "Bike Rental",
      description: "Perfect for adventurous solo or duo rides through valleys and forests",
      price: "₹400/day",
      image: "./images/bike.jpg"
    },
    {
      id: "trans3",
      type: "Auto Rickshaw",
      description: "Quick and affordable rides within urban towns and markets",
      price: "₹10/km",
      image: "./images/auto.jpg"
    },
    {
      id: "trans4",
      type: "Cycle Rental",
      description: "Enjoy nature-friendly rides through plantations and rural paths",
      price: "₹200/day",
      image: "./images/cycle.jpg"
    },
    {
      id: "trans5",
      type: "Cab with Driver",
      description: "Hassle-free travel with local drivers for long-distance routes",
      price: "₹2,500/day",
      image: "./images/carwithd.jpg"
    },
    {
      id: "trans6",
      type: "Boat Rental",
      description: "Peaceful water rides to explore coastal views and backwaters",
      price: "₹1,500/hour",
      image: "./images/boat.jpg"
    }
  ],

  camping: [
    {
      id: "camp1",
      name: "Araku Valley Camp",
      location: "Araku Valley",
      price: "₹1,800/night",
      rating: "4.7",
      image: "./images/camp1.jpg"
    },
    {
      id: "camp2",
      name: "Maredumilli Jungle Camp",
      location: "Maredumilli",
      price: "₹2,200/night",
      rating: "4.9",
      image: "./images/camp2.jpg"
    },
    {
      id: "camp3",
      name: "Kakinada Beach Camp",
      location: "Kakinada",
      price: "₹1,500/night",
      rating: "4.5",
      image: "./images/camp3.jpg"
    },
    {
      id: "camp4",
      name: "Kerala camp",
      location: "Araku Valley",
      price: "₹2,500/night",
      rating: "4.8",
      image: "./images/camp4.jpg"
    },
    {
      id: "camp5",
      name: "Ooty Riverside Camp",
      location: "Maredumilli",
      price: "₹2,000/night",
      rating: "4.6",
      image: "./images/camp5.jpg"
    },
    {
      id: "camp6",
      name: "Vijayawada Hill Camp",
      location: "Vijayawada",
      price: "₹1,200/night",
      rating: "4.3",
      image: "./images/camp6.jpg"
    }
  ]
};
