export interface Tool {
  id: string;
  name: string;
  category: string;
  pricePerDay: number;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  owner: string;
  image: string;
  available: boolean;
}

export const mockTools: Tool[] = [
  {
    id: "1",
    name: "Cordless Drill",
    category: "power-tools",
    pricePerDay: 15,
    location: {
      lat: 37.7749,
      lng: -122.4194,
      address: "123 Main St, San Francisco, CA"
    },
    owner: "John Doe",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=400&h=300&fit=crop",
    available: true
  },
  {
    id: "2",
    name: "Circular Saw",
    category: "power-tools",
    pricePerDay: 20,
    location: {
      lat: 37.7739,
      lng: -122.4312,
      address: "456 Oak Ave, San Francisco, CA"
    },
    owner: "Jane Smith",
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop",
    available: true
  },
  {
    id: "3",
    name: "Pipe Wrench Set",
    category: "plumbing",
    pricePerDay: 10,
    location: {
      lat: 37.7849,
      lng: -122.4094,
      address: "789 Pine St, San Francisco, CA"
    },
    owner: "Mike Johnson",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&h=300&fit=crop",
    available: true
  },
  {
    id: "4",
    name: "Ladder 20ft",
    category: "roofing",
    pricePerDay: 25,
    location: {
      lat: 37.7649,
      lng: -122.4294,
      address: "321 Elm St, San Francisco, CA"
    },
    owner: "Sarah Williams",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&h=300&fit=crop",
    available: true
  },
  {
    id: "5",
    name: "Paint Sprayer",
    category: "painting",
    pricePerDay: 30,
    location: {
      lat: 37.7799,
      lng: -122.4149,
      address: "555 Birch Ln, San Francisco, CA"
    },
    owner: "Tom Brown",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop",
    available: true
  },
  {
    id: "6",
    name: "Screwdriver Set",
    category: "hand-tools",
    pricePerDay: 5,
    location: {
      lat: 37.7699,
      lng: -122.4244,
      address: "888 Cedar Dr, San Francisco, CA"
    },
    owner: "Emily Davis",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=400&h=300&fit=crop",
    available: true
  },
  {
    id: "7",
    name: "Multimeter",
    category: "electrical",
    pricePerDay: 12,
    location: {
      lat: 37.7819,
      lng: -122.4164,
      address: "222 Maple Ave, San Francisco, CA"
    },
    owner: "Chris Wilson",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=300&fit=crop",
    available: true
  },
  {
    id: "8",
    name: "Hammer Drill",
    category: "power-tools",
    pricePerDay: 22,
    location: {
      lat: 37.7729,
      lng: -122.4324,
      address: "999 Spruce St, San Francisco, CA"
    },
    owner: "Amanda Martinez",
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop",
    available: true
  }
];

export const categories = [
  { value: "all", label: "All Tools" },
  { value: "hand-tools", label: "Hand Tools" },
  { value: "power-tools", label: "Power Tools" },
  { value: "plumbing", label: "Plumbing" },
  { value: "electrical", label: "Electrical" },
  { value: "roofing", label: "Roofing" },
  { value: "painting", label: "Painting" }
];
