import { Achievement, GalleryItem, Facility } from './types';

export const achievementsData: Achievement[] = [
  {
    id: 'ananthi',
    name: 'S. Ananthi',
    role: 'NEET 2023 TOP RANKER',
    college: "St. Joseph's Medical College",
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCAOuZbJNa7gUNUlBo5FRruz8TaEy55AQQo-Jsytj0S-pVfJZnkl_zNM1Gjq4hnSedippyLyDtIlpoeF50scpXNKXGDyUjj6xmeE-3x98L-BMKi1n7PwF9IHFdmIuRujgUZJ39GmCKs2jCGIjf2Jp01tC7P30pwQSjuqNTCvgyRvsLpct0BZ9NS_MOWKS2tKUpaAUBhsgH3y_E-StfavQHrbe_pz3DfOsp_4eW8kham__4AhButXHKlpfH8AJ9mvRrjLVs51A0_D5Tr',
    badge: 'NEET 2023'
  },
  {
    id: 'rohit',
    name: 'K. Rohit',
    role: 'DISTRICT 1ST RANK',
    college: 'Madras Medical College',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDM2v6l0gBWrS3OgPAQbttBAy7y675GF-Kq70W6HkwzxVSkmIbJSlTsuRAuLwux57CXWd6fvj4j04x9pqBckXByJQHMKR3H3VspNSFDTzvmkNNWSDdMAXocX6CyZGc86NzgSs1-toIH6B_PSkJmIz5m8CjV8GhoXqv4gZUBttSVNB0X_krQ8K0eQC81EkSr1ZLUUpw6bXriEn3I970KKkInZEzQ1PmDS9R38sktBBhyxL_TTq9PXXwNQu8r7I4Ngu_DJZguagspw4uu',
    badge: 'Board Exams'
  },
  {
    id: 'priyanka',
    name: 'M. Priyanka',
    role: 'SCIENCE OLYMPIAD GOLD',
    college: 'IIT Madras Aspirant',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPk1b-2UgE6rLRYtgq6Gvk3Regz8FG8MnV9I0GAgiui__o2W1fMvbEaT2wU4VE-ZUnjLlNJjszUDb_RHm9rR_3OBBGV0SJSLvyL6vudlnFo7wgQU-u5ROj0HRdAm00mitnO0jsX7YJo--eYNHovcORcX8tgXdvcce0Cc4FyJ2dRu2h3n7UJ_v-DuBEwyL411eN0zX5Coi4IFNq1EUJ2ejriu6RIkDxjeoLsdeCNQlTotWEmOiZp9FQ5bQIpG6Froe32suZRB-x5liP',
    badge: 'Olympiad'
  },
  {
    id: 'shreya',
    name: 'R. Shreya',
    role: 'STATE LEVEL CHESS CHAMPION',
    college: 'Sports Excellence Award',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDf7L1FnpUQtupz6v_oZGN-eIXYfxE1RNcdylMKvB6zN36R425dfm92GGYTzojywuXhURqueWlkTsfkbKd3vSKE7Y6Wyb9_uzKyxPkDhkZ4QUYychFYrPOlKFX4SPHyp_Q9yA0XDDFOpQfUC7nayMo-NZd5znrWe13EatPaIw9YoIUdD594DGZCYXmpMK7gGYI7wpux90wq9DuhgB3heN0uN_psFr_sWqe7P0cZRa6gAX947H4ggtpyfr-n6ikiU44zZmgEO-OEldRc',
    badge: 'State Sports'
  }
];

export const galleryData: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Annual Day Celebration 2024',
    category: 'events',
    description: 'A grand celebration of cultural talent and academic success in the bright assembly hall.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBR6BhDwaYNFGOgemSX7KmsLGqnmn36BZTx_sJfJbcbO2q689VYQtqgigm9p92gRQvGNjmQ-26msCeMHWSIIDFxUSmD_SrpSzH4fBfjb_oH45O6M3sdziy45AMvB1EutYqvYi6QNjnANT7xGDczrpg1QGT4gi8qDucudSwpu9m5O49EZByAQA57vlkfuwOem0-ceCd-tju-7vgvpPFiZ-ZNMZpJwhGJ6JeTIUpprBNpkRT8FGf7WdSP8XxnF2fqHG5LIU0nxOwk1Hrs',
    date: 'February 2024'
  },
  {
    id: 'g2',
    title: 'Annual Sports Meet',
    category: 'sports',
    description: 'Nurturing sportsmanship and physical fitness on our emerald green running track.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlENC0zTQAEG05PK6Y_tG1k2wpEKLzDDl-YFI_V3k73SmLL9prvPnz6uORG1RGkZBjoD2PIaWdY9-8yj-38cq78vrJqoXfuJdAohbF4716NBFg6vvlBcdIxX8gv9-Cncswl9ZRHrqAZ9InlteO4XBoilfZD8DmNueb1Pltnlf6AowkOM8-FdYIgbjmcUx1htnZDkYkf65Jn9eFFTKz5AcAkLUnv-LVgdCDJFD9rGPibu6XIuR9disHrtRBf1YAHIlfmG2nlGKsmm-e',
    date: 'January 2024'
  },
  {
    id: 'g3',
    title: 'Interactive Learning in Science Labs',
    category: 'campus',
    description: 'Students exploring the world of chemistry and physics with state-of-the-art facilities.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAV4Ooz4TD5z8FDCWlC-cXL_vwypFgvYH2SOnbmxAACwON_ArXeatdsH74euME4sQkDCDbc9puxNMqQMTEIcOaZEiElp17d09QWGwNRq5MBmIdq6RBmdo9GHLoQWjMi7m40yyHIUTAufHrbDZ-xWP9cDChzc2ibBCdNxXBtD0F7-1RSYHRIhMYo9Cx7sjdCTnwXxs4vafu_5U4WFBTN2UfuRsVXCnOs9qDxxxbfEMYzObvZyPR3SXIjR1qXwjlTRNi5fKR-wY7Zp-yb',
    date: 'March 2024'
  },
  {
    id: 'g4',
    title: 'Our Resourceful Library',
    category: 'campus',
    description: 'A quiet sanctuary for reading, literature, and active academic exploration.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqvbMNaMYKb--Re_Zyv7X1c3U6szdNaRg4tedGXa3qLE5l4Ezlm0PVe5wKV1asOWAtXgwEEySyrkwjMQGWVCdgrMzoHQvWJ__jEN4-dZd7gNHYXj9UXvO0AULKQjxV2CMTy8rqP7WLDwVawKH3MGNCkLKPvKy3AYDnGZWlVD_-eYKI9kpzHhy56bz8W180sYHw350flJDPIjpiR-fvtERDg-IcxAlphA5G3RmRqNKVM3qx9ZfP7Gb8ji-av5dKkNzqdRX6D1wK4t3T',
    date: 'November 2023'
  }
];

export const facilitiesData: Facility[] = [
  {
    id: 'smart-classrooms',
    title: 'Smart Classrooms',
    description: 'Equipped with high-definition interactive panels and collaborative learning tools to make education engaging.',
    longDescription: 'Our classrooms deliver a 21st-century immersive environment. Traditional blackboards are complemented with smart interactive displays allowing multi-touch capability, real-time annotations, high-definition visualization of science models, and remote interaction tools. Air-conditioned classrooms provide extreme climate comfort to maximize concentration.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6Xbb74geoJOqz5edA0MZzyUx993qIPIrRijKM5JZ__ukcyOyEqIlpMmiG_CG8ctGuaorwTgO9Gc03dKLhwqUekJVciN9DcEjY5fZDDsGo1Wj0A5mDZhOJoPqYmoe35Xzf2xCnF3QZbaj64ZZb0bg50KlgH2bIreEbytdc1BEm-XgjYxi-WxQvdjs5ngFqgYMDAuElpEp1varrSNzjXVnwc_vvUVqfyj9_OT8aWjqrqc8Fx4SjgMe36-8LSUTJiDv4ccgMyIqiMCrT',
    details: [
      'Interactive Smart Panels with touch screen',
      'High-speed wireless connectivity for student tablets',
      'Spacious ergonomic seating arrangements',
      'Advanced audiovisual acoustics and soft daylight adjustments'
    ]
  },
  {
    id: 'science-labs',
    title: 'Science Laboratories',
    description: 'Advanced Physics, Chemistry, and Biology labs designed for safe, immersive hands-on practical experimentation.',
    longDescription: 'Practical application is the bedrock of scientific intellect. Our separate labs for Physics, Chemistry, and Zoology/Botany are fitted with highly specialized apparatus, individual workstations, gas and water outlets, and advanced protective ventilation. We comply with world-class safety rules with emergency safety showers and eye-wash kits.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiDbioNHyxYLyp-Yz27vVNtNqXgl-Ly6qKnq5v8OmI8ep4rmII1q2eSbmbUzwmc_9ARrFADVN1CkQtqPIyvRK7FrI8L3Un-AIpSmKAeTZ3cWy0fZsTlu4MXiZOO2LCZO8n0ceVoGOC1fxdGZ8pkvNpZ_tSgjPb9N5U3qH0C6wQ79RmfDoPK1qmXaOPBfTNfpZ4afrPvA1Q7N8Zt2CpxIyufF2NyXaoNh1T8UrbPybeLi-yNgQbUSznhDz09V8rfO5E9f4e9rPa6Niz',
    details: [
      'High-precision optical microscopes and spectroscopic equipment',
      'Dedicated fully-ventilated separate chemical hoods',
      'Emergency fire extinguishing systems and safety showers',
      'Expert lab instructors accompanying students at all times'
    ]
  },
  {
    id: 'sports-arena',
    title: 'Sports Arena',
    description: 'Spacious athletic fields and professional courts for various sports, nurturing physical fitness.',
    longDescription: 'Physical prowess and collaboration are fundamental to high cognitive capabilities. Our expansive sports compound includes a professional 400m synthetic running track, dynamic basketball courts, badminton courts, and lush grass lawns for football. Qualified fitness directors train coaches and direct regular inter-school events.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv-NJbivH-WJZprlcFVimD_RcEVpQ8CTSysH9s98-Q3g1s9jAR4wi8-O8Av9pMZb2dQ5tjsbipqm17YebmEoZZ32eRZI2fF4UXrmqciefDNSQRJKMnW0-HHF8LO27GwCQpRONvPmPGmBKlXi0wwlix9zJR7Kwv4e_Ulxz11Q0VWV3M9v-LmBobW9VJt_OQUsXiqMyafmjrVqvxoDkSmawBZ6HQX3hNHTxpA6_wGqulYo1SEsAdSWurzrdPD-d5jnVT0q5AVYJlt3hb',
    details: [
      'Standard dimension basketball and volleyball courts',
      'Clean professional athletic clay running tracks',
      'Indoor table tennis, chess, and gymnastic training center',
      'Experienced dedicated physical educational trainers'
    ]
  },
  {
    id: 'library',
    title: 'Resource Library',
    description: 'A vast collection of academic and recreational books in a peaceful environment optimized for reading.',
    longDescription: 'With over 15,000 physical volumes, reference encyclopedias, peer-reviewed scientific journals, and subscriptions to premier digital libraries, our reading sanctuary nurtures lifelong learning. Ergonomic, soft upholstered armchairs are arranged elegantly near large windows overlooking natural green gardens to enable absolute focus.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkSrnrqVAFBYqD8itmymUauW_HflEYjscyQmpHWTVoYZeLLLDc1MjSRXz39JseOKgBvtXlpWxwOgtEnwBwex_E7NQX4mVSwun8xtHyVPQ5rkyDCClytuAevIC-_74a5j6gGjfZ82sFfA7l7qRAGUmW61V5-UIEhHS1XS5YDEwPvakq_1mi_3CuEo_jO_0GxQVMAbJBmfnrU4stR-XfdsEBFrPGbbm_ynijxpTacBgXMnh0xaQvnq5pKNmvwh_jZOYb3gA_Fr5OX6ch',
    details: [
      'Comprehensive collection of Matriculation & competitive guides',
      'High-speed digital library terminals loaded with e-journals',
      'Warm natural ambient lighting and low-noise acoustic panels',
      'Weekly storytelling sessions and interactive book review club'
    ]
  }
];

export const coreValues = [
  { id: 'excellence', title: 'Excellence', icon: 'emoji_events', desc: 'Striving for pristine standards in academic learning, leadership, and personal conduct.' },
  { id: 'integrity', title: 'Integrity', icon: 'handshake', desc: 'Holding ourselves accountable with standard moral principles and honorable community deeds.' },
  { id: 'inclusivity', title: 'Inclusivity', icon: 'diversity_3', desc: 'Expanding opportunities to celebrate and highlight every single child’s unique capabilities.' },
  { id: 'innovation', title: 'Innovation', icon: 'psychology', desc: 'Fostering interactive problem-solving techniques alongside traditional structured values.' }
];
