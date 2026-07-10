import bcrypt from 'bcrypt';

class MockDatabase {
  constructor() {
    this.users = [];
    this.cars = [];
    this.contacts = [];
    this.wishlists = {}; // userId -> array of carIds
    this.initialized = false;
  }

  async init() {
    if (this.initialized) return;

    // Seed default admin and user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('password123', 10);

    this.users = [
      {
        _id: 'user_admin_1',
        name: 'Admin User',
        email: 'admin@marketplace.com',
        password: adminPassword,
        phone: '+1 555-0199',
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
        wishlist: [],
        createdAt: new Date()
      },
      {
        _id: 'user_normal_1',
        name: 'John Doe',
        email: 'john@doe.com',
        password: userPassword,
        phone: '+1 555-0100',
        role: 'user',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
        wishlist: [],
        createdAt: new Date()
      }
    ];

    this.cars = [
      {
        _id: 'car_1',
        company: 'Tesla',
        model: 'Model S Plaid',
        price: 89900,
        year: 2022,
        fuelType: 'Electric',
        transmission: 'Automatic',
        engine: 'Tri-Motor Electric',
        mileage: 12000,
        owner: 'First Owner',
        insurance: 'Comprehensive',
        registrationNumber: 'TS-2022-EL',
        location: 'California, USA',
        description: 'Ultra-low mileage Tesla Model S Plaid in flawless condition. 1020 horsepower, carbon fiber spoiler, yoke steering wheel, and Full Self-Driving capability package included. Single owner, garage kept, non-smoker.',
        features: ['Autopilot', 'Full Self-Driving', 'Heated & Ventilated Seats', 'Panoramic Sunroof', '19-inch Tempest Wheels', 'Premium Audio'],
        images: [
          'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=800'
        ],
        status: 'Available',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      },
      {
        _id: 'car_2',
        company: 'Ford',
        model: 'Mustang GT Premium',
        price: 42500,
        year: 2021,
        fuelType: 'Petrol',
        transmission: 'Manual',
        engine: '5.0L V8',
        mileage: 18500,
        owner: 'First Owner',
        insurance: 'Comprehensive',
        registrationNumber: 'FD-2021-MS',
        location: 'Texas, USA',
        description: 'Beautiful Mustang GT with the legendary 5.0 Coyote engine paired with a 6-speed manual transmission. Features Active Valve Performance Exhaust, B&O Sound System, and shadow black finish. Pristine interior.',
        features: ['V8 Engine', 'Leather Seats', 'Active Exhaust', 'Apple CarPlay', 'Rear View Camera', 'Performance Pack'],
        images: [
          'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1611245807189-8c337ebe47f0?auto=format&fit=crop&q=80&w=800'
        ],
        status: 'Available',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      },
      {
        _id: 'car_3',
        company: 'Toyota',
        model: 'RAV4 Hybrid Limited',
        price: 34000,
        year: 2020,
        fuelType: 'Hybrid',
        transmission: 'Automatic',
        engine: '2.5L 4-Cylinder Hybrid',
        mileage: 29500,
        owner: 'Second Owner',
        insurance: 'Comprehensive',
        registrationNumber: 'TY-2020-RV',
        location: 'New York, USA',
        description: 'Fuel-efficient and highly reliable Toyota RAV4 Hybrid. Limited trim includes premium JBL speaker system, all-wheel drive, bird\'s eye view camera, and blind-spot monitoring. Serviced strictly at Toyota dealerships.',
        features: ['All-Wheel Drive', 'JBL Sound System', 'Adaptive Cruise Control', 'Lane Keep Assist', 'Power Liftgate', 'Sunroof'],
        images: [
          'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800'
        ],
        status: 'Available',
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
      },
      {
        _id: 'car_4',
        company: 'BMW',
        model: 'M4 Competition',
        price: 79500,
        year: 2022,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        engine: '3.0L Twin-Turbo I6',
        mileage: 8200,
        owner: 'First Owner',
        insurance: 'Comprehensive',
        registrationNumber: 'BM-2022-M4',
        location: 'Florida, USA',
        description: 'Immaculate BMW M4 Competition in Isle of Man Green. Carbon fiber interior trim, M Carbon bucket seats, executive package, and full paint protection film (PPF). Strictly enthusiast owned and serviced.',
        features: ['Twin-Turbo Engine', 'Carbon Fiber Seats', 'Heads-up Display', 'Harman Kardon Audio', 'M Drift Analyzer', 'Laser Lights'],
        images: [
          'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&q=80&w=800'
        ],
        status: 'Available',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        _id: 'car_5',
        company: 'Porsche',
        model: '911 Carrera S',
        price: 125000,
        year: 2021,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        engine: '3.0L Twin-Turbo Flat-6',
        mileage: 6400,
        owner: 'First Owner',
        insurance: 'Comprehensive',
        registrationNumber: 'PR-2021-911',
        location: 'California, USA',
        description: 'Stunning 911 Carrera S (992 generation) finished in GT Silver Metallic over Bordeaux Red leather. Sport Chrono package, Sport Exhaust, 20/21-inch Carrera Classic wheels, and 18-way adaptive sport seats.',
        features: ['Sport Chrono Package', 'Sport Exhaust', 'PASM Suspension', 'Bose Surround Sound', 'Adaptive Seats', 'Carbon Ceramic Brakes'],
        images: [
          'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800'
        ],
        status: 'Sold',
        createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
      },
      {
        _id: 'car_6',
        company: 'Audi',
        model: 'e-tron GT',
        price: 67500,
        year: 2022,
        fuelType: 'Electric',
        transmission: 'Automatic',
        engine: 'Dual Motor Electric',
        mileage: 14200,
        owner: 'First Owner',
        insurance: 'Comprehensive',
        registrationNumber: 'AD-2022-ET',
        location: 'Washington, USA',
        description: 'Beautiful Audi e-tron GT Quattro in Daytona Gray. Featuring dual-motor AWD, fast DC charging capability, matrix LED headlights, and synthetic leather-free interior. Superb luxury and performance combo.',
        features: ['Quattro AWD', 'Matrix LED Headlights', 'Glass Roof', 'Wireless Charger', 'Pre-conditioning', 'Lane Departure Warning'],
        images: [
          'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800'
        ],
        status: 'Available',
        createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000)
      }
    ];

    this.contacts = [
      {
        _id: 'contact_1',
        name: 'Alice Smith',
        email: 'alice@example.com',
        phone: '+1 555-0155',
        message: 'Hello, is the Tesla Model S Plaid still available? I would like to schedule a test drive this Saturday if possible. Thank you!',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        _id: 'contact_2',
        name: 'Bob Johnson',
        email: 'bob@example.com',
        phone: '+1 555-0188',
        message: 'Hi, I am looking to sell my 2018 Toyota Camry. Do you offer trade-ins or direct purchases? Please let me know the process.',
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
      }
    ];

    this.wishlists = {
      'user_normal_1': ['car_1', 'car_3']
    };

    this.users[1].wishlist = ['car_1', 'car_3'];

    this.initialized = true;
    console.log("Mock Database initialized successfully with default seeds.");
  }
}

const mockDB = new MockDatabase();
export default mockDB;
