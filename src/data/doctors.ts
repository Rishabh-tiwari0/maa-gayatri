export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  contact: string;
  availability: string;
  photoUrl: string;
  bio: string;
};

export const specialities = [
  {
    slug: "cardiology",
    name: "Cardiology",
    description:
      "Comprehensive heart care from diagnostics to angioplasty and post-cardiac rehabilitation.",
    icon: "Heart",
  },
  {
    slug: "orthopedics",
    name: "Orthopedics",
    description:
      "Joint replacement, sports injury care, and trauma-related fracture management.",
    icon: "Bone",
  },
  {
    slug: "neurology",
    name: "Neurology",
    description:
      "Stroke care, epilepsy management, and treatment for disorders of the brain and spine.",
    icon: "Brain",
  },
  {
    slug: "general-medicine",
    name: "General Medicine",
    description:
      "Diagnosis and management of everyday illness, chronic disease, and preventive care.",
    icon: "Stethoscope",
  },
  {
    slug: "gynecology",
    name: "Gynecology & Obstetrics",
    description:
      "Women's health, prenatal care, safe deliveries, and gynecological surgery.",
    icon: "HeartPulse",
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    description:
      "Newborn care, vaccinations, and treatment for infants, children, and adolescents.",
    icon: "Baby",
  },
  {
    slug: "ent",
    name: "ENT",
    description:
      "Ear, nose, and throat care including hearing evaluation and sinus treatment.",
    icon: "Ear",
  },
  {
    slug: "dermatology",
    name: "Dermatology",
    description:
      "Skin, hair, and nail treatment for both medical and cosmetic concerns.",
    icon: "Sparkles",
  },
  {
    slug: "trauma-emergency",
    name: "Trauma & Emergency",
    description:
      "24x7 Level II trauma centre with a dedicated resuscitation bay and trauma ICU.",
    icon: "Siren",
  },
  {
    slug: "nephrology",
    name: "Nephrology & Dialysis",
    description: "Kidney disease management and a fully equipped dialysis unit.",
    icon: "Droplet",
  },
  {
    slug: "gastroenterology",
    name: "Gastroenterology",
    description: "Digestive system care including endoscopy and liver disease treatment.",
    icon: "Activity",
  },
  {
    slug: "urology",
    name: "Urology",
    description: "Treatment of the urinary tract and male reproductive system, including stone care.",
    icon: "Droplets",
  },
];

export const doctors: Doctor[] = [
  {
    id: "doc_arvind_sharma",
    name: "Dr. Arvind Sharma",
    specialization: "Cardiology",
    contact: "+91 98765 11001",
    availability: "Mon–Sat, 10 AM–4 PM",
    photoUrl:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop",
    bio: "Interventional cardiologist with 22 years of experience in angioplasty and heart failure care.",
  },
  {
    id: "doc_neha_kapoor",
    name: "Dr. Neha Kapoor",
    specialization: "Gynecology & Obstetrics",
    contact: "+91 98765 11002",
    availability: "Mon–Fri, 9 AM–3 PM",
    photoUrl:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&auto=format&fit=crop",
    bio: "Specialist in high-risk pregnancy care and minimally invasive gynecological surgery.",
  },
  {
    id: "doc_rajeev_menon",
    name: "Dr. Rajeev Menon",
    specialization: "Orthopedics",
    contact: "+91 98765 11003",
    availability: "Tue–Sun, 11 AM–5 PM",
    photoUrl:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=400&auto=format&fit=crop",
    bio: "Joint replacement surgeon and trauma fracture specialist for the emergency department.",
  },
  {
    id: "doc_priya_iyer",
    name: "Dr. Priya Iyer",
    specialization: "Pediatrics",
    contact: "+91 98765 11004",
    availability: "Mon–Sat, 9 AM–1 PM",
    photoUrl:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop",
    bio: "Neonatal and pediatric care specialist, focused on childhood immunity and growth.",
  },
  {
    id: "doc_sameer_khan",
    name: "Dr. Sameer Khan",
    specialization: "Neurology",
    contact: "+91 98765 11005",
    availability: "Mon–Fri, 2 PM–6 PM",
    photoUrl:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=400&auto=format&fit=crop",
    bio: "Stroke and epilepsy specialist leading the hospital's acute neurology unit.",
  },
  {
    id: "doc_ananya_das",
    name: "Dr. Ananya Das",
    specialization: "General Medicine",
    contact: "+91 98765 11006",
    availability: "Mon–Sat, 8 AM–2 PM",
    photoUrl:
      "https://images.unsplash.com/photo-1571772805064-207c8435df79?q=80&w=400&auto=format&fit=crop",
    bio: "Internal medicine physician managing chronic illness and preventive health programs.",
  },
];
