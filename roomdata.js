const roomData = {
  "rooms": [
    {
      "id": 1,
      "title": "Forest View Cottage",
      "category": "Deluxe",
      "price": 5999,
      "tax": 1200,
      "rating": 4.8,
      "reviewCount": 124,
      "availability": 3,
      "description": "Enjoy scenic forest views from your private balcony with modern and tribal-inspired decor. This spacious cottage features a king-size bed, sitting area, and en-suite bathroom with rain shower.",
      "images": [
        "./images/view1.jpg",
        "./images/res1.jpg",
        "./images/bath1.jpg",
        "./images/bed1.jpg"
      ],
      "config": [
        "Total Rooms: 8 (4 on ground floor, 4 on first floor)",
        "Room Numbers: 101-104 (Ground), 201-204 (First)",
        "Maximum Occupancy: 4 persons per room"
      ],
      "highlights": [
        "Living Area: 350 sq.ft",
        "Bed Type: King Size",
        "Washrooms: 1 (with bathtub)",
        "Food: Breakfast included",
        "Balcony: Private with forest view",
        "Minimum Stay: 1 night"
      ],
      "facilities": [
        { "icon": "fa-snowflake", "name": "Air Conditioning", "available": true },
        { "icon": "fa-wifi", "name": "Free WiFi", "available": true },
        { "icon": "fa-tv", "name": "Smart TV", "available": true },
        { "icon": "fa-hot-tub", "name": "Hot Water", "available": true },
        { "icon": "fa-mug-hot", "name": "Tea/Coffee Maker", "available": true },
        { "icon": "fa-first-aid", "name": "First Aid Kit", "available": true },
        { "icon": "fa-swimming-pool", "name": "Private Pool", "available": false },
        { "icon": "fa-lock", "name": "Safe Deposit Box", "available": true },
        { "icon": "fa-umbrella-beach", "name": "Beach Access", "available": true },
        { "icon": "fa-parking", "name": "Free Parking", "available": true },
        { "icon": "fa-concierge-bell", "name": "Room Service", "available": true },
        { "icon": "fa-tshirt", "name": "Laundry Service", "available": true },
        { "icon": "fa-bicycle", "name": "Bicycle Rental", "available": false },
        { "icon": "fa-tree", "name": "Garden View", "available": true },
        { "icon": "fa-smoking-ban", "name": "Non-Smoking", "available": true },
        { "icon": "fa-wheelchair", "name": "Wheelchair Access", "available": true },
        { "icon": "fa-luggage-cart", "name": "Luggage Storage", "available": true }
      ],
      "offers": [
        {
            "title": "Tree House Villa",
            "description": "Includes guided nature walk and breakfast for 2",
            "code": "Tree82"
        },
        {
            "title": "Riverside Suite",
            "description": "15% off on Friday-Sunday stays",
            "code": "RIVER15"
        }
      ]
    },
    {
      "id": 2,
      "title": "Tree House Villa",
      "category": "Premium",
      "price": 8499,
      "tax": 1700,
      "rating": 4.9,
      "reviewCount": 87,
      "availability": 3,
      "description": "Elevated luxury with panoramic forest views, private deck, and premium amenities. Experience nature in comfort with our unique tree house villas featuring modern interiors and outdoor showers.",
      "images": [
        "./images/view2.jpg",
        "./images/res2.jpg",
        "./images/bath2.jpg",
        "./images/bed2.jpg"
      ],
      "config": [
        "Total Rooms: 4 (all elevated)",
        "Room Numbers: 301-304",
        "Maximum Occupancy: 3 persons per room"
      ],
      "highlights": [
        "Living Area: 400 sq.ft",
        "Bed Type: King Size (can be converted to twins)",
        "Washrooms: 1 (with outdoor shower)",
        "Food: Breakfast and dinner included",
        "Deck: Private with panoramic views",
        "Minimum Stay: 2 nights"
      ],
      "facilities": [
        { "icon": "fa-snowflake", "name": "Air Conditioning", "available": true },
        { "icon": "fa-wifi", "name": "Free WiFi", "available": true },
        { "icon": "fa-tv", "name": "Smart TV", "available": true },
        { "icon": "fa-hot-tub", "name": "Hot Water", "available": true },
        { "icon": "fa-mug-hot", "name": "Tea/Coffee Maker", "available": true },
        { "icon": "fa-first-aid", "name": "First Aid Kit", "available": true },
        { "icon": "fa-swimming-pool", "name": "Private Pool", "available": false },
        { "icon": "fa-lock", "name": "Safe Deposit Box", "available": true },
        { "icon": "fa-umbrella-beach", "name": "Beach Access", "available": true },
        { "icon": "fa-parking", "name": "Free Parking", "available": false },
        { "icon": "fa-concierge-bell", "name": "Room Service", "available": true },
        { "icon": "fa-tshirt", "name": "Laundry Service", "available": true },
        { "icon": "fa-bicycle", "name": "Bicycle Rental", "available": true },
        { "icon": "fa-tree", "name": "Garden View", "available": true },
        { "icon": "fa-smoking-ban", "name": "Non-Smoking", "available": true },
        { "icon": "fa-wheelchair", "name": "Wheelchair Access", "available": false },
        { "icon": "fa-luggage-cart", "name": "Luggage Storage", "available": true }
      ],
      "offers": [
        {
           "title": "Riverside Suite",
           "description": "15% off on Friday-Sunday stays",
           "code": "RIVER15"
        },
        {
            "title": "Forest View Cottage",
            "description": "Extra bed and breakfast for kids free",
            "code": "FORESTLOVE"
        }
      ]
    },
    {
      "id": 3,
      "title": "Riverside Suite",
      "category": "Luxury",
      "price": 12999,
      "tax": 2600,
      "rating": 4.9,
      "reviewCount": 56,
      "availability": 3,
      "description": "Spacious suite with river view, separate living area, and exclusive butler service. Our most luxurious option features a private plunge pool and direct access to the river.",
      "images": [
        "./images/view3.jpg",
        "./images/res3.jpg",
        "./images/bath3.jpg",
        "./images/bed3.jpg"
      ],
      "config": [
        "Total Rooms: 2 (both ground floor with river access)",
        "Room Numbers: 401-402",
        "Maximum Occupancy: 4 persons per room"
      ],
      "highlights": [
        "Living Area: 600 sq.ft (including private deck)",
        "Bed Type: King Size (can add rollaway)",
        "Washrooms: 2 (master with jacuzzi)",
        "Food: All meals included",
        "Deck: Private with plunge pool",
        "Minimum Stay: 3 nights"
      ],
      "facilities": [
        { "icon": "fa-snowflake", "name": "Air Conditioning", "available": true },
        { "icon": "fa-wifi", "name": "Free WiFi", "available": true },
        { "icon": "fa-tv", "name": "Smart TV", "available": true },
        { "icon": "fa-hot-tub", "name": "Hot Water", "available": true },
        { "icon": "fa-mug-hot", "name": "Tea/Coffee Maker", "available": true },
        { "icon": "fa-first-aid", "name": "First Aid Kit", "available": true },
        { "icon": "fa-swimming-pool", "name": "Private Pool", "available": true },
        { "icon": "fa-lock", "name": "Safe Deposit Box", "available": false },
        { "icon": "fa-umbrella-beach", "name": "Beach Access", "available": true },
        { "icon": "fa-parking", "name": "Free Parking", "available": true },
        { "icon": "fa-concierge-bell", "name": "Room Service", "available": true },
        { "icon": "fa-tshirt", "name": "Laundry Service", "available": true },
        { "icon": "fa-bicycle", "name": "Bicycle Rental", "available": true },
        { "icon": "fa-tree", "name": "Garden View", "available": true },
        { "icon": "fa-smoking-ban", "name": "Non-Smoking", "available": true },
        { "icon": "fa-wheelchair", "name": "Wheelchair Access", "available": true },
        { "icon": "fa-luggage-cart", "name": "Luggage Storage", "available": true }
      ],
      "offers": [
        {
            "title": "Forest View Cottage",
            "description": "Extra bed and breakfast for kids free",
            "code": "FORESTLOVE"
        },
        {
            "title": "Tree House Villa",
            "description": "Includes guided nature walk and breakfast for 2",
            "code": "Tree82"
        }
      ]
    }
  ]
};

// Make the data available globally
window.roomData = roomData;