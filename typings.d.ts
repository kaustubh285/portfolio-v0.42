interface resume {
  bio: bio;
  education: education[];
  experience: work[];
  projects: project[];
}

interface bio {
  firstname: string;
  lastname: string;
  occupation: string;
  description: string;
  description_2: string;
  image: string;
  bio: string;
  contactmessage: string;
  email: string;
  phone: string;
  address: address;
  website: string;
  social: social[];
}

interface social {
  socialName: string;
  url: string;
  icon: string;
}

interface address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

interface education {
  school: string;
  degree: string;
  graduated: string;
  description: string;
}

interface work {
  company: string;
  title: string;
  years: string;
  description: string;
}

interface project {
  title: string;
  description: string;
  image: string;
  url: string;
}
