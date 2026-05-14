// Bike data
const bikes = [
    {
        id: 1,
        name: "Yamaha R1",
        type: "sport",
        engineSize: "998cc",
        power: "200hp",
        weight: "201kg",
        price: "Unknown VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=1"
    },
    {
        id: 2,
        name: "Honda CBR600RR",
        type: "sport",
        engineSize: "599cc",
        power: "118hp",
        weight: "186kg",
        price: "Unknown VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=2"
    },
    {
        id: 3,
        name: "Kawasaki Ninja 400",
        type: "sport",
        engineSize: "399cc",
        power: "49hp",
        weight: "166kg",
        price: "132,475,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=3"
    },
    {
        id: 4,
        name: "Ducati Monster 821",
        type: "naked",
        engineSize: "821cc",
        power: "109hp",
        weight: "204kg",
        price: "80,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=4"
    },
    {
        id: 5,
        name: "BMW R NineT",
        type: "naked",
        engineSize: "1170cc",
        power: "110hp",
        weight: "220kg",
        price: "362,375,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=5"
    },
    {
        id: 6,
        name: "Harley-Davidson Fat Boy",
        type: "cruiser",
        engineSize: "1868cc",
        power: "90hp",
        weight: "304kg",
        price: "474,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=6"
    },
    {
        id: 7,
        name: "Indian Chief Dark Horse",
        type: "cruiser",
        engineSize: "1811cc",
        power: "73hp",
        weight: "296kg",
        price: "474,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=7"
    },
    {
        id: 8,
        name: "KTM 1290 Super Adventure R",
        type: "adv",
        engineSize: "1301cc",
        power: "160hp",
        weight: "240kg",
        price: "499,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=8"
    },
    {
        id: 9,
        name: "BMW R 1250 GS",
        type: "adv",
        engineSize: "1254cc",
        power: "136hp",
        weight: "249kg",
        price: "462,375,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=9"
    },
    {
        id: 10,
        name: "Vespa Primavera",
        type: "scooter",
        engineSize: "150cc",
        power: "12.7hp",
        weight: "127kg",
        price: "124,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=10"
    },
    {
        id: 11,
        name: "Honda PCX150",
        type: "scooter",
        engineSize: "150cc",
        power: "14.3hp",
        weight: "127kg",
        price: "87,475,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=11"
    },
    {
        id: 12,
        name: "Triumph Bonneville T120",
        type: "classic",
        engineSize: "1200cc",
        power: "80hp",
        weight: "235kg",
        price: "312,500,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=12"
    },
    {
        id: 13,
        name: "Moto Guzzi V7 Stone",
        type: "classic",
        engineSize: "744cc",
        power: "52hp",
        weight: "201kg",
        price: "224,750,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=13"
    },
    {
        id: 14,
        name: "Suzuki GSX-R1000",
        type: "sport",
        engineSize: "999cc",
        power: "202hp",
        weight: "203kg",
        price: "487,475,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=14"
    },
    {
        id: 15,
        name: "Aprilia RSV4",
        type: "sport",
        engineSize: "1077cc",
        power: "217hp",
        weight: "180kg",
        price: "749,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=15"
    },
    {
        id: 16,
        name: "Kawasaki ZX-10R",
        type: "sport",
        engineSize: "998cc",
        power: "203hp",
        weight: "206kg",
        price: "487,475,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=16"
    },
    {
        id: 17,
        name: "Ducati Panigale V4",
        type: "sport",
        engineSize: "1103cc",
        power: "214hp",
        weight: "198kg",
        price: "1,124,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=17"
    },
    {
        id: 18,
        name: "Honda CB650R",
        type: "naked",
        engineSize: "649cc",
        power: "87hp",
        weight: "208kg",
        price: "224,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=18"
    },
    {
        id: 19,
        name: "Yamaha MT-09",
        type: "naked",
        engineSize: "889cc",
        power: "119hp",
        weight: "193kg",
        price: "299,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=19"
    },
    {
        id: 20,
        name: "Kawasaki Z900",
        type: "naked",
        engineSize: "948cc",
        power: "125hp",
        weight: "212kg",
        price: "312,475,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=20"
    },
    {
        id: 21,
        name: "Harley-Davidson Road King",
        type: "cruiser",
        engineSize: "1745cc",
        power: "90hp",
        weight: "379kg",
        price: "624,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=21"
    },
    {
        id: 22,
        name: "Yamaha Bolt",
        type: "cruiser",
        engineSize: "942cc",
        power: "61hp",
        weight: "267kg",
        price: "237,475,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=22"
    },
    {
        id: 23,
        name: "Honda Rebel 500",
        type: "cruiser",
        engineSize: "471cc",
        power: "45hp",
        weight: "191kg",
        price: "149,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=23"
    },
    {
        id: 24,
        name: "KTM 790 Adventure",
        type: "adv",
        engineSize: "799cc",
        power: "95hp",
        weight: "189kg",
        price: "349,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=24"
    },
    {
        id: 25,
        name: "Suzuki V-Strom 650",
        type: "adv",
        engineSize: "645cc",
        power: "71hp",
        weight: "216kg",
        price: "274,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=25"
    },
    {
        id: 26,
        name: "Piaggio Liberty",
        type: "scooter",
        engineSize: "125cc",
        power: "10hp",
        weight: "113kg",
        price: "74,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=26"
    },
    {
        id: 27,
        name: "Yamaha NMAX",
        type: "scooter",
        engineSize: "155cc",
        power: "15hp",
        weight: "131kg",
        price: "99,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=27"
    },
    {
        id: 28,
        name: "Royal Enfield Classic 350",
        type: "classic",
        engineSize: "346cc",
        power: "20hp",
        weight: "195kg",
        price: "174,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=28"
    },
    {
        id: 29,
        name: "Ural Retro",
        type: "classic",
        engineSize: "749cc",
        power: "41hp",
        weight: "220kg",
        price: "399,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=29"
    },
    {
        id: 30,
        name: "Honda CB300R",
        type: "naked",
        engineSize: "286cc",
        power: "30hp",
        weight: "144kg",
        price: "124,975,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=30"
    },
    {
        id: 31,
        name: "Honda Air Blade 125",
        type: "scooter",
        engineSize: "125cc",
        power: "11.5hp",
        weight: "113kg",
        price: "42,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=31"
    },
    {
        id: 32,
        name: "Honda Winner X",
        type: "sport",
        engineSize: "150cc",
        power: "15.3hp",
        weight: "122kg",
        price: "46,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=32"
    },
    {
        id: 33,
        name: "Honda SH 125i",
        type: "scooter",
        engineSize: "125cc",
        power: "12.2hp",
        weight: "133kg",
        price: "74,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=33"
    },
    {
        id: 34,
        name: "Yamaha Exciter 155 VVA",
        type: "sport",
        engineSize: "155cc",
        power: "18.6hp",
        weight: "122kg",
        price: "47,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=34"
    },
    {
        id: 35,
        name: "Yamaha Sirius",
        type: "underbone",
        engineSize: "115cc",
        power: "8.2hp",
        weight: "97kg",
        price: "19,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=35"
    },
    {
        id: 36,
        name: "Honda Vision",
        type: "scooter",
        engineSize: "110cc",
        power: "8.2hp",
        weight: "99kg",
        price: "31,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=36"
    },
    {
        id: 37,
        name: "Honda Lead",
        type: "scooter",
        engineSize: "125cc",
        power: "9.3hp",
        weight: "113kg",
        price: "40,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=37"
    },
    {
        id: 38,
        name: "Yamaha Janus",
        type: "scooter",
        engineSize: "125cc",
        power: "9.3hp",
        weight: "103kg",
        price: "29,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=38"
    },
    {
        id: 39,
        name: "Honda Vario 125",
        type: "scooter",
        engineSize: "125cc",
        power: "9.7hp",
        weight: "111kg",
        price: "41,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=39"
    },
    {
        id: 40,
        name: "Yamaha Freego",
        type: "scooter",
        engineSize: "125cc",
        power: "9.3hp",
        weight: "97kg",
        price: "30,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=40"
    },
    {
        id: 41,
        name: "Honda Wave Alpha",
        type: "underbone",
        engineSize: "110cc",
        power: "8.2hp",
        weight: "95kg",
        price: "18,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=41"
    },
    {
        id: 42,
        name: "Honda Future 125 FI",
        type: "underbone",
        engineSize: "125cc",
        power: "9.7hp",
        weight: "111kg",
        price: "31,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=42"
    },
    {
        id: 43,
        name: "Yamaha Jupiter Fi",
        type: "underbone",
        engineSize: "115cc",
        power: "8.2hp",
        weight: "97kg",
        price: "30,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=43"
    },
    {
        id: 44,
        name: "Honda Air Blade 160",
        type: "scooter",
        engineSize: "160cc",
        power: "13.5hp",
        weight: "116kg",
        price: "56,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=44"
    },
    {
        id: 45,
        name: "Yamaha Grande",
        type: "scooter",
        engineSize: "125cc",
        power: "9.3hp",
        weight: "113kg",
        price: "46,000,000 VND",
        photo: "https://loremflickr.com/320/240/motorcycle?lock=45"
    }
];

// Maintenance items
const maintenanceItems = [
    { id: 1, name: "Oil Change", interval: 5000, description: "Change engine oil and filter" },
    { id: 2, name: "Chain Adjustment", interval: 500, description: "Check and adjust chain tension" },
    { id: 3, name: "Tire Replacement", interval: 8000, description: "Replace tires when worn" },
    { id: 4, name: "Brake Pads", interval: 15000, description: "Check and replace brake pads" },
    { id: 5, name: "Registration Renewal", interval: 365, description: "Renew vehicle registration (days)" },
    { id: 6, name: "Spark Plugs", interval: 12000, description: "Replace spark plugs" },
    { id: 7, name: "Air Filter", interval: 15000, description: "Clean or replace air filter" },
    { id: 8, name: "Coolant Change", interval: 20000, description: "Change coolant" },
    { id: 9, name: "Valve Adjustment", interval: 12000, description: "Adjust valves" },
    { id: 10, name: "Battery Check", interval: 365, description: "Check battery charge and terminals" }
];