// Shipment tracking data. Edit this file by hand to update a shipment.
// Statuses: Picked up, In transit, Out for delivery, Delivered, On hold
// Add a new object to the list, or change the status and add an event.
window.SHIPMENTS = [
  {
    "tracking_number": "SHP-1002",
    "service": "Ocean freight",
    "origin": "Rotterdam",
    "destination": "Paris",
    "status": "In transit",
    "location": "Paris",
    "eta": "",
    "note": "Demo shipment, you can delete it",
    "updated": "2026-10-31T15:28:52+00:00",
    "events": [
      {
        "time": "2026-10-31T15:28:52+00:00",
        "status": "Picked up",
        "location": "Rotterdam",
        "note": "Demo update"
      },
      {
        "time": "2026-10-31T15:28:52+00:00",
        "status": "In transit",
        "location": "Paris",
        "note": "Demo update"
      }
    ]
  },
  {
    "tracking_number": "SHP-1003",
    "service": "USA door-to-door",
    "origin": "Madrid",
    "destination": "Lisbon",
    "status": "Out for delivery",
    "location": "Lisbon",
    "eta": "",
    "note": "Demo shipment, you can delete it",
    "updated": "2026-10-31T15:28:52+00:00",
    "events": [
      {
        "time": "2026-10-31T15:28:52+00:00",
        "status": "Picked up",
        "location": "Madrid",
        "note": "Demo update"
      },
      {
        "time": "2026-10-31T15:28:52+00:00",
        "status": "In transit",
        "location": "Lisbon",
        "note": "Demo update"
      },
      {
        "time": "2026-10-31T15:28:52+00:00",
        "status": "Out for delivery",
        "location": "Lisbon",
        "note": "Demo update"
      }
    ]
  },
  {
    "tracking_number": "SHP-1004",
    "service": "Air freight",
    "origin": "Milan",
    "destination": "Rome",
    "status": "Delivered",
    "location": "Rome",
    "eta": "",
    "note": "Demo shipment, you can delete it",
    "updated": "2026-10-31T15:28:52+00:00",
    "events": [
      {
        "time": "2026-10-31T15:28:52+00:00",
        "status": "Picked up",
        "location": "Milan",
        "note": "Demo update"
      },
      {
        "time": "2026-10-31T15:28:52+00:00",
        "status": "In transit",
        "location": "Rome",
        "note": "Demo update"
      },
      {
        "time": "2026-10-31T15:28:52+00:00",
        "status": "Out for delivery",
        "location": "Rome",
        "note": "Demo update"
      },
      {
        "time": "2026-10-31T15:28:52+00:00",
        "status": "Delivered",
        "location": "Rome",
        "note": "Demo update"
      }
    ]
  },
  {
    "tracking_number": "SHP-7791",
    "service": "Ocean freight",
    "origin": "Berlin, Germany",
    "destination": "Connecticut, USA",
    "status": "Picked up",
    "location": "Berlin, Germany",
    "eta": "",
    "note": "Shipment booked",
    "updated": "2026-10-31T15:47:15+00:00",
    "events": [
      {
        "time": "2026-10-31T15:47:15+00:00",
        "status": "Picked up",
        "location": "Berlin, Germany",
        "note": "Shipment booked"
      }
    ]
  },
  {
    "tracking_number": "SHP-73939",
    "service": "Ocean freight",
    "origin": "Germany",
    "destination": "Kentucky, USA",
    "status": "Picked up",
    "location": "Berlin, Germany",
    "eta": "About 1 week",
    "note": "Shipment booked",
    "updated": "2026-11-04T19:44:01+00:00",
    "events": [
      {
        "time": "2026-11-04T19:44:01+00:00",
        "status": "Picked up",
        "location": "Berlin, Germany",
        "note": "Shipment booked"
      }
    ],
    "shipper": "Glory James",
    "receiver": "Kent Throne"
  },
  {
    "tracking_number": "SHP-195098",
    "service": "Overnight delivery",
    "origin": "Borrego Springs, CA",
    "destination": "1830 Diplomat Pkwy W, Cape Coral, FL 33993",
    "status": "Delivered",
    "location": "Cape Coral, FL",
    "eta": "Delivered October 27, 2026 (received and signed)",
    "note": "Received and signed",
    "shipper": "Ken Bukowski",
    "receiver": "Jonathon David Matern",
    "updated": "2026-10-27T12:00:00+00:00",
    "events": [
      {
        "time": "2026-10-25T12:00:00+00:00",
        "status": "Picked up",
        "location": "Borrego Springs, CA",
        "note": "Sent out"
      },
      {
        "time": "2026-10-27T12:00:00+00:00",
        "status": "Delivered",
        "location": "Cape Coral, FL",
        "note": "Received and signed"
      }
    ],
    "receipt_date": "October 25, 2026",
    "route_states": [
      "California",
      "Arizona",
      "New Mexico",
      "Texas",
      "Louisiana",
      "Mississippi",
      "Alabama",
      "Florida"
    ]
  },
  {
    "tracking_number": "AZ63GSN638HA",
    "service": "Mail",
    "origin": "Danville, CA",
    "destination": "149 Ridge Rd, Chaplin, CT 06235-2338",
    "status": "In transit",
    "location": "New York, NY",
    "eta": "Saturday, 12:00",
    "note": "On the way",
    "shipper": "Jasmine Lane",
    "receiver": "George Clark",
    "updated": "2026-11-26T22:17:34+00:00",
    "events": [
      {
        "time": "2026-11-25T22:11:40+00:00",
        "status": "Picked up",
        "location": "Danville, CA",
        "note": "Envelope sent today"
      },
      {
        "time": "2026-11-26T22:17:34+00:00",
        "status": "In transit",
        "location": "New York, NY",
        "note": "On the way"
      }
    ]
  },
  {
    "tracking_number": "SHP-48971",
    "service": "Air freight",
    "origin": "Hamburg, Germany",
    "destination": "New Hampshire, USA",
    "status": "Picked up",
    "location": "Hamburg, Germany",
    "eta": "",
    "note": "Awaiting payment",
    "shipper": "Sarah Moreland",
    "receiver": "",
    "updated": "2026-12-20T12:47:19+00:00",
    "events": [
      {
        "time": "2026-12-20T12:47:19+00:00",
        "status": "Picked up",
        "location": "Hamburg, Germany",
        "note": "Awaiting payment"
      }
    ],
    "quote": {
      "customer": "Sarah Moreland",
      "goods": "Gold bars",
      "weight": "120 kg",
      "currency": "USD",
      "items": [
        {
          "description": "Air freight, 120 kg chargeable weight (Hamburg to New Hampshire)",
          "amount": "9000.00"
        },
        {
          "description": "Fuel surcharge",
          "amount": "900.00"
        },
        {
          "description": "Secure handling and screening for high-value goods",
          "amount": "1400.00"
        },
        {
          "description": "Cargo insurance on declared value",
          "amount": "900.00"
        },
        {
          "description": "Export clearance, Germany",
          "amount": "350.00"
        },
        {
          "description": "Import customs clearance and documentation, USA",
          "amount": "450.00"
        },
        {
          "description": "Pickup in Hamburg and delivery to address in New Hampshire",
          "amount": "500.00"
        }
      ],
      "contact": "Apexgloballogistics@proton.me",
      "payment_terms": "Our team sends payment details on request."
    }
  }
];
