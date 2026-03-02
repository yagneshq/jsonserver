export const countryList = [
  {
    name: "India",
    state: [
      {
        name: "gujarat",
        city: ["surat", "ahmedabad", "vadodara"],
      },
      {
        name: "Karnataka",
        city: ["Bengaluru", "Mysore", "Mangalore"],
      },
      {
        name: "Telangana",
        city: ["Hyderabad", "Warangal", "Nizamabad"],
      },
    ],
  },
  {
    name: "Canada",
    state: [
      {
        name: "Ontario",
        city: ["Toronto", "Ottawa", "Hamilton"],
      },
      {
        name: "British Columbia",
        city: ["Vancouver", "Victoria", "Surrey"],
      },
      {
        name: "Alberta",
        city: ["Calgary", "Edmonton", "Red Deer"],
      },
    ],
  },
  {
    name: "Australia",
    state: [
      {
        name: "New South Wales",
        city: ["Sydney", "Newcastle", "Wollongong"],
      },
      {
        name: "Victoria",
        city: ["Melbourne", "Geelong", "Ballarat"],
      },
      {
        name: "Queensland",
        city: ["Brisbane", "Gold Coast", "Cairns"],
      },
    ],
  },
];


export const initialState = {
  name: "",
  dateOfBirth: "",
  city: "",
  state: "",
  country: "",
  hobby: { reading: false, dancing: false },
  gender: "",
  phone: "",
  email: "",
  address: "",
};

export const dummyData = [
  {
    name: "yag",
    dateOfBirth: "2024-01-02",
    city: "Mysore",
    state: "Karnataka",
    country: "India",
    hobby: { reading: true, dancing: false },
    gender: "male",
    phone: "1122112211",
    email: "sfsdf@gmail.so",
    address: "surat",
  },
  {
    name: "riya",
    dateOfBirth: "2024-01-02",
    city: "Mysore",
    state: "Karnataka",
    country: "India",
    hobby: { reading: true, dancing: true },
    gender: "male",
    phone: "1122112211",
    email: "sfsdf@gmail.so",
    address: "surat",
  },
  {
    name: "kailash",
    dateOfBirth: "2024-01-02",
    city: "Mysore",
    state: "Karnataka",
    country: "India",
    hobby: { reading: false, dancing: true },
    gender: "male",
    phone: "1122112211",
    email: "sfsdf@gmail.so",
    address: "surat",
  },
];

