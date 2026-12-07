/**
 * ShaadiMatch – Sample South Indian Matrimonial Profiles & Profile Details Logic
 * Company: Data Alcott Systems | Task ID: WD-MAT-001
 */

(function (window) {
  'use strict';

  const PROFILES = [
    {
      id: 1,
      code: 'SM1001',
      name: 'Arjun Kumar',
      age: 28,
      gender: 'Male',
      height: '5\'10"',
      dob: '14 May 1998',
      religion: 'Hindu',
      caste: 'Iyer',
      motherTongue: 'Tamil',
      maritalStatus: 'Never Married',
      location: 'Chennai',
      state: 'Tamil Nadu',
      education: 'B.Tech / B.E.',
      college: 'IIT Madras, Chennai',
      occupation: 'Software / IT',
      roleTitle: 'Senior Software Engineer',
      company: 'Zoho Corporation',
      income: '24 LPA',
      verified: true,
      featured: true,
      photos: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'I am a warm-hearted, family-oriented software engineer born and brought up in Chennai. I enjoy Carnatic music, filter coffee mornings, trekking in the Western Ghats, and building meaningful relationships grounded in mutual respect.',
      family: {
        father: 'R. Kumaraswamy (Chief Engineer, PWD)',
        mother: 'Vasantha Kumar (Classical Vocal Teacher)',
        siblings: '1 Elder Sister (Married, settled in Bengaluru)',
        familyType: 'Nuclear',
        familyValues: 'Traditional yet Modern',
        origin: 'Kumbakonam, Tamil Nadu'
      },
      lifestyle: { diet: 'Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Carnatic Music, Badmintion, Travel' },
      partnerPreferences: { ageRange: '24 - 28 yrs', heightRange: '5\'2" - 5\'7"', religion: 'Hindu', motherTongue: 'Tamil', education: 'Graduate / Post Graduate', location: 'Chennai, Bengaluru' },
      horoscope: { rashi: 'Vrishabha (Taurus)', nakshatra: 'Rohini', gotra: 'Bharadwaja', manglik: 'No (Non-Manglik)', birthTime: '06:42 AM', birthPlace: 'Chennai' }
    },
    {
      id: 2,
      code: 'SM1002',
      name: 'Priya Raman',
      age: 25,
      gender: 'Female',
      height: '5\'4"',
      dob: '22 Aug 2001',
      religion: 'Hindu',
      caste: 'Iyengar',
      motherTongue: 'Tamil',
      maritalStatus: 'Never Married',
      location: 'Bengaluru',
      state: 'Karnataka',
      education: 'M.Tech / M.S.',
      college: 'IIIT Bangalore',
      occupation: 'Software / IT',
      roleTitle: 'Lead Data Analyst',
      company: 'Flipkart',
      income: '21 LPA',
      verified: true,
      featured: true,
      photos: [
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Cheerful, empathetic, and ambitious data analyst based in Bengaluru. Trained in Bharatanatyam and passionate about South Indian heritage, books, and cooking authentic festive meals with family.',
      family: {
        father: 'S. Raman (VP Finance, Private Sector)',
        mother: 'Padma Raman (School Principal)',
        siblings: '1 Younger Brother (Pursuing MBA)',
        familyType: 'Nuclear',
        familyValues: 'Moderate & Cultured',
        origin: 'Srirangam, Tamil Nadu'
      },
      lifestyle: { diet: 'Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Bharatanatyam, Reading, Baking' },
      partnerPreferences: { ageRange: '26 - 30 yrs', heightRange: '5\'7" - 6\'1"', religion: 'Hindu', motherTongue: 'Tamil / Kannada', education: 'B.Tech / M.Tech / MBA', location: 'Bengaluru, Chennai' },
      horoscope: { rashi: 'Kanya (Virgo)', nakshatra: 'Hasta', gotra: 'Atreya', manglik: 'No', birthTime: '09:15 AM', birthPlace: 'Mysuru' }
    },
    {
      id: 3,
      code: 'SM1003',
      name: 'Karthik Raj',
      age: 29,
      gender: 'Male',
      height: '5\'11"',
      dob: '09 Jan 1997',
      religion: 'Hindu',
      caste: 'Mudaliar',
      motherTongue: 'Tamil',
      maritalStatus: 'Never Married',
      location: 'Coimbatore',
      state: 'Tamil Nadu',
      education: 'MBA',
      college: 'IIM Kozhikode',
      occupation: 'Finance / Banking',
      roleTitle: 'Investment Banking Associate',
      company: 'Axis Capital',
      income: '28 LPA',
      verified: true,
      featured: true,
      photos: [
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Focused finance professional from Coimbatore who loves fitness, marathon running, and family gatherings. Looking for a compassionate, well-educated partner who believes in growing together.',
      family: {
        father: 'N. Rajendran (Textile Business Owner)',
        mother: 'Kavitha Rajendran (Homemaker)',
        siblings: 'None (Only Child)',
        familyType: 'Joint',
        familyValues: 'Traditional',
        origin: 'Coimbatore, Tamil Nadu'
      },
      lifestyle: { diet: 'Non-Vegetarian', smoking: 'No', drinking: 'Occasionally', hobbies: 'Marathon Running, Cricket, Investing' },
      partnerPreferences: { ageRange: '24 - 28 yrs', heightRange: '5\'2" - 5\'7"', religion: 'Hindu', motherTongue: 'Tamil', education: 'Graduate / Post Graduate', location: 'Coimbatore, Chennai, Bengaluru' },
      horoscope: { rashi: 'Makara (Capricorn)', nakshatra: 'Shravana', gotra: 'Kashyapa', manglik: 'No', birthTime: '04:30 PM', birthPlace: 'Coimbatore' }
    },
    {
      id: 4,
      code: 'SM1004',
      name: 'Ananya Krishnan',
      age: 26,
      gender: 'Female',
      height: '5\'5"',
      dob: '17 Nov 2000',
      religion: 'Hindu',
      caste: 'Nair',
      motherTongue: 'Malayalam',
      maritalStatus: 'Never Married',
      location: 'Kochi',
      state: 'Kerala',
      education: 'MBBS / MD',
      college: 'Amrita Institute of Medical Sciences',
      occupation: 'Doctor / Medical',
      roleTitle: 'Resident Pediatrician',
      company: 'Aster Medcity, Kochi',
      income: '19 LPA',
      verified: true,
      featured: true,
      photos: [
        'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Pediatrician by profession and a nature lover at heart. Raised in Kochi in a close-knit, affectionate family. I enjoy classical Kerala arts, coastal photography, and meaningful conversations.',
      family: {
        father: 'Dr. K. Krishnan (Senior Cardiologist)',
        mother: 'Meenakshi Krishnan (Botany Professor)',
        siblings: '1 Younger Sister (Architect)',
        familyType: 'Nuclear',
        familyValues: 'Moderate',
        origin: 'Thrissur, Kerala'
      },
      lifestyle: { diet: 'Eggetarian', smoking: 'No', drinking: 'No', hobbies: 'Photography, Yoga, Volunteering' },
      partnerPreferences: { ageRange: '27 - 32 yrs', heightRange: '5\'8" - 6\'2"', religion: 'Hindu', motherTongue: 'Malayalam / Tamil', education: 'Doctor / Engineer / MBA', location: 'Kochi, Trivandrum, Bengaluru' },
      horoscope: { rashi: 'Meena (Pisces)', nakshatra: 'Revati', gotra: 'Vasishta', manglik: 'No', birthTime: '11:20 AM', birthPlace: 'Kochi' }
    },
    {
      id: 5,
      code: 'SM1005',
      name: 'Vishal Kumar',
      age: 30,
      gender: 'Male',
      height: '6\'0"',
      dob: '03 Mar 1996',
      religion: 'Hindu',
      caste: 'Reddy',
      motherTongue: 'Telugu',
      maritalStatus: 'Never Married',
      location: 'Hyderabad',
      state: 'Telangana',
      education: 'M.Tech / M.S.',
      college: 'IIIT Hyderabad',
      occupation: 'Software / IT',
      roleTitle: 'Principal Cloud Architect',
      company: 'Microsoft India',
      income: '36 LPA',
      verified: true,
      featured: true,
      photos: [
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Tech enthusiast and avid traveler settled in Hyderabad. I balance a rewarding tech career with family values, badminton tournaments, and exploring Telugu cuisine.',
      family: {
        father: 'Venkat Reddy (Civil Contractor)',
        mother: 'Sujatha Reddy (Homemaker)',
        siblings: '1 Elder Brother (Doctor in USA)',
        familyType: 'Joint',
        familyValues: 'Moderate',
        origin: 'Guntur, Andhra Pradesh'
      },
      lifestyle: { diet: 'Non-Vegetarian', smoking: 'No', drinking: 'Socially', hobbies: 'Badminton, Travel, Tech Podcasts' },
      partnerPreferences: { ageRange: '25 - 29 yrs', heightRange: '5\'3" - 5\'8"', religion: 'Hindu', motherTongue: 'Telugu', education: 'B.Tech / MBA / MD', location: 'Hyderabad, Bengaluru' },
      horoscope: { rashi: 'Simha (Leo)', nakshatra: 'Purva Phalguni', gotra: 'Koundinya', manglik: 'No', birthTime: '07:50 AM', birthPlace: 'Hyderabad' }
    },
    {
      id: 6,
      code: 'SM1006',
      name: 'Divya Srinivasan',
      age: 24,
      gender: 'Female',
      height: '5\'3"',
      dob: '29 Jul 2002',
      religion: 'Hindu',
      caste: 'Iyengar',
      motherTongue: 'Tamil',
      maritalStatus: 'Never Married',
      location: 'Madurai',
      state: 'Tamil Nadu',
      education: 'B.Arch / M.Sc',
      college: 'School of Planning & Architecture',
      occupation: 'Engineering / Architecture',
      roleTitle: 'Sustainable Architect',
      company: 'Studio Heritage Design',
      income: '14 LPA',
      verified: true,
      featured: true,
      photos: [
        'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Creative architect passionate about eco-friendly South Indian courtyard homes and temple heritage. Looking for a kind, grounded partner with a good sense of humor.',
      family: {
        father: 'R. Srinivasan (Chartered Accountant)',
        mother: 'Janaki Srinivasan (Veena Artist)',
        siblings: '1 Elder Brother (Software Lead)',
        familyType: 'Nuclear',
        familyValues: 'Traditional',
        origin: 'Madurai, Tamil Nadu'
      },
      lifestyle: { diet: 'Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Sketching, Veena, Heritage Walks' },
      partnerPreferences: { ageRange: '26 - 30 yrs', heightRange: '5\'7" - 6\'1"', religion: 'Hindu', motherTongue: 'Tamil', education: 'Graduate / Post Graduate', location: 'Chennai, Madurai, Bengaluru' },
      horoscope: { rashi: 'Tula (Libra)', nakshatra: 'Swati', gotra: 'Gautama', manglik: 'No', birthTime: '05:10 PM', birthPlace: 'Madurai' }
    },
    {
      id: 7,
      code: 'SM1007',
      name: 'Surya Prakash',
      age: 27,
      gender: 'Male',
      height: '5\'9"',
      dob: '11 Oct 1999',
      religion: 'Hindu',
      caste: 'Naidu',
      motherTongue: 'Telugu',
      maritalStatus: 'Never Married',
      location: 'Chennai',
      state: 'Tamil Nadu',
      education: 'CA / Finance',
      college: 'ICAI Chennai Chapter',
      occupation: 'Finance / Banking',
      roleTitle: 'Corporate Finance Manager',
      company: 'Deloitte India',
      income: '22 LPA',
      verified: true,
      featured: false,
      photos: [
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Chartered Accountant working in Chennai. Fluent in Telugu, Tamil, and English. Calm, dependable, and deeply appreciative of family bonds.',
      family: {
        father: 'Prakash Rao (Senior Advocate)',
        mother: 'Radha Prakash (Bank Officer)',
        siblings: '1 Younger Sister (MBBS Student)',
        familyType: 'Nuclear',
        familyValues: 'Moderate',
        origin: 'Tirupati, Andhra Pradesh'
      },
      lifestyle: { diet: 'Non-Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Chess, Cycling, Cinema' },
      partnerPreferences: { ageRange: '23 - 27 yrs', heightRange: '5\'2" - 5\'6"', religion: 'Hindu', motherTongue: 'Telugu / Tamil', education: 'Any Graduate', location: 'Chennai, Hyderabad' },
      horoscope: { rashi: 'Vrishchika (Scorpio)', nakshatra: 'Anuradha', gotra: 'Bharadwaja', manglik: 'No', birthTime: '08:05 AM', birthPlace: 'Chennai' }
    },
    {
      id: 8,
      code: 'SM1008',
      name: 'Meera Lakshmi',
      age: 26,
      gender: 'Female',
      height: '5\'4"',
      dob: '06 Feb 2000',
      religion: 'Hindu',
      caste: 'Pillai',
      motherTongue: 'Tamil',
      maritalStatus: 'Never Married',
      location: 'Tiruchirappalli',
      state: 'Tamil Nadu',
      education: 'B.Arch / M.Sc',
      college: 'Bharathidasan University',
      occupation: 'Research / Design',
      roleTitle: 'Clinical Research Scientist',
      company: 'Biocon Research',
      income: '16 LPA',
      verified: true,
      featured: false,
      photos: [
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Biotech researcher with a gentle disposition and curiosity for life. Love gardening, temple architecture, and spending quality time with parents.',
      family: {
        father: 'S. Muthukumar (Retired College Dean)',
        mother: 'Lakshmi Muthukumar (Homemaker)',
        siblings: '1 Elder Brother (Civil Engineer)',
        familyType: 'Nuclear',
        familyValues: 'Traditional',
        origin: 'Tiruchirappalli, Tamil Nadu'
      },
      lifestyle: { diet: 'Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Gardening, Classical Music, Cooking' },
      partnerPreferences: { ageRange: '27 - 31 yrs', heightRange: '5\'7" - 6\'0"', religion: 'Hindu', motherTongue: 'Tamil', education: 'Post Graduate', location: 'Chennai, Trichy, Bengaluru' },
      horoscope: { rashi: 'Kumbha (Aquarius)', nakshatra: 'Shatabhisha', gotra: 'Agastya', manglik: 'No', birthTime: '10:40 AM', birthPlace: 'Trichy' }
    },
    {
      id: 9,
      code: 'SM1009',
      name: 'Rahul Subramanian',
      age: 31,
      gender: 'Male',
      height: '5\'10"',
      dob: '19 Dec 1995',
      religion: 'Hindu',
      caste: 'Iyer',
      motherTongue: 'Tamil',
      maritalStatus: 'Never Married',
      location: 'Bengaluru',
      state: 'Karnataka',
      education: 'PhD',
      college: 'IISc Bangalore',
      occupation: 'Research / Design',
      roleTitle: 'Lead AI Research Scientist',
      company: 'Google DeepMind Partner Lab',
      income: '42 LPA',
      verified: true,
      featured: false,
      photos: [
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'AI researcher from IISc Bangalore who values intellectual curiosity, kindness, and simplicity. Enjoys acoustic guitar, coffee brewing, and weekend nature hikes.',
      family: {
        father: 'V. Subramanian (Former Scientist, ISRO)',
        mother: 'Geetha Subramanian (Mathematics Teacher)',
        siblings: 'None',
        familyType: 'Nuclear',
        familyValues: 'Liberal & Cultured',
        origin: 'Palakkad, Kerala'
      },
      lifestyle: { diet: 'Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Guitar, Hiking, Astronomy' },
      partnerPreferences: { ageRange: '25 - 30 yrs', heightRange: '5\'2" - 5\'7"', religion: 'Hindu', motherTongue: 'Tamil / Malayalam', education: 'Master\'s / PhD', location: 'Bengaluru, Chennai' },
      horoscope: { rashi: 'Dhanu (Sagittarius)', nakshatra: 'Moola', gotra: 'Kaundinya', manglik: 'No', birthTime: '02:15 AM', birthPlace: 'Bengaluru' }
    },
    {
      id: 10,
      code: 'SM1010',
      name: 'Nandhini Raj',
      age: 25,
      gender: 'Female',
      height: '5\'5"',
      dob: '12 Apr 2001',
      religion: 'Christian',
      caste: 'CSI',
      motherTongue: 'Tamil',
      maritalStatus: 'Never Married',
      location: 'Nagercoil',
      state: 'Tamil Nadu',
      education: 'B.Tech / B.E.',
      college: 'CEG, Anna University',
      occupation: 'Research / Design',
      roleTitle: 'Senior UI/UX Designer',
      company: 'Freshworks, Chennai',
      income: '18 LPA',
      verified: true,
      featured: false,
      photos: [
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Creative UI/UX designer originally from Nagercoil, currently working in Chennai. Faith-driven, joyful, and fond of choir music, watercolor art, and coastal sunsets.',
      family: {
        father: 'Dr. A. Rajkumar (Professor of English)',
        mother: 'Grace Rajkumar (Nursing Superintendent)',
        siblings: '1 Elder Brother (Software Architect)',
        familyType: 'Nuclear',
        familyValues: 'Moderate & Faith-Centered',
        origin: 'Nagercoil, Tamil Nadu'
      },
      lifestyle: { diet: 'Non-Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Watercolor Painting, Piano, Travel' },
      partnerPreferences: { ageRange: '26 - 30 yrs', heightRange: '5\'8" - 6\'2"', religion: 'Christian', motherTongue: 'Tamil / Malayalam', education: 'B.Tech / MBA / MD', location: 'Chennai, Bengaluru, Nagercoil' },
      horoscope: { rashi: 'Mesha (Aries)', nakshatra: 'Ashwini', gotra: 'N/A', manglik: 'N/A', birthTime: '06:00 PM', birthPlace: 'Nagercoil' }
    },
    {
      id: 11,
      code: 'SM1011',
      name: 'Adithya Mohan',
      age: 28,
      gender: 'Male',
      height: '5\'11"',
      dob: '25 Sep 1998',
      religion: 'Hindu',
      caste: 'Menon',
      motherTongue: 'Malayalam',
      maritalStatus: 'Never Married',
      location: 'Trivandrum',
      state: 'Kerala',
      education: 'B.Tech / B.E.',
      college: 'NIT Calicut',
      occupation: 'Engineering / Architecture',
      roleTitle: 'Aerospace Propulsion Engineer',
      company: 'VSSC / Aerospace R&D',
      income: '20 LPA',
      verified: true,
      featured: false,
      photos: [
        'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Aerospace engineer serving in Trivandrum. Passionate about space science, badminton, Kerala literature, and family values.',
      family: {
        father: 'K. Mohanachandran (Retd. IAS Officer)',
        mother: 'Sreedevi Mohan (Bank Manager)',
        siblings: '1 Younger Sister (Data Scientist)',
        familyType: 'Nuclear',
        familyValues: 'Moderate',
        origin: 'Trivandrum, Kerala'
      },
      lifestyle: { diet: 'Non-Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Astronomy, Reading, Swimming' },
      partnerPreferences: { ageRange: '24 - 28 yrs', heightRange: '5\'3" - 5\'8"', religion: 'Hindu', motherTongue: 'Malayalam', education: 'Graduate / Post Graduate', location: 'Kerala, Bengaluru, Chennai' },
      horoscope: { rashi: 'Karka (Cancer)', nakshatra: 'Pushya', gotra: 'Atri', manglik: 'No', birthTime: '03:25 PM', birthPlace: 'Trivandrum' }
    },
    {
      id: 12,
      code: 'SM1012',
      name: 'Harini Venkatesh',
      age: 27,
      gender: 'Female',
      height: '5\'6"',
      dob: '08 Jun 1999',
      religion: 'Hindu',
      caste: 'Gowda',
      motherTongue: 'Kannada',
      maritalStatus: 'Never Married',
      location: 'Mysuru',
      state: 'Karnataka',
      education: 'MBA',
      college: 'IIM Bangalore',
      occupation: 'Finance / Banking',
      roleTitle: 'Corporate Strategy Consultant',
      company: 'McKinsey & Company',
      income: '32 LPA',
      verified: true,
      featured: false,
      photos: [
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Mysuru native working as a strategy consultant in Bengaluru. Grounded, articulate, and enthusiastic about heritage travel, yoga, and entrepreneurship.',
      family: {
        father: 'B. Venkatesh (Coffee Estate Owner)',
        mother: 'Shobha Venkatesh (Interior Designer)',
        siblings: '1 Younger Brother (Software Engineer)',
        familyType: 'Joint',
        familyValues: 'Moderate & Respectful',
        origin: 'Mysuru, Karnataka'
      },
      lifestyle: { diet: 'Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Yoga, Espresso Art, Wildlife Travel' },
      partnerPreferences: { ageRange: '27 - 32 yrs', heightRange: '5\'8" - 6\'2"', religion: 'Hindu', motherTongue: 'Kannada / Tamil', education: 'MBA / M.Tech / MD', location: 'Bengaluru, Mysuru' },
      horoscope: { rashi: 'Mithuna (Gemini)', nakshatra: 'Mrigashira', gotra: 'Kashyapa', manglik: 'No', birthTime: '07:10 AM', birthPlace: 'Mysuru' }
    },
    {
      id: 13,
      code: 'SM1013',
      name: 'Imran Siddiqui',
      age: 29,
      gender: 'Male',
      height: '5\'10"',
      dob: '14 Mar 1997',
      religion: 'Muslim',
      caste: 'Sunni',
      motherTongue: 'Urdu',
      maritalStatus: 'Never Married',
      location: 'Hyderabad',
      state: 'Telangana',
      education: 'M.Tech / M.S.',
      college: 'NIT Warangal',
      occupation: 'Software / IT',
      roleTitle: 'Senior Product Manager',
      company: 'Amazon India',
      income: '30 LPA',
      verified: true,
      featured: false,
      photos: [
        'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Respectful, family-oriented Product Manager from Hyderabad. Enjoys Urdu poetry, badminton, and discovering historic South Indian landmarks.',
      family: {
        father: 'Tariq Siddiqui (Architect)',
        mother: 'Farhana Siddiqui (Educator)',
        siblings: '1 Sister (Dentist)',
        familyType: 'Nuclear',
        familyValues: 'Moderate & Respectful',
        origin: 'Hyderabad, Telangana'
      },
      lifestyle: { diet: 'Non-Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Poetry, Table Tennis, Photography' },
      partnerPreferences: { ageRange: '24 - 28 yrs', heightRange: '5\'2" - 5\'7"', religion: 'Muslim', motherTongue: 'Urdu / Hindi', education: 'Graduate / Post Graduate', location: 'Hyderabad, Bengaluru' },
      horoscope: { rashi: 'N/A', nakshatra: 'N/A', gotra: 'N/A', manglik: 'N/A', birthTime: '01:20 PM', birthPlace: 'Hyderabad' }
    },
    {
      id: 14,
      code: 'SM1014',
      name: 'Keerthana Devi',
      age: 26,
      gender: 'Female',
      height: '5\'4"',
      dob: '21 Jan 2000',
      religion: 'Hindu',
      caste: 'Naidu',
      motherTongue: 'Telugu',
      maritalStatus: 'Never Married',
      location: 'Hyderabad',
      state: 'Telangana',
      education: 'MBBS / MD',
      college: 'Osmania Medical College',
      occupation: 'Doctor / Medical',
      roleTitle: 'Dental & Cosmetic Surgeon',
      company: 'Apollo Dental Care',
      income: '17 LPA',
      verified: true,
      featured: false,
      photos: [
        'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80'
      ],
      about: 'Warm, empathetic dental surgeon practicing in Hyderabad. Passionate about Kuchipudi dance, fitness, and joyful family traditions.',
      family: {
        father: 'M. Satyanarayana (Industrialist)',
        mother: 'Padmavathi Devi (Homemaker)',
        siblings: '1 Younger Brother (MS in Germany)',
        familyType: 'Nuclear',
        familyValues: 'Traditional yet Open-minded',
        origin: 'Vijayawada, Andhra Pradesh'
      },
      lifestyle: { diet: 'Non-Vegetarian', smoking: 'No', drinking: 'No', hobbies: 'Kuchipudi, Badminton, Cooking' },
      partnerPreferences: { ageRange: '27 - 31 yrs', heightRange: '5\'8" - 6\'1"', religion: 'Hindu', motherTongue: 'Telugu', education: 'Doctor / Engineer / CA / MBA', location: 'Hyderabad, Chennai, Bengaluru' },
      horoscope: { rashi: 'Karka (Cancer)', nakshatra: 'Punarvasu', gotra: 'Vishwamitra', manglik: 'No', birthTime: '09:45 AM', birthPlace: 'Vijayawada' }
    }
  ];

  function getProfileById(id) {
    return PROFILES.find((p) => p.id === Number(id)) || PROFILES[0];
  }

  function incrementProfileView(profileId) {
    const views = window.ShaadiApp.getStorage(window.ShaadiApp.STORAGE_KEYS.VIEWS, {});
    views[profileId] = (views[profileId] || 120) + 1;
    window.ShaadiApp.setStorage(window.ShaadiApp.STORAGE_KEYS.VIEWS, views);
    return views[profileId];
  }

  function renderFeaturedProfiles() {
    const grid = document.getElementById('featuredProfilesGrid');
    if (!grid) return;
    const featured = PROFILES.filter((p) => p.featured).slice(0, 6);
    grid.innerHTML = featured.map((p) => window.ShaadiApp.createProfileCardHTML(p)).join('');
  }

  function renderProfileDetailsPage(skipIncrement = false) {
    const root = document.getElementById('profileDetailRoot');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get('id')) || 1;
    const profile = getProfileById(id);
    const viewsMap = window.ShaadiApp.getStorage(window.ShaadiApp.STORAGE_KEYS.VIEWS, {});
    const viewCount = skipIncrement ? (viewsMap[profile.id] || 121) : incrementProfileView(profile.id);
    const state = window.ShaadiApp.getUserState();
    const isShortlisted = (state.shortlisted || []).includes(profile.id);
    const isMatched = (state.matches || []).includes(profile.id);
    const isSent = (state.sentInterests || []).includes(profile.id);
    const fallback = window.ShaadiApp.getFallbackPhoto(profile.gender);
    const esc = window.ShaadiApp.escapeHtml;

    document.title = `${profile.name} (${profile.code}) – ShaadiMatch`;

    let interestAction = `<button type="button" class="btn btn-primary" data-interest-btn="${profile.id}"><i class="fa-solid fa-paper-plane"></i> Send Interest</button>`;
    if (isMatched) {
      interestAction = `<a href="messages.html?chat=${profile.id}" class="btn btn-success"><i class="fa-solid fa-comments"></i> Chat Now (Matched)</a>`;
    } else if (isSent) {
      interestAction = `<button type="button" class="btn btn-ghost" data-interest-btn="${profile.id}"><i class="fa-solid fa-check"></i> Interest Sent</button>`;
    }

    root.innerHTML = `
      <div class="profile-detail-hero">
        <div>
          <div class="gallery-main" id="galleryMainWrap">
            <img id="mainProfilePhoto" src="${esc(profile.photos[0])}" alt="${esc(profile.name)}"
                 onerror="this.onerror=null; this.src='${fallback}';">
            ${profile.verified ? '<span class="badge badge-verified" style="position:absolute;top:14px;left:14px;"><i class="fa-solid fa-shield-check"></i> ID Verified</span>' : ''}
          </div>
          <div class="gallery-thumbs">
            ${profile.photos.map((photo, idx) => `
              <button type="button" class="gallery-thumb ${idx === 0 ? 'active' : ''}" data-thumb-src="${esc(photo)}" aria-label="View photo ${idx + 1}">
                <img src="${esc(photo)}" alt="${esc(profile.name)} photo ${idx + 1}" onerror="this.onerror=null; this.src='${fallback}';">
              </button>
            `).join('')}
          </div>
        </div>

        <div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:12px;">
            <div>
              <span class="badge badge-gold mb-1"><i class="fa-solid fa-crown"></i> ${esc(profile.code)} • ${viewCount} Profile Views</span>
              <h1 style="font-size:2.15rem;margin-top:6px;">${esc(profile.name)}</h1>
              <p class="text-muted">${profile.age} Years • ${esc(profile.height)} • ${esc(profile.maritalStatus)}</p>
            </div>
            <button type="button" class="btn ${isShortlisted ? 'btn-primary' : 'btn-outline'} btn-sm" data-shortlist-btn="${profile.id}">
              <i class="fa-${isShortlisted ? 'solid' : 'regular'} fa-heart"></i> ${isShortlisted ? 'Shortlisted' : 'Shortlist'}
            </button>
          </div>

          <div class="detail-highlights">
            <div class="highlight-box"><span>Location</span><strong>${esc(profile.location)}, ${esc(profile.state)}</strong></div>
            <div class="highlight-box"><span>Religion & Caste</span><strong>${esc(profile.religion)} • ${esc(profile.caste)}</strong></div>
            <div class="highlight-box"><span>Mother Tongue</span><strong>${esc(profile.motherTongue)}</strong></div>
            <div class="highlight-box"><span>Education</span><strong>${esc(profile.education)}</strong></div>
            <div class="highlight-box"><span>Profession</span><strong>${esc(profile.roleTitle)}</strong></div>
            <div class="highlight-box"><span>Annual Income</span><strong>${esc(profile.income)}</strong></div>
          </div>

          <p style="color:var(--text-secondary);margin-bottom:22px;">${esc(profile.about)}</p>

          <div style="display:flex;flex-wrap:wrap;gap:12px;">
            ${interestAction}
            <button type="button" class="btn btn-navy" id="openContactModalBtn"><i class="fa-solid fa-phone"></i> Contact Option</button>
            <button type="button" class="btn btn-gold" id="runHoroscopeBtn"><i class="fa-solid fa-star-and-crescent"></i> Check Horoscope Match</button>
          </div>
        </div>
      </div>

      <div class="detail-sections-grid">
        <div style="display:flex;flex-direction:column;gap:22px;">
          <div class="card">
            <h3 class="mb-2"><i class="fa-solid fa-user text-primary"></i> Personal & Lifestyle Information</h3>
            <div class="info-kv-grid">
              <div class="info-kv"><span>Date of Birth</span><strong>${esc(profile.dob)}</strong></div>
              <div class="info-kv"><span>Marital Status</span><strong>${esc(profile.maritalStatus)}</strong></div>
              <div class="info-kv"><span>Dietary Preference</span><strong>${esc(profile.lifestyle.diet)}</strong></div>
              <div class="info-kv"><span>Smoking / Drinking</span><strong>${esc(profile.lifestyle.smoking)} / ${esc(profile.lifestyle.drinking)}</strong></div>
              <div class="info-kv" style="grid-column:1 / -1;"><span>Hobbies & Interests</span><strong>${esc(profile.lifestyle.hobbies)}</strong></div>
            </div>
          </div>

          <div class="card">
            <h3 class="mb-2"><i class="fa-solid fa-graduation-cap text-primary"></i> Education & Career</h3>
            <div class="info-kv-grid">
              <div class="info-kv"><span>Highest Qualification</span><strong>${esc(profile.education)}</strong></div>
              <div class="info-kv"><span>College / University</span><strong>${esc(profile.college)}</strong></div>
              <div class="info-kv"><span>Designation</span><strong>${esc(profile.roleTitle)}</strong></div>
              <div class="info-kv"><span>Organization</span><strong>${esc(profile.company)}</strong></div>
            </div>
          </div>

          <div class="card">
            <h3 class="mb-2"><i class="fa-solid fa-people-roof text-primary"></i> Family Details</h3>
            <div class="info-kv-grid">
              <div class="info-kv"><span>Father</span><strong>${esc(profile.family.father)}</strong></div>
              <div class="info-kv"><span>Mother</span><strong>${esc(profile.family.mother)}</strong></div>
              <div class="info-kv"><span>Siblings</span><strong>${esc(profile.family.siblings)}</strong></div>
              <div class="info-kv"><span>Family Type & Values</span><strong>${esc(profile.family.familyType)} • ${esc(profile.family.familyValues)}</strong></div>
              <div class="info-kv" style="grid-column:1 / -1;"><span>Ancestral Origin</span><strong>${esc(profile.family.origin)}</strong></div>
            </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:22px;">
          <div class="card">
            <h3 class="mb-2"><i class="fa-solid fa-heart-circle-check text-primary"></i> Partner Preferences</h3>
            <div class="info-kv-grid">
              <div class="info-kv"><span>Preferred Age</span><strong>${esc(profile.partnerPreferences.ageRange)}</strong></div>
              <div class="info-kv"><span>Preferred Height</span><strong>${esc(profile.partnerPreferences.heightRange)}</strong></div>
              <div class="info-kv"><span>Religion</span><strong>${esc(profile.partnerPreferences.religion)}</strong></div>
              <div class="info-kv"><span>Mother Tongue</span><strong>${esc(profile.partnerPreferences.motherTongue)}</strong></div>
              <div class="info-kv"><span>Education</span><strong>${esc(profile.partnerPreferences.education)}</strong></div>
              <div class="info-kv"><span>Preferred Location</span><strong>${esc(profile.partnerPreferences.location)}</strong></div>
            </div>
          </div>

          <div class="card" id="horoscopeCard">
            <h3 class="mb-2"><i class="fa-solid fa-sun text-gold"></i> Horoscope Details & Porutham</h3>
            <div class="info-kv-grid">
              <div class="info-kv"><span>Rashi (Moon Sign)</span><strong>${esc(profile.horoscope.rashi)}</strong></div>
              <div class="info-kv"><span>Nakshatra</span><strong>${esc(profile.horoscope.nakshatra)}</strong></div>
              <div class="info-kv"><span>Gotra</span><strong>${esc(profile.horoscope.gotra)}</strong></div>
              <div class="info-kv"><span>Manglik / Dosham</span><strong>${esc(profile.horoscope.manglik)}</strong></div>
              <div class="info-kv"><span>Time of Birth</span><strong>${esc(profile.horoscope.birthTime)}</strong></div>
              <div class="info-kv"><span>Place of Birth</span><strong>${esc(profile.horoscope.birthPlace)}</strong></div>
            </div>

            <div class="horoscope-meter" id="horoscopeResultBox">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>Ashtakoota / Porutham Check</strong>
                <span class="badge badge-gold" id="horoscopeScoreBadge">Click Simulate</span>
              </div>
              <div class="progress-track"><div class="progress-fill" id="horoscopeBar" style="width:0%"></div></div>
              <p id="horoscopeDesc" style="font-size:0.88rem;color:var(--text-secondary);">Compare your birth star compatibility with ${esc(profile.name)}.</p>
            </div>
          </div>
        </div>
      </div>

      <section class="mt-4" style="padding-top:24px;">
        <h2 class="mb-3">Similar Profiles You May Like</h2>
        <div class="profiles-grid" id="similarProfilesGrid">
          ${PROFILES.filter((p) => p.id !== profile.id && p.gender === profile.gender).slice(0, 3).map((p) => window.ShaadiApp.createProfileCardHTML(p)).join('')}
        </div>
      </section>
    `;

    // Gallery thumbnail switching
    const mainImg = document.getElementById('mainProfilePhoto');
    document.querySelectorAll('.gallery-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        document.querySelectorAll('.gallery-thumb').forEach((t) => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImg.src = thumb.getAttribute('data-thumb-src');
      });
    });

    // Horoscope matching simulation
    document.getElementById('runHoroscopeBtn').addEventListener('click', () => simulateHoroscope(profile));

    // Contact Modal
    document.getElementById('openContactModalBtn').addEventListener('click', () => openContactModal(profile));
  }

  function simulateHoroscope(profile) {
    const user = window.ShaadiApp.getCurrentUser();
    const userName = user ? user.fullName : 'Your Profile';
    // Deterministic score between 74% and 94% based on profile id
    const score = 74 + ((profile.id * 7) % 21);
    const gunas = Math.round((score / 100) * 36);
    const porutham = Math.min(10, Math.max(7, Math.round(score / 10)));

    const badge = document.getElementById('horoscopeScoreBadge');
    const bar = document.getElementById('horoscopeBar');
    const desc = document.getElementById('horoscopeDesc');
    if (badge && bar && desc) {
      badge.textContent = `${gunas}/36 Gunas (${score}%)`;
      bar.style.width = `${score}%`;
      desc.innerHTML = `<strong>Utthamam Match!</strong> ${window.ShaadiApp.escapeHtml(userName)} & ${window.ShaadiApp.escapeHtml(profile.name)} share <strong>${porutham}/10 Poruthams</strong> (Rashi: ${window.ShaadiApp.escapeHtml(profile.horoscope.rashi)}, Nakshatra: ${window.ShaadiApp.escapeHtml(profile.horoscope.nakshatra)}).`;
      document.getElementById('horoscopeCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.ShaadiApp.showToast(`Horoscope Match: ${gunas}/36 Gunas (${score}% Compatible)!`, 'success');
    }
  }

  function openContactModal(profile) {
    const modal = document.getElementById('contactProfileModal');
    const body = document.getElementById('contactModalBody');
    if (!modal || !body) return;
    const esc = window.ShaadiApp.escapeHtml;
    const isMatched = (window.ShaadiApp.getUserState().matches || []).includes(profile.id);

    body.innerHTML = `
      <h3 class="mb-1">Connect with ${esc(profile.name)}</h3>
      <p class="text-muted mb-3">${esc(profile.code)} • ${esc(profile.location)}</p>
      ${isMatched ? `
        <div class="card mb-3" style="background:var(--success-soft);border-color:var(--success);">
          <p><strong><i class="fa-solid fa-unlock"></i> Contact Unlocked (Mutual Match)</strong></p>
          <p class="mt-1">Phone: +91 9840${profile.id} 45${profile.id}12</p>
          <p>Family Email: family.${profile.name.toLowerCase().split(' ')[0]}@shaadimatch.in</p>
        </div>
        <a href="messages.html?chat=${profile.id}" class="btn btn-primary" style="width:100%"><i class="fa-solid fa-comments"></i> Open Chat Window</a>
      ` : `
        <div class="card mb-3" style="background:var(--surface-alt);">
          <p><i class="fa-solid fa-shield-halved text-primary"></i> For member privacy, direct phone numbers unlock automatically upon <strong>Mutual Match</strong>.</p>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%" id="modalSendInterestBtn"><i class="fa-solid fa-paper-plane"></i> Send Interest & Request Contact</button>
      `}
    `;
    modal.classList.add('open');

    const btn = document.getElementById('modalSendInterestBtn');
    if (btn) {
      btn.addEventListener('click', () => {
        if (window.ShaadiInterests) {
          window.ShaadiInterests.sendInterest(profile.id);
        }
        modal.classList.remove('open');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProfiles();
    renderProfileDetailsPage();

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.closest('.modal-backdrop').classList.remove('open');
      });
    });
  });

  window.ShaadiProfiles = {
    PROFILES,
    getProfileById,
    renderProfileDetailsPage
  };
})(window);
