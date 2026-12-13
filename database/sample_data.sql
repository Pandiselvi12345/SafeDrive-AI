// SafeDrive AI - Sample Data for MongoDB
// Run this in MongoDB Compass or mongosh

// Insert Sample Users
db.users.insertMany([
  {
    name: "Admin User",
    email: "admin@safedrive.ai",
    password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK2i", // Admin@123
    phone: "+91 9876543210",
    role: "admin",
    isActive: true,
    createdAt: new Date()
  }
]);

// Insert Sample Drivers
db.drivers.insertMany([
  { name: "Ravi Kumar", phone: "+91 9876543210", license: "TN1234567890", safetyScore: 72, totalAlerts: 8, status: "active", joinedDate: new Date("2024-01-15") },
  { name: "Priya Singh", phone: "+91 9876543211", license: "TN2345678901", safetyScore: 88, totalAlerts: 3, status: "active", joinedDate: new Date("2024-02-20") },
  { name: "Arjun Mehta", phone: "+91 9876543212", license: "TN3456789012", safetyScore: 65, totalAlerts: 12, status: "inactive", joinedDate: new Date("2024-03-10") },
  { name: "Sunita Rao", phone: "+91 9876543213", license: "TN4567890123", safetyScore: 91, totalAlerts: 1, status: "active", joinedDate: new Date("2024-04-05") },
  { name: "Kiran Patel", phone: "+91 9876543214", license: "TN5678901234", safetyScore: 78, totalAlerts: 5, status: "active", joinedDate: new Date("2024-05-12") },
]);

// Insert Sample Vehicles
db.vehicles.insertMany([
  { regNo: "TN01AB1234", type: "Truck", make: "Tata", model: "Prima", year: 2022, status: "active", fuelLevel: 78, mileage: 45230 },
  { regNo: "TN02CD5678", type: "Bus", make: "Ashok Leyland", model: "Viking", year: 2021, status: "active", fuelLevel: 45, mileage: 89120 },
  { regNo: "TN03EF9012", type: "Car", make: "Maruti", model: "Swift", year: 2023, status: "maintenance", fuelLevel: 20, mileage: 12450 },
  { regNo: "TN04GH3456", type: "Van", make: "Force", model: "Traveller", year: 2020, status: "active", fuelLevel: 92, mileage: 67890 },
  { regNo: "TN05IJ7890", type: "Truck", make: "Mahindra", model: "Blazo", year: 2022, status: "inactive", fuelLevel: 55, mileage: 34560 },
]);
