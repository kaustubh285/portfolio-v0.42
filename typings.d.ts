interface resume {
  bio: bio;
  education: education[];
  experience: experience[];
  timeline: timeline[];
  other?: experience[];
  projects: project[];
  chronicles: chronicle[];
}

interface bio {
  firstname: string;
  lastname: string;
  occupation: string;
  description_2: string;
  description_3: string;
  description_4: string;
  image: string;
  bio: string;
  contactmessage: string;
  email: string;
  alternateEmail?: string;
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
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
}

interface education {
  school: string;
  degree: string;
  graduated: string;
  description: string;
}

interface experience {
  company: string;
  title: string;
  years: string;
  description: string;
  url: string;
}

interface project {
  title: string;
  description: string;
  image: string;
  url: string;
  cover: string;
  tier: string;
}

interface timeline {
  organisation: string;
  title: string;
  years: string;
  description: string;
  url: string;
}

interface chronicle {
  section: string;
  description?: string;
  data: chronicleSubsection[];
  fallback?: string;
}
interface chronicleSubsection {
  name: string;
  url: string;
  img?: string;
  description: string;
}
