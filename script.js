(function () {
  'use strict';

  /* ========================================================================
   * 1. Configuration, Constants & Translations
   * ======================================================================== */
  const SUPABASE_URL = 'https://xjbnkuigvomxrjzbzpjh.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_0MoIJLcmBtgnQZgfbZpwMA_AQbATQH1';
  const STORAGE_KEY = 'soilcare_static_portal_v1';
  const SESSION_KEY = 'soilcare_static_session_v1';

  const TRANSLATIONS = {
    en: {
      brand: 'SoilCare',
      tagline: 'Healthy Soil, Better Crops, Brighter Future.',
      navHome: 'Home',
      navLabs: 'Find Labs',
      navServices: 'Services',
      navTrack: 'Track Sample',
      navReports: 'My Reports',
      navBook: 'Book Appointment',
      heroHeadline: 'Know Your Soil. Grow Smarter.',
      heroSubhead:
        'Connect with trusted soil-testing laboratories, schedule farm sample collection or lab visits, track testing in real time, and download verified Digital Soil Health Cards.',
      searchPlaceholder: 'Search by village, district, city, or PIN code...',
      searchBtn: 'Search Labs',
      howItWorksTitle: 'How SoilCare Works',
      featuredLabsTitle: 'Featured Soil Testing Laboratories',
      popularServicesTitle: 'Soil Testing Services',
      whySoilCareTitle: 'Why Farmers Choose SoilCare',
      testimonialsTitle: 'Farmer Voices (Demo Stories)',
      faqTitle: 'Frequently Asked Questions',
      signIn: 'Sign In',
      register: 'Register',
      dashboard: 'Dashboard',
      aiAssistantTitle: 'AI Soil Assistant',
    },
    kn: {
      brand: 'SoilCare',
      tagline: 'ಆರೋಗ್ಯಕರ ಮಣ್ಣು, ಉತ್ತಮ ಬೆಳೆ, ಉಜ್ವಲ ಭವಿಷ್ಯ.',
      navHome: 'ಮುಖಪುಟ',
      navLabs: 'ಪ್ರಯೋಗಾಲಯಗಳು',
      navServices: 'ಸೇವೆಗಳು',
      navTrack: 'ಮಾದರಿ ಟ್ರ್ಯಾಕ್',
      navReports: 'ನನ್ನ ವರದಿಗಳು',
      navBook: 'ಸಮಯ ಕಾಯ್ದಿರಿಸಿ',
      heroHeadline: 'ನಿಮ್ಮ ಮಣ್ಣನ್ನು ತಿಳಿಯಿರಿ. ಬುದ್ಧಿವಂತಿಕೆಯಿಂದ ಬೆಳೆಯಿರಿ.',
      heroSubhead:
        'ಪ್ರಮಾಣೀಕೃತ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯಗಳನ್ನು ಹುಡುಕಿ, ಪರೀಕ್ಷೆ ಕಾಯ್ದಿರಿಸಿ, ಮಾದರಿ ಸ್ಥಿತಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಡಿಜಿಟಲ್ ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ.',
      searchPlaceholder: 'ಗ್ರಾಮ, ಜಿಲ್ಲೆ, ನಗರ ಅಥವಾ ಪಿನ್ ಕೋಡ್ ಹುಡುಕಿ...',
      searchBtn: 'ಪ್ರಯೋಗಾಲಯ ಹುಡುಕಿ',
      howItWorksTitle: 'ಸಾಯಿಲ್‌ಕೇರ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      featuredLabsTitle: 'ಪ್ರಮುಖ ಮಣ್ಣು ಪರೀಕ್ಷಾ ಪ್ರಯೋಗಾಲಯಗಳು',
      popularServicesTitle: 'ಮಣ್ಣು ಪರೀಕ್ಷಾ ಸೇವೆಗಳು',
      whySoilCareTitle: 'ರೈತರು ಸಾಯಿಲ್‌ಕೇರ್ ಏಕೆ ಆಯ್ಕೆ ಮಾಡುತ್ತಾರೆ',
      testimonialsTitle: 'ರೈತರ ಅನುಭವಗಳು (ಡೆಮೊ)',
      faqTitle: 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು',
      signIn: 'ಲಾಗಿನ್',
      register: 'ನೋಂದಣಿ',
      dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
      aiAssistantTitle: 'AI ಮಣ್ಣು ಸಹಾಯಕ',
    },
  };

  const VALID_PAGES = new Set([
    'home', 'about', 'labs', 'lab-details', 'services', 'book',
    'booking-confirmation', 'track', 'farmer-dashboard', 'my-appointments',
    'my-reports', 'health-card', 'ai-assistant', 'farmer-profile',
    'lab-dashboard', 'lab-services', 'lab-appointments', 'lab-upload-report',
    'super-admin', 'contact', 'auth',
  ]);

  const BOOKING_STATUS_OPTIONS = [
    { value: 'requested', label: 'Requested' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'sample_pending', label: 'Sample Collection Pending' },
    { value: 'sample_received', label: 'Sample Received' },
    { value: 'testing_in_progress', label: 'Testing in Progress' },
    { value: 'report_generated', label: 'Report Generated' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'rejected', label: 'Rejected' },
  ];

  const TRACK_STAGES = [
    { key: 'requested', label: 'Appointment Requested', desc: 'Booking logged and sent to laboratory admin.' },
    { key: 'confirmed', label: 'Appointment Confirmed', desc: 'Laboratory accepted your slot and sample request.' },
    { key: 'sample_pending', label: 'Sample Collection Pending', desc: 'Awaiting farmer drop-off or field collection.' },
    { key: 'sample_received', label: 'Sample Received', desc: 'Soil bags logged and air-dried in the lab.' },
    { key: 'testing_in_progress', label: 'Testing in Progress', desc: 'pH, EC, NPK, and micronutrient analysis underway.' },
    { key: 'report_generated', label: 'Report Generated', desc: 'Lab readings entered and verified by agronomist.' },
    { key: 'completed', label: 'Completed', desc: 'Digital Soil Health Card and PDF ready to download.' },
  ];

  const SOIL_SERVICES_HIGHLIGHTS = [
    {
      key: 'complete_health',
      name: 'Complete Soil Health Testing',
      summary: 'Full 12-parameter analysis covering pH, EC, Organic Carbon, N, P, K, Zn, B, Fe, and S.',
      turnaround: '3 Days',
      typicalFee: '₹550 – ₹680',
    },
    {
      key: 'ph',
      name: 'Soil pH & Salinity (EC)',
      summary: 'Measures soil acidity, alkalinity, and soluble salt concentration to guide lime or gypsum usage.',
      turnaround: '24 Hours',
      typicalFee: '₹110 – ₹150',
    },
    {
      key: 'nitrogen',
      name: 'NPK Macronutrient Profiling',
      summary: 'Evaluates available Nitrogen, Phosphorus, and Potassium for targeted basal and top-dressing doses.',
      turnaround: '2 Days',
      typicalFee: '₹160 – ₹200',
    },
    {
      key: 'micronutrients',
      name: 'Micronutrient Analysis (Zn, B, Fe, S)',
      summary: 'Detects hidden micronutrient deficiencies responsible for stunted flowering or leaf chlorosis.',
      turnaround: '3–4 Days',
      typicalFee: '₹360 – ₹440',
    },
  ];

  const PARAMETER_GUIDE = [
    { key: 'ph', title: 'Soil pH Testing', ideal: '6.0 – 7.5', why: 'Controls how well crop roots absorb Nitrogen, Phosphorus, Potassium, and micronutrients.' },
    { key: 'ec', title: 'Electrical Conductivity (EC)', ideal: '< 1.0 dS/m', why: 'Detects excess soluble salts that cause seedling burn and poor water uptake.' },
    { key: 'nitrogen', title: 'Nitrogen (N) Testing', ideal: '280 – 560 kg/ha', why: 'Essential for chlorophyll, leaf canopy development, and early crop vigor.' },
    { key: 'phosphorus', title: 'Phosphorus (P) Testing', ideal: '22 – 56 kg/ha', why: 'Drives strong root establishment, flowering, and grain formation.' },
    { key: 'potassium', title: 'Potassium (K) Testing', ideal: '140 – 330 kg/ha', why: 'Improves drought tolerance, stem strength, and resistance to pests and disease.' },
    { key: 'organic_carbon', title: 'Organic Carbon Testing', ideal: '> 0.75%', why: 'Measures soil organic humus, moisture retention, and beneficial microbial activity.' },
    { key: 'micronutrients', title: 'Micronutrient Testing (Zn, B, Fe, S)', ideal: 'Zn > 0.6 ppm, B > 0.5 ppm', why: 'Prevents hidden yield losses caused by trace element deficiencies in intensive farming.' },
    { key: 'complete_health', title: 'Complete Soil Health Package', ideal: 'All 12 Parameters', why: 'Comprehensive seasonal baseline prior to Kharif or Rabi sowing with crop-specific guidance.' },
  ];

  const FAQS = [
    {
      q: 'How do I collect a soil sample from my farm before the test?',
      a: 'Clear surface litter, dig a V-shaped pit 15 cm deep at 6–8 spots in a zig-zag pattern across a uniform field, mix the soil cleanly in a bucket, and pack 500g in a clean bag. You can also choose Farm Sample Collection at supported labs.',
    },
    {
      q: 'Are the laboratory prices and slots live?',
      a: 'Yes. Each laboratory administrator sets their own test pricing, turnaround times, operating hours, and daily slot capacities directly in SoilCare. Demo labs are clearly labelled for presentation until live laboratories register.',
    },
    {
      q: 'How do I access my Digital Soil Health Card and QR report?',
      a: 'Once the laboratory uploads your verified readings, your My Reports dashboard unlocks both a downloadable/printable Digital Soil Health Card and a unique QR code for instant verification.',
    },
    {
      q: 'Does the AI Soil Assistant invent test values?',
      a: 'Never. Our AI Soil Assistant reads only the laboratory-confirmed values from your selected report and clearly separates verified lab results from general agricultural guidance in English or Kannada.',
    },
  ];

  /* ========================================================================
   * 2. Seed Data & Persistent Local State
   * ======================================================================== */
  function dateOffset(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  }

  function createSeedState() {
    const labs = [
      {
        id: 1,
        ownerUid: 'demo-lab-admin-001',
        name: 'KrishiVeda Soil & Water Diagnostics (Demo Lab)',
        code: 'LAB-BLR-01',
        description:
          'Demo listing: NABL-calibrated agricultural laboratory equipped with digital flame photometers, atomic absorption spectrophotometers, and precision pH/EC probes serving Bengaluru Rural and Ramanagara farmers.',
        address: 'Plot 14, Agri Tech Park, GKVK Post, Yelahanka',
        village: 'Yelahanka',
        district: 'Bengaluru Urban',
        city: 'Bengaluru',
        state: 'Karnataka',
        pinCode: '560065',
        phone: '+91 80 2363 4410',
        email: 'info@krishivedalab.demo.in',
        latitude: 13.0801,
        longitude: 77.5792,
        operatingHours: 'Mon–Sat: 8:30 AM – 6:00 PM',
        supportsSampleCollection: true,
        sampleCollectionFee: 150,
        verified: true,
        isDemo: true,
        ratingAvg: 4.8,
        reviewCount: 2,
        imageUrl: './assets/images/lab_soil_testing_1796658451362.jpg',
        accreditation: 'NABL ISO/IEC 17025 (Demo)',
      },
      {
        id: 2,
        ownerUid: null,
        name: 'Cauvery Basin Agri Soil Lab (Demo Lab)',
        code: 'LAB-MYS-02',
        description:
          'Demo listing: Specialized paddy, sugarcane, and orchard soil testing center offering rapid macro- and micronutrient profiling and crop-wise fertilizer calibration.',
        address: 'No. 28, Hunsur Main Road, Hinkal',
        village: 'Hinkal',
        district: 'Mysuru',
        city: 'Mysuru',
        state: 'Karnataka',
        pinCode: '570017',
        phone: '+91 821 241 8820',
        email: 'support@cauveryagrilab.demo.in',
        latitude: 12.3118,
        longitude: 76.6122,
        operatingHours: 'Mon–Sat: 9:00 AM – 5:30 PM',
        supportsSampleCollection: true,
        sampleCollectionFee: 120,
        verified: true,
        isDemo: true,
        ratingAvg: 4.7,
        reviewCount: 1,
        imageUrl: './assets/images/lab_agronomist_team_1796658451765.jpg',
        accreditation: 'Karnataka Agri Dept. Empanelled (Demo)',
      },
      {
        id: 3,
        ownerUid: null,
        name: 'Mandya GreenEarth Soil Clinic (Demo Lab)',
        code: 'LAB-MND-03',
        description:
          'Demo listing: Farmer-cooperative soil clinic focused on sugarcane, ragi, and coconut soil salinity management with fast 48-hour digital reports.',
        address: 'MC Road, Near APMC Market Yard',
        village: 'Mandya Rural',
        district: 'Mandya',
        city: 'Mandya',
        state: 'Karnataka',
        pinCode: '571401',
        phone: '+91 8232 224 910',
        email: 'clinic@mandyaearth.demo.in',
        latitude: 12.5218,
        longitude: 76.8951,
        operatingHours: 'Mon–Fri: 9:00 AM – 5:00 PM · Sat: 9:00 AM – 1:30 PM',
        supportsSampleCollection: false,
        sampleCollectionFee: 0,
        verified: true,
        isDemo: true,
        ratingAvg: 4.6,
        reviewCount: 1,
        imageUrl: './assets/images/farmer_soil_collection_1796658451858.jpg',
        accreditation: 'ICAR Soil Health Partner (Demo)',
      },
      {
        id: 4,
        ownerUid: null,
        name: 'Malnad & Dharwad Agro Analytical Center (Demo Lab)',
        code: 'LAB-DWD-04',
        description:
          'Demo listing: Black cotton soil and horticulture analytical center supporting cotton, chilli, pulse, and plantation crops across North Karnataka.',
        address: 'PB Road, Opposite Krishi Bhavan, Sattur',
        village: 'Sattur',
        district: 'Dharwad',
        city: 'Hubballi-Dharwad',
        state: 'Karnataka',
        pinCode: '580009',
        phone: '+91 836 246 7711',
        email: 'labs@malnadagro.demo.in',
        latitude: 15.4055,
        longitude: 75.0439,
        operatingHours: 'Mon–Sat: 9:00 AM – 6:00 PM',
        supportsSampleCollection: true,
        sampleCollectionFee: 180,
        verified: false,
        isDemo: true,
        ratingAvg: 4.5,
        reviewCount: 1,
        imageUrl: './assets/images/healthy_crops_harvest_1796658453926.jpg',
        accreditation: 'Pending Verification (Demo)',
      },
    ];

    const catalog = [
      { serviceKey: 'ph', name: 'Soil pH Testing', description: 'Measures soil acidity or alkalinity (1:2.5 soil-water suspension) to evaluate nutrient availability.', basePrice: 120, days: 1 },
      { serviceKey: 'ec', name: 'Electrical Conductivity (EC)', description: 'Assesses total soluble salts and salinity risk affecting seed germination and root uptake.', basePrice: 140, days: 1 },
      { serviceKey: 'nitrogen', name: 'Nitrogen (N) Testing', description: 'Alkaline permanganate estimation of available Nitrogen for vegetative growth planning.', basePrice: 180, days: 2 },
      { serviceKey: 'phosphorus', name: 'Phosphorus (P) Testing', description: 'Olsen / Bray extraction method measuring plant-available Phosphorus for root and flower vigor.', basePrice: 180, days: 2 },
      { serviceKey: 'potassium', name: 'Potassium (K) Testing', description: 'Neutral ammonium acetate flame-photometer analysis for crop drought and disease resilience.', basePrice: 180, days: 2 },
      { serviceKey: 'organic_carbon', name: 'Organic Carbon Testing', description: 'Walkley-Black wet oxidation test indicating soil humus, moisture retention, and microbial health.', basePrice: 160, days: 2 },
      { serviceKey: 'micronutrients', name: 'Micronutrient Testing (Zn, B, Fe, S)', description: 'DTPA & spectrophotometric analysis for Zinc, Boron, Iron, and Sulphur deficiencies.', basePrice: 420, days: 3 },
      { serviceKey: 'complete_health', name: 'Complete Soil Health Testing (12 Parameters)', description: 'Comprehensive package: pH, EC, Organic Carbon, N, P, K, plus Zn, B, Fe, S and crop advisory.', basePrice: 650, days: 3 },
    ];

    const services = [];
    let svcId = 1;
    labs.forEach((lab, idx) => {
      const mult = idx === 0 ? 1 : idx === 1 ? 0.9 : idx === 2 ? 0.85 : 1.05;
      catalog.forEach((c) => {
        services.push({
          id: svcId++,
          labId: lab.id,
          serviceKey: c.serviceKey,
          name: c.name,
          description: c.description,
          priceInr: Math.round((c.basePrice * mult) / 10) * 10,
          processingDays: c.days + (idx === 3 ? 1 : 0),
          isActive: true,
        });
      });
    });

    const windows = [
      '09:00 AM - 10:00 AM',
      '10:30 AM - 11:30 AM',
      '12:00 PM - 01:00 PM',
      '02:30 PM - 03:30 PM',
      '04:00 PM - 05:00 PM',
    ];
    const slots = [];
    let slotId = 1;
    labs.forEach((lab) => {
      for (let d = 0; d < 7; d++) {
        const slotDate = dateOffset(d);
        windows.forEach((w) => {
          slots.push({
            id: slotId++,
            labId: lab.id,
            slotDate,
            timeSlot: w,
            maxCapacity: 3,
            bookedCount: d === 0 && w === '09:00 AM - 10:00 AM' ? 1 : 0,
            isBlocked: false,
          });
        });
      }
    });

    const users = [
      {
        id: 1,
        uid: 'demo-farmer-001',
        email: 'ramesh.farmer@demo.soilcare.in',
        password: 'demo',
        fullName: 'Ramesh Gowda (Demo Farmer)',
        phone: '+91 98450 11223',
        role: 'farmer',
        isDemo: true,
        village: 'Kanakapura Hobli',
        district: 'Ramanagara',
        state: 'Karnataka',
        pinCode: '562117',
        farmLocation: 'Survey No. 48/2, Doddalahalli Road, Kanakapura',
        landAreaAcres: 4.5,
        primaryCrops: 'Paddy, Ragi, Mulberry, Tomato',
      },
      {
        id: 2,
        uid: 'demo-lab-admin-001',
        email: 'ananya.lab@demo.soilcare.in',
        password: 'demo',
        fullName: 'Dr. Ananya Kulkarni (Demo Lab Admin)',
        phone: '+91 98801 44556',
        role: 'lab_admin',
        isDemo: true,
      },
      {
        id: 3,
        uid: 'demo-super-admin-001',
        email: 'portal.admin@demo.soilcare.in',
        password: 'demo',
        fullName: 'Kavitha Rao (Demo Super Admin)',
        phone: '+91 99000 77889',
        role: 'super_admin',
        isDemo: true,
      },
    ];

    const appointments = [
      {
        id: 1,
        bookingCode: 'SC-2026-1041',
        sampleCode: 'SMP-2026-4091',
        userUid: 'demo-farmer-001',
        labId: 1,
        labName: labs[0].name,
        labCity: labs[0].city,
        labPhone: labs[0].phone,
        serviceId: 8,
        serviceName: 'Complete Soil Health Testing (12 Parameters)',
        farmerName: 'Ramesh Gowda',
        mobileNumber: '+91 98450 11223',
        villageDistrict: 'Kanakapura, Ramanagara',
        farmLocation: 'Survey No. 48/2, Doddalahalli Road',
        landArea: '4.5 Acres',
        currentCrop: 'Paddy',
        preferredCrop: 'Ragi & Maize',
        priceInr: 650,
        appointmentDate: dateOffset(-6),
        timeSlot: '09:00 AM - 10:00 AM',
        sampleCount: 2,
        collectionType: 'home_collection',
        instructions: 'Demo booking: North and South paddy plot composite sample.',
        status: 'completed',
        rejectionReason: '',
        sampleNotes: 'Demo sample: Moisture air-dried, sieved through 2mm mesh.',
        updatedBy: 'Dr. Ananya Kulkarni',
        reportCode: 'RPT-2026-8801',
        source: 'local',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 2,
        bookingCode: 'SC-2026-1042',
        sampleCode: 'SMP-2026-4092',
        userUid: 'demo-farmer-001',
        labId: 2,
        labName: labs[1].name,
        labCity: labs[1].city,
        labPhone: labs[1].phone,
        serviceId: 15,
        serviceName: 'Micronutrient Testing (Zn, B, Fe, S)',
        farmerName: 'Ramesh Gowda',
        mobileNumber: '+91 98450 11223',
        villageDistrict: 'Kanakapura, Ramanagara',
        farmLocation: 'East Orchard Block, Doddalahalli',
        landArea: '2.0 Acres',
        currentCrop: 'Tomato',
        preferredCrop: 'Chilli',
        priceInr: 380,
        appointmentDate: dateOffset(-1),
        timeSlot: '10:30 AM - 11:30 AM',
        sampleCount: 1,
        collectionType: 'lab_visit',
        instructions: 'Demo booking: Check Boron and Zinc for vegetable plot.',
        status: 'testing_in_progress',
        rejectionReason: '',
        sampleNotes: 'Demo sample: DTPA extraction underway on AAS.',
        updatedBy: 'Cauvery Basin Lab Team',
        reportCode: null,
        source: 'local',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 3,
        bookingCode: 'SC-2026-1043',
        sampleCode: 'SMP-2026-4093',
        userUid: 'demo-farmer-001',
        labId: 1,
        labName: labs[0].name,
        labCity: labs[0].city,
        labPhone: labs[0].phone,
        serviceId: 1,
        serviceName: 'Soil pH Testing',
        farmerName: 'Ramesh Gowda',
        mobileNumber: '+91 98450 11223',
        villageDistrict: 'Kanakapura, Ramanagara',
        farmLocation: 'Lower Tank Bund Plot',
        landArea: '1.5 Acres',
        currentCrop: 'Mulberry',
        preferredCrop: 'Mulberry',
        priceInr: 120,
        appointmentDate: dateOffset(1),
        timeSlot: '09:00 AM - 10:00 AM',
        sampleCount: 1,
        collectionType: 'lab_visit',
        instructions: 'Demo booking: Routine seasonal pH check.',
        status: 'requested',
        rejectionReason: '',
        sampleNotes: 'Awaiting lab confirmation.',
        updatedBy: 'System',
        reportCode: null,
        source: 'local',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    const reports = [
      {
        id: 1,
        reportCode: 'RPT-2026-8801',
        appointmentId: 1,
        labId: 1,
        farmerUserUid: 'demo-farmer-001',
        farmerName: 'Ramesh Gowda',
        farmLocation: 'Survey No. 48/2, Kanakapura, Ramanagara',
        cropTested: 'Paddy (Preparing for Ragi & Maize)',
        collectionDate: dateOffset(-6),
        testingDate: dateOffset(-3),
        phLevel: 6.4,
        ecDsM: 0.42,
        nitrogenKgHa: 215,
        phosphorusKgHa: 24.5,
        potassiumKgHa: 192,
        organicCarbonPct: 0.58,
        zincPpm: 0.52,
        boronPpm: 0.68,
        ironPpm: 5.1,
        sulphurPpm: 14.2,
        observations:
          'Demo laboratory result: Soil reaction is slightly acidic to neutral (ideal pH 6.4). Salinity is safely low. Nitrogen and Zinc are mildly below optimal threshold; Phosphorus and Potassium are in the medium-adequate band.',
        recommendations:
          'Apply 4 tonnes/acre well-decomposed FYM or compost 15 days before sowing. Supplement basal Nitrogen split and Zinc Sulphate (10 kg/acre) only after confirming field moisture with local agronomist.',
        recommendedCrops: 'Ragi, Maize, Red Gram, Groundnut',
        enteredByLabAdmin: 'Dr. Ananya Kulkarni (Demo Lab)',
        verifiedByLab: true,
        labName: labs[0].name,
        labAddress: labs[0].address + ', ' + labs[0].city,
        labCity: labs[0].city,
        labPhone: labs[0].phone,
        labAccreditation: labs[0].accreditation,
        isDemo: true,
      },
    ];

    const reviews = [
      { id: 1, labId: 1, authorName: 'Ramesh Gowda (Demo)', rating: 5, comment: 'Demo review: Clear digital report delivered in 3 days with Kannada recommendations for paddy.', isDemo: true },
      { id: 2, labId: 1, authorName: 'Shankarappa M. (Demo)', rating: 5, comment: 'Demo review: Field sample pickup was punctual and helped us fix Zinc deficiency before sowing.', isDemo: true },
      { id: 3, labId: 2, authorName: 'Lakshmi Devi (Demo)', rating: 5, comment: 'Demo review: Accurate EC and pH testing for our sugarcane plot near Hinkal.', isDemo: true },
    ];

    const notifications = [
      {
        id: 1,
        userUid: 'demo-farmer-001',
        title: 'Soil Report Ready (RPT-2026-8801)',
        message: 'Your Complete Soil Health report from KrishiVeda Soil & Water Diagnostics is ready to view and download.',
        isRead: false,
      },
      {
        id: 2,
        userUid: 'demo-farmer-001',
        title: 'Testing in Progress (SC-2026-1042)',
        message: 'Cauvery Basin Agri Soil Lab has started micronutrient analysis on sample SMP-2026-4092.',
        isRead: false,
      },
      {
        id: 3,
        userUid: 'demo-farmer-001',
        title: 'Pre-Monsoon Soil Check Reminder',
        message: 'Testing soil 3 weeks before Kharif sowing helps calibrate Nitrogen and Organic Carbon inputs.',
        isRead: true,
      },
    ];

    const tickets = [
      {
        id: 1,
        userUid: 'demo-farmer-001',
        labId: 1,
        senderName: 'Ramesh Gowda (Demo)',
        senderPhone: '+91 98450 11223',
        senderEmail: 'ramesh.farmer@demo.soilcare.in',
        subject: 'Home sample collection guidance for 4-acre plot',
        message: 'Demo ticket: Should I collect 6 sub-samples across the paddy field before mixing?',
        category: 'support',
        status: 'resolved',
        adminReply: 'Yes, collect 6–8 V-shaped cores at 15 cm depth in a zig-zag pattern and mix in a clean bucket.',
      },
      {
        id: 2,
        userUid: null,
        labId: 4,
        senderName: 'Basavaraj Patil (Demo)',
        senderPhone: '+91 94481 33445',
        senderEmail: 'basavaraj@demo.in',
        subject: 'Request to verify Dharwad lab accreditation',
        message: 'Demo feedback: Please expedite verification badge for Malnad & Dharwad Agro Analytical Center.',
        category: 'feedback',
        status: 'open',
        adminReply: '',
      },
    ];

    return { labs, services, slots, users, appointments, reports, reviews, notifications, tickets };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_e) {}
    const seed = createSeedState();
    saveStore(seed);
    return seed;
  }

  function saveStore(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_e) {}
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_e) {}
    return { userUid: null, language: 'en' };
  }

  function saveSession(sess) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    } catch (_e) {}
  }

  let store = loadStore();
  let session = loadSession();

  /* ========================================================================
   * 3. App Runtime State & Routing
   * ======================================================================== */
  const appState = {
    page: 'home',
    params: {},
    mobileMenuOpen: false,
    openFaqIdx: 0,
    // Find Labs filters
    labsQuery: '',
    labsServiceKey: '',
    labsVerifiedOnly: false,
    labsCollectionOnly: false,
    labsMaxPrice: '',
    labsMaxDistanceKm: '',
    userCoords: null,
    selectedLabId: 1,
    compareIds: [],
    showCompare: false,
    // Services filter
    servicesFilterKey: 'all',
    // Booking form
    bookingConfirmation: null,
    // Track sample
    trackCode: 'SC-2026-1042',
    trackResult: null,
    trackError: '',
    trackLoading: false,
    // My reports
    reportSearch: '',
    reportDate: '',
    selectedReportCode: 'RPT-2026-8801',
    // AI assistant
    aiReportCode: 'RPT-2026-8801',
    aiMessages: [],
    // Auth
    authMode: 'login',
    authRole: 'farmer',
    authError: '',
    // Lab admin
    labAdminFeedback: '',
    labAdminReportApptId: '',
    // Super admin
    adminTab: 'appointments',
    adminSearch: '',
    adminStatusFilter: 'all',
    adminFeedback: '',
    adminError: '',
    adminSupabaseRows: [],
    adminSupabaseCount: 0,
    adminSupabaseError: null,
    adminSyncing: false,
    adminConfirmDeleteLabId: null,
    // Contact
    contactStatus: '',
    contactError: '',
  };

  function getCurrentUser() {
    if (!session.userUid) return null;
    return store.users.find((u) => u.uid === session.userUid) || null;
  }

  function getLang() {
    return session.language === 'kn' ? 'kn' : 'en';
  }

  function t(key) {
    const lang = getLang();
    return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
  }

  function readRouteFromUrl() {
    const search = new URLSearchParams(window.location.search);
    const hashRaw = window.location.hash.replace(/^#/, '');
    const hashParams = new URLSearchParams(hashRaw.includes('=') ? hashRaw : '');
    const rawPage = search.get('page') || hashParams.get('page') || (hashRaw && !hashRaw.includes('=') ? hashRaw : 'home');
    const page = VALID_PAGES.has(rawPage) ? rawPage : 'home';
    const params = {};
    search.forEach((v, k) => {
      if (k !== 'page') params[k] = v;
    });
    hashParams.forEach((v, k) => {
      if (k !== 'page' && !params[k]) params[k] = v;
    });
    return { page, params };
  }

  function navigate(page, params) {
    const targetPage = VALID_PAGES.has(page) ? page : 'home';
    const nextParams = params || {};
    appState.page = targetPage;
    appState.params = nextParams;
    appState.mobileMenuOpen = false;

    if (targetPage === 'labs' && nextParams.q !== undefined) {
      appState.labsQuery = nextParams.q;
    }
    if (targetPage === 'track' && nextParams.code) {
      appState.trackCode = nextParams.code;
    }
    if (targetPage === 'health-card' && nextParams.code) {
      appState.selectedReportCode = nextParams.code;
    }
    if (targetPage === 'ai-assistant' && nextParams.reportCode) {
      appState.aiReportCode = nextParams.reportCode;
    }

    const qs = new URLSearchParams();
    if (targetPage !== 'home') qs.set('page', targetPage);
    Object.keys(nextParams).forEach((k) => {
      if (nextParams[k]) qs.set(k, nextParams[k]);
    });
    const queryStr = qs.toString();
    const nextUrl = queryStr ? `?${queryStr}` : window.location.pathname;
    try {
      window.history.pushState({}, '', nextUrl);
    } catch (_e) {
      window.location.hash = queryStr ? `#${queryStr}` : '';
    }

    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (targetPage === 'track') {
      void performTrackLookup(appState.trackCode);
    } else if (targetPage === 'super-admin') {
      void syncSupabaseBookings(false);
    }
  }

  /* ========================================================================
   * 4. Helpers, SVG Icons & Pure-JS Scannable QR Code Generator
   * ======================================================================== */
  function escapeHtml(val) {
    return String(val === null || val === undefined ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function icon(name, size) {
    const s = size || 16;
    const base = `width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    const paths = {
      sprout: '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/>',
      search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
      calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
      sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
      shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
      mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
      arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
      arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
      flask: '<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
      chevronDown: '<path d="m6 9 6 6 6-6"/>',
      menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
      mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
      clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
      truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
      star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>',
      checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
      xCircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
      fileText: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
      qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
      printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect width="12" height="8" x="6" y="14"/>',
      send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
      bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
      user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
      database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
      eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
      pencil: '<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
      trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
      refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
      building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
      external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
      plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    };
    return `<svg ${base}>${paths[name] || ''}</svg>`;
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function classifySoilMetric(key, val) {
    switch (key) {
      case 'ph':
        if (val < 5.5) return { label: 'Acidic', color: '#D97706', pct: 35 };
        if (val <= 7.5) return { label: 'Optimal Neutral', color: '#246B45', pct: 85 };
        return { label: 'Alkaline', color: '#D97706', pct: 60 };
      case 'ec':
        if (val <= 1.0) return { label: 'Safe Low Salinity', color: '#246B45', pct: 88 };
        if (val <= 2.0) return { label: 'Moderate', color: '#D97706', pct: 55 };
        return { label: 'High Salinity', color: '#DC2626', pct: 30 };
      case 'n':
        if (val < 280) return { label: 'Low', color: '#D97706', pct: Math.min(45, (val / 280) * 45) };
        if (val <= 560) return { label: 'Medium / Optimal', color: '#246B45', pct: 80 };
        return { label: 'High', color: '#246B45', pct: 95 };
      case 'p':
        if (val < 11) return { label: 'Low', color: '#D97706', pct: 30 };
        if (val <= 25) return { label: 'Medium', color: '#246B45', pct: 72 };
        return { label: 'High / Rich', color: '#246B45', pct: 92 };
      case 'k':
        if (val < 120) return { label: 'Low', color: '#D97706', pct: 35 };
        if (val <= 280) return { label: 'Medium / Adequate', color: '#246B45', pct: 78 };
        return { label: 'High', color: '#246B45', pct: 94 };
      case 'oc':
        if (val < 0.5) return { label: 'Low', color: '#D97706', pct: 32 };
        if (val <= 0.75) return { label: 'Medium', color: '#246B45', pct: 68 };
        return { label: 'High / Fertile', color: '#246B45', pct: 92 };
      default:
        return { label: 'Measured', color: '#246B45', pct: 75 };
    }
  }

  /* Pure-JS Scannable QR Code SVG Generator (Versions 1-6, Byte Mode, ECC Level L) */
  function generateQrSvg(text, pxSize) {
    const bytes = Array.from(new TextEncoder().encode(String(text)));
    const VERSIONS = [
      { v: 1, size: 21, dataBytes: 19, ecBytes: 7, align: [] },
      { v: 2, size: 25, dataBytes: 34, ecBytes: 10, align: [6, 18] },
      { v: 3, size: 29, dataBytes: 55, ecBytes: 15, align: [6, 22] },
      { v: 4, size: 33, dataBytes: 80, ecBytes: 20, align: [6, 26] },
      { v: 5, size: 37, dataBytes: 108, ecBytes: 26, align: [6, 30] },
      { v: 6, size: 41, dataBytes: 136, ecBytes: 36, align: [6, 34] },
    ];
    const spec = VERSIONS.find((x) => bytes.length + 2 <= x.dataBytes) || VERSIONS[VERSIONS.length - 1];
    const maxPayload = spec.dataBytes - 2;
    const payload = bytes.slice(0, maxPayload);

    // GF(256) tables
    const GF_EXP = new Uint8Array(512);
    const GF_LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
    const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : GF_EXP[GF_LOG[a] + GF_LOG[b]]);

    function rsGenerator(degree) {
      let poly = [1];
      for (let i = 0; i < degree; i++) {
        const next = new Array(poly.length + 1).fill(0);
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
        }
        poly = next;
      }
      return poly;
    }

    function rsRemainder(data, ecLen) {
      const gen = rsGenerator(ecLen);
      const res = data.concat(new Array(ecLen).fill(0));
      for (let i = 0; i < data.length; i++) {
        const factor = res[i];
        if (factor !== 0) {
          for (let j = 0; j < gen.length; j++) {
            res[i + j] ^= gfMul(gen[j], factor);
          }
        }
      }
      return res.slice(data.length);
    }

    // Encode bit stream: Mode 0100 (Byte), 8-bit char count, data, terminator, pad bytes
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(payload.length, 8);
    payload.forEach((b) => pushBits(b, 8));
    for (let i = 0; i < 4 && bits.length < spec.dataBytes * 8; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    const padBytes = [0xec, 0x11];
    let pIdx = 0;
    while (bits.length < spec.dataBytes * 8) {
      pushBits(padBytes[pIdx % 2], 8);
      pIdx++;
    }

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let b = 0; b < 8; b++) byte = (byte << 1) | bits[i + b];
      codewords.push(byte);
    }
    const ecCodewords = rsRemainder(codewords, spec.ecBytes);
    const allBytes = codewords.concat(ecCodewords);
    const allBits = [];
    allBytes.forEach((b) => {
      for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
    });

    const N = spec.size;
    const mat = Array.from({ length: N }, () => new Int8Array(N).fill(-1));
    const fixed = Array.from({ length: N }, () => new Uint8Array(N));

    function setFixed(r, c, v) {
      if (r >= 0 && r < N && c >= 0 && c < N) {
        mat[r][c] = v;
        fixed[r][c] = 1;
      }
    }

    function placeFinder(r0, c0) {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const rr = r0 + r;
          const cc = c0 + c;
          if (rr < 0 || rr >= N || cc < 0 || cc >= N) continue;
          const isBorder = r === -1 || r === 7 || c === -1 || c === 7;
          const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          setFixed(rr, cc, isBorder ? 0 : isOuter || isCenter ? 1 : 0);
        }
      }
    }

    placeFinder(0, 0);
    placeFinder(0, N - 7);
    placeFinder(N - 7, 0);

    if (spec.align.length >= 2) {
      const ac = spec.align[1];
      for (let r = -2; r <= 2; r++) {
        for (let c = -2; c <= 2; c++) {
          const val = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0) ? 1 : 0;
          setFixed(ac + r, ac + c, val);
        }
      }
    }

    for (let i = 8; i < N - 8; i++) {
      setFixed(6, i, i % 2 === 0 ? 1 : 0);
      setFixed(i, 6, i % 2 === 0 ? 1 : 0);
    }
    setFixed(N - 8, 8, 1);

    // Reserve format info cells
    for (let i = 0; i < 9; i++) {
      if (!fixed[8][i]) setFixed(8, i, 0);
      if (!fixed[i][8]) setFixed(i, 8, 0);
    }
    for (let i = 0; i < 8; i++) {
      setFixed(8, N - 1 - i, 0);
      if (i < 7) setFixed(N - 1 - i, 8, 0);
    }

    // Place data bits zig-zag with Mask 0: (r + c) % 2 === 0
    let bitPtr = 0;
    let dirUp = true;
    for (let col = N - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < N; step++) {
        const r = dirUp ? N - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!fixed[r][c]) {
            const bit = bitPtr < allBits.length ? allBits[bitPtr++] : 0;
            mat[r][c] = (r + c) % 2 === 0 ? bit ^ 1 : bit;
          }
        }
      }
      dirUp = !dirUp;
    }

    // Format string for ECC Level L (01) + Mask 0 (000) -> 15-bit BCH + mask 101010000010010 = 0x77c4 (111011111000100)
    const fmtBits = [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0];
    const fmtCoordsA = [
      [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
      [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
    ];
    const fmtCoordsB = [
      [N - 1, 8], [N - 2, 8], [N - 3, 8], [N - 4, 8], [N - 5, 8], [N - 6, 8], [N - 7, 8],
      [8, N - 8], [8, N - 7], [8, N - 6], [8, N - 5], [8, N - 4], [8, N - 3], [8, N - 2], [8, N - 1],
    ];
    for (let i = 0; i < 15; i++) {
      mat[fmtCoordsA[i][0]][fmtCoordsA[i][1]] = fmtBits[i];
      mat[fmtCoordsB[i][0]][fmtCoordsB[i][1]] = fmtBits[i];
    }

    const quiet = 2;
    const total = N + quiet * 2;
    let rects = '';
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (mat[r][c] === 1) {
          rects += `<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1" fill="#244333"/>`;
        }
      }
    }
    const sz = pxSize || 144;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${sz}" height="${sz}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${total}" height="${total}" fill="#ffffff"/>${rects}</svg>`;
  }
  /* ========================================================================
   * 5. Supabase REST API Client & Tracking / Sync Helpers
   * ======================================================================== */
  function supabaseHeaders(prefer) {
    const h = {
      apikey: SUPABASE_KEY,
      Authorization: 'Bearer ' + SUPABASE_KEY,
      'Content-Type': 'application/json',
    };
    if (prefer) h.Prefer = prefer;
    return h;
  }

  function mapSupabaseRow(row) {
    if (!row) return null;
    const lab = store.labs.find((l) => Number(l.id) === Number(row.lab_id));
    return {
      id: row.id || row.booking_code,
      bookingCode: row.booking_code,
      sampleCode: row.sample_code || '',
      userUid: null,
      labId: Number(row.lab_id || 1),
      labName: row.lab_name || (lab ? lab.name : 'SoilCare Laboratory'),
      labCity: lab ? lab.city : '',
      labPhone: lab ? lab.phone : '',
      serviceId: Number(row.service_id || 0),
      serviceName: row.service_name || 'Soil Testing Service',
      farmerName: row.farmer_name || '',
      mobileNumber: row.mobile_number || '',
      villageDistrict: row.village_district || '',
      farmLocation: row.farm_location || '',
      landArea: row.land_area || '',
      currentCrop: row.current_crop || '',
      preferredCrop: row.preferred_crop || '',
      priceInr: Number(row.price_inr || 0),
      appointmentDate: row.appointment_date || '',
      timeSlot: row.time_slot || '',
      sampleCount: Number(row.sample_count || 1),
      collectionType: row.collection_type || 'lab_visit',
      instructions: row.instructions || '',
      status: row.status || 'requested',
      rejectionReason: row.rejection_reason || '',
      sampleNotes: row.instructions || 'Synced from Supabase database.',
      updatedBy: 'SoilCare Cloud',
      reportCode: null,
      source: 'supabase',
      createdAt: row.created_at || new Date().toISOString(),
      updatedAt: row.updated_at || row.created_at || new Date().toISOString(),
    };
  }

  async function supabaseInsertAppointment(appt) {
    try {
      const payload = {
        booking_code: appt.bookingCode,
        sample_code: appt.sampleCode,
        lab_id: Number(appt.labId),
        lab_name: appt.labName,
        service_id: Number(appt.serviceId),
        service_name: appt.serviceName,
        farmer_name: appt.farmerName,
        mobile_number: appt.mobileNumber,
        village_district: appt.villageDistrict,
        farm_location: appt.farmLocation,
        land_area: appt.landArea || null,
        current_crop: appt.currentCrop || null,
        preferred_crop: appt.preferredCrop || null,
        price_inr: Number(appt.priceInr || 0),
        appointment_date: appt.appointmentDate,
        time_slot: appt.timeSlot,
        sample_count: Number(appt.sampleCount || 1),
        collection_type: appt.collectionType || 'lab_visit',
        instructions: appt.instructions || null,
        status: appt.status || 'requested',
        rejection_reason: appt.rejectionReason || null,
      };
      const res = await fetch(SUPABASE_URL + '/rest/v1/appointments', {
        method: 'POST',
        headers: supabaseHeaders('return=representation'),
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const text = await res.text();
        return { ok: false, error: text || 'Supabase HTTP ' + res.status };
      }
      const rows = await res.json();
      return { ok: true, row: Array.isArray(rows) ? rows[0] : rows };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : 'Network error reaching Supabase' };
    }
  }

  async function supabaseFetchAppointments() {
    try {
      const res = await fetch(
        SUPABASE_URL + '/rest/v1/appointments?select=*&order=created_at.desc',
        { headers: supabaseHeaders() }
      );
      if (!res.ok) {
        const text = await res.text();
        return { ok: false, rows: [], error: text || 'Supabase HTTP ' + res.status };
      }
      const rows = await res.json();
      return { ok: true, rows: Array.isArray(rows) ? rows : [], error: null };
    } catch (err) {
      return { ok: false, rows: [], error: err && err.message ? err.message : 'Network error' };
    }
  }

  async function supabaseFindAppointmentByCode(code) {
    try {
      const clean = encodeURIComponent(String(code || '').trim());
      const res = await fetch(
        SUPABASE_URL + '/rest/v1/appointments?or=(booking_code.ilike.' + clean + ',sample_code.ilike.' + clean + ')&limit=1',
        { headers: supabaseHeaders() }
      );
      if (!res.ok) return null;
      const rows = await res.json();
      return Array.isArray(rows) && rows.length > 0 ? mapSupabaseRow(rows[0]) : null;
    } catch (_e) {
      return null;
    }
  }

  async function supabaseUpdateAppointment(bookingCode, patch) {
    try {
      const payload = { updated_at: new Date().toISOString() };
      if (patch.status !== undefined) payload.status = patch.status;
      if (patch.appointmentDate !== undefined) payload.appointment_date = patch.appointmentDate;
      if (patch.timeSlot !== undefined) payload.time_slot = patch.timeSlot;
      if (patch.instructions !== undefined) payload.instructions = patch.instructions;
      if (patch.rejectionReason !== undefined) payload.rejection_reason = patch.rejectionReason;
      if (patch.sampleCount !== undefined) payload.sample_count = Number(patch.sampleCount);

      const res = await fetch(
        SUPABASE_URL + '/rest/v1/appointments?booking_code=eq.' + encodeURIComponent(bookingCode),
        {
          method: 'PATCH',
          headers: supabaseHeaders('return=representation'),
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) {
        const text = await res.text();
        return { ok: false, error: text || 'Supabase HTTP ' + res.status };
      }
      const rows = await res.json();
      return { ok: true, row: Array.isArray(rows) ? rows[0] : rows };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : 'Network error' };
    }
  }

  async function syncSupabaseBookings(showBanner) {
    appState.adminSyncing = true;
    renderAll();
    const res = await supabaseFetchAppointments();
    appState.adminSyncing = false;
    if (res.ok) {
      appState.adminSupabaseRows = res.rows.map(mapSupabaseRow).filter(Boolean);
      appState.adminSupabaseCount = res.rows.length;
      appState.adminSupabaseError = null;
      if (showBanner) {
        appState.adminFeedback = 'Database synced with Supabase (' + res.rows.length + ' live records loaded).';
        appState.adminError = '';
      }
    } else {
      appState.adminSupabaseError = res.error || 'Unable to connect to Supabase.';
      if (showBanner) {
        appState.adminError = appState.adminSupabaseError;
      }
    }
    renderAll();
  }

  async function performTrackLookup(rawCode) {
    const clean = String(rawCode || '').trim().toUpperCase();
    appState.trackCode = rawCode || '';
    if (!clean) {
      appState.trackResult = null;
      appState.trackError = 'Please enter a Booking ID (e.g. SC-2026-1042) or Sample ID.';
      renderAll();
      return;
    }
    appState.trackLoading = true;
    appState.trackError = '';
    renderAll();

    // 1. Check live Supabase first for real persisted bookings
    const remote = await supabaseFindAppointmentByCode(clean);
    if (remote) {
      appState.trackResult = remote;
      appState.trackLoading = false;
      appState.trackError = '';
      renderAll();
      return;
    }

    // 2. Fallback to local seed / browser state
    const localMatch = store.appointments.find(
      (a) =>
        String(a.bookingCode).toUpperCase() === clean ||
        String(a.sampleCode).toUpperCase() === clean
    );
    appState.trackLoading = false;
    if (localMatch) {
      appState.trackResult = localMatch;
      appState.trackError = '';
    } else {
      appState.trackResult = null;
      appState.trackError = 'No booking or sample found matching "' + clean + '". Verify your Booking ID or Sample Code.';
    }
    renderAll();
  }

  /* ========================================================================
   * 6. Client-Side Grounded AI Soil Assistant Generator (EN & KN)
   * ======================================================================== */
  function generateSoilAiReply(promptText, report, lang) {
    const q = String(promptText || '').toLowerCase();
    const isKn = lang === 'kn';

    if (!report) {
      return isKn
        ? 'ನಿಮ್ಮ ಆಯ್ದ ಮಣ್ಣು ವರದಿಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಪಟ್ಟಿಯಿಂದ ವರದಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.'
        : 'No verified soil report is currently attached. Please select a verified Soil Health Report from the selector above so I can analyze your exact lab readings.';
    }

    const phInfo = classifySoilMetric('ph', report.phLevel);
    const ecInfo = classifySoilMetric('ec', report.ecDsM);
    const nInfo = classifySoilMetric('n', report.nitrogenKgHa);
    const pInfo = classifySoilMetric('p', report.phosphorusKgHa);
    const kInfo = classifySoilMetric('k', report.potassiumKgHa);
    const ocInfo = classifySoilMetric('oc', report.organicCarbonPct);
    const lowZn = report.zincPpm < 0.6;
    const lowB = report.boronPpm < 0.5;

    if (isKn) {
      const lines = [
        '📋 **ಪ್ರಯೋಗಾಲಯದಿಂದ ದೃಢೀಕರಿಸಿದ ವರದಿ (' + report.reportCode + ')**',
        '• ಪ್ರಯೋಗಾಲಯ: ' + report.labName,
        '• ಬೆಳೆ / ಸ್ಥಳ: ' + report.cropTested + ' (' + report.farmLocation + ')',
        '• pH: ' + report.phLevel + ' | EC: ' + report.ecDsM + ' dS/m | ಸಾವಯವ ಇಂಗಾಲ (OC): ' + report.organicCarbonPct + '%',
        '• NPK (kg/ha): ಸಾರಜನಕ (N) ' + report.nitrogenKgHa + ' | ರಂಜಕ (P) ' + report.phosphorusKgHa + ' | ಪೊಟ್ಯಾಷ್ (K) ' + report.potassiumKgHa,
        '• ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳು (ppm): Zn ' + report.zincPpm + ', B ' + report.boronPpm + ', Fe ' + report.ironPpm + ', S ' + report.sulphurPpm,
        '',
        '🌱 **ಮಣ್ಣಿನ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಕೃಷಿ ಸಲಹೆ (ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ)**',
      ];

      if (q.includes('fertil') || q.includes('ಗೊಬ್ಬರ') || q.includes('urea') || q.includes('dap') || q.includes('npk')) {
        lines.push('• ಸಾರಜನಕ (' + report.nitrogenKgHa + ' kg/ha) ' + (report.nitrogenKgHa < 280 ? 'ಕಡಿಮೆ ಇರುವುದರಿಂದ ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ ಹಾಗೂ ಮೇಲುಗೊಬ್ಬರವಾಗಿ ಸಾರಜನಕವನ್ನು ವಿಭಜಿಸಿ ನೀಡುವುದು ಉತ್ತಮ.' : 'ಮಧ್ಯಮ/ಉತ್ತಮ ಮಟ್ಟದಲ್ಲಿದೆ; ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣ ಮಾತ್ರ ಬಳಸಿ.'));
        lines.push('• ರಂಜಕ (' + report.phosphorusKgHa + ' kg/ha) ಮತ್ತು ಪೊಟ್ಯಾಷ್ (' + report.potassiumKgHa + ' kg/ha) ಮಟ್ಟಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಮೂಲ ಗೊಬ್ಬರವನ್ನು ಸಮತೋಲನಗೊಳಿಸಿ.');
        if (lowZn) lines.push('• ಸತು (Zinc ' + report.zincPpm + ' ppm) ಕಡಿಮೆ ಇರುವುದರಿಂದ ಸ್ಥಳೀಯ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆಯಂತೆ ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಬಳಸಲು ಪರಿಗಣಿಸಿ.');
      } else if (q.includes('crop') || q.includes('ಬೆಳೆ') || q.includes('sow') || q.includes('next')) {
        lines.push('• ವರದಿಯ ಪ್ರಕಾರ ಶಿಫಾರಸು ಮಾಡಲಾದ ಬೆಳೆಗಳು: ' + report.recommendedCrops + '.');
        lines.push('• ನಿಮ್ಮ ಮಣ್ಣಿನ pH (' + report.phLevel + ') ಮತ್ತು ಕಡಿಮೆ ಲವಣಾಂಶ (EC ' + report.ecDsM + ') ಈ ಬೆಳೆಗಳಿಗೆ ಸೂಕ್ತವಾಗಿದೆ.');
      } else {
        lines.push('• pH (' + report.phLevel + ' - ' + phInfo.label + ') ಮತ್ತು EC (' + report.ecDsM + ' dS/m) ಬೆಳೆಗಳ ಬೇರಿನ ಬೆಳವಣಿಗೆಗೆ ಸುರಕ್ಷಿತ ಮಟ್ಟದಲ್ಲಿದೆ.');
        lines.push('• ಸಾವಯವ ಇಂಗಾಲ (' + report.organicCarbonPct + '%) ಹೆಚ್ಚಿಸಲು ಎಕರೆಗೆ 4 ಟನ್ ಕಾಂಪೋಸ್ಟ್/ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಸೇರಿಸಿ.');
        if (lowZn || lowB) lines.push('• ಗಮನಿಸಿ: ' + (lowZn ? 'ಸತು (' + report.zincPpm + ' ppm) ' : '') + (lowB ? 'ಬೋರಾನ್ (' + report.boronPpm + ' ppm) ' : '') + 'ಕಡಿಮೆ ಇದೆ.');
        lines.push('• ಮುಂದಿನ ಬೆಳೆ ಸಲಹೆ: ' + report.recommendedCrops);
      }
      lines.push('');
      lines.push('ಗಮನಿಸಿ: ರಾಸಾಯನಿಕ ಗೊಬ್ಬರ ಬಳಸುವ ಮೊದಲು ಹತ್ತಿರದ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದ ಕೃಷಿ ಅಧಿಕಾರಿಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ.');
      return lines.join('\n');
    }

    const out = [
      'Verified Lab Readings (' + report.reportCode + ' — ' + report.labName + ')',
      '• Soil Reaction & Salinity: pH ' + report.phLevel + ' (' + phInfo.label + '), EC ' + report.ecDsM + ' dS/m (' + ecInfo.label + ')',
      '• Macronutrients (kg/ha): N = ' + report.nitrogenKgHa + ' (' + nInfo.label + '), P = ' + report.phosphorusKgHa + ' (' + pInfo.label + '), K = ' + report.potassiumKgHa + ' (' + kInfo.label + ')',
      '• Organic Carbon: ' + report.organicCarbonPct + '% (' + ocInfo.label + ') | Micronutrients: Zn ' + report.zincPpm + ' ppm, B ' + report.boronPpm + ' ppm, Fe ' + report.ironPpm + ' ppm, S ' + report.sulphurPpm + ' ppm',
      '',
      'Agronomic Guidance (Grounded strictly in ' + report.reportCode + '):',
    ];

    if (q.includes('fertilizer') || q.includes('urea') || q.includes('dap') || q.includes('nutrient') || q.includes('apply')) {
      if (report.nitrogenKgHa < 280) {
        out.push('• Nitrogen Deficit (' + report.nitrogenKgHa + ' kg/ha): Apply nitrogen in 2–3 split doses (basal + vegetative + flowering) rather than a single heavy broadcast to avoid leaching loss.');
      } else {
        out.push('• Nitrogen (' + report.nitrogenKgHa + ' kg/ha): Maintain standard crop-recommended split nitrogen schedule.');
      }
      out.push('• Phosphorus (' + report.phosphorusKgHa + ' kg/ha — ' + pInfo.label + ') & Potassium (' + report.potassiumKgHa + ' kg/ha — ' + kInfo.label + '): Calibrate basal P & K dose to target yield for ' + report.cropTested + '.');
      if (lowZn) {
        out.push('• Zinc Correction (' + report.zincPpm + ' ppm < 0.60 ppm threshold): Apply 10 kg/acre Zinc Sulphate (21%) mixed with compost during land preparation—do not mix directly with Phosphatic fertilizer.');
      }
      if (lowB) {
        out.push('• Boron Correction (' + report.boronPpm + ' ppm < 0.50 ppm threshold): Consider a mild Borax soil application or foliar spray before flowering.');
      }
    } else if (q.includes('crop') || q.includes('grow') || q.includes('sow') || q.includes('season')) {
      out.push('• Verified Lab Crop Recommendations: ' + report.recommendedCrops + '.');
      out.push('• Why they fit: Your neutral-to-mildly-acidic pH (' + report.phLevel + ') and safe EC (' + report.ecDsM + ' dS/m) match rainfed/irrigated cereals, pulses, and oilseeds.');
      out.push('• Crop Rotation Tip: Including a legume like Red Gram or Groundnut helps naturally rebuild your ' + report.nitrogenKgHa + ' kg/ha Nitrogen reserve.');
    } else if (q.includes('organic') || q.includes('compost') || q.includes('fym') || q.includes('carbon')) {
      out.push('• Organic Carbon is currently ' + report.organicCarbonPct + '% (' + ocInfo.label + ').');
      out.push('• To boost water retention and soil microbes above 0.75%, incorporate 4–5 tonnes/acre well-decomposed FYM/compost or green manure (Sunhemp/Daincha) 15 days before sowing.');
    } else {
      out.push('• Key Strengths: Safe salinity (EC ' + report.ecDsM + ' dS/m), favorable pH (' + report.phLevel + '), and adequate Phosphorus (' + report.phosphorusKgHa + ' kg/ha) & Potassium (' + report.potassiumKgHa + ' kg/ha).');
      const gaps = [];
      if (report.nitrogenKgHa < 280) gaps.push('Nitrogen (' + report.nitrogenKgHa + ' kg/ha)');
      if (report.organicCarbonPct < 0.75) gaps.push('Organic Carbon (' + report.organicCarbonPct + '%)');
      if (lowZn) gaps.push('Zinc (' + report.zincPpm + ' ppm)');
      if (lowB) gaps.push('Boron (' + report.boronPpm + ' ppm)');
      if (gaps.length > 0) {
        out.push('• Priority Nutrients to Address: ' + gaps.join(', ') + '.');
      }
      out.push('• Lab Observation: ' + report.observations);
      out.push('• Lab Recommendation: ' + report.recommendations);
      out.push('• Suitable Next Crops: ' + report.recommendedCrops);
    }

    out.push('');
    out.push('Note: Confirm final field-level chemical dosage with your local Raitha Samparka Kendra or certified agronomist.');
    return out.join('\n');
  }

  /* ========================================================================
   * 7. Shared UI Helpers
   * ======================================================================== */
  function getStatusClass(status) {
    if (status === 'completed' || status === 'report_generated' || status === 'confirmed' || status === 'resolved') {
      return 'is-good';
    }
    if (status === 'rejected' || status === 'cancelled') {
      return 'is-bad';
    }
    if (status === 'testing_in_progress' || status === 'sample_received' || status === 'in_progress') {
      return 'is-progress';
    }
    return '';
  }

  function statusPillHtml(status) {
    const label = String(status || 'requested').replace(/_/g, ' ');
    return '<span class="sc-status-pill ' + getStatusClass(status) + '">' + escapeHtml(label) + '</span>';
  }

  function googleMapsEmbedUrl(lat, lng) {
    return 'https://maps.google.com/maps?q=' + encodeURIComponent(lat + ',' + lng) + '&z=12&output=embed';
  }

  function googleMapsDirUrl(lat, lng) {
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(lat + ',' + lng);
  }

  function getDashboardPageForUser(user) {
    if (!user) return 'auth';
    if (user.role === 'lab_admin') return 'lab-dashboard';
    if (user.role === 'super_admin') return 'super-admin';
    return 'farmer-dashboard';
  }

  function getBookingCountForUser() {
    return store.appointments.length;
  }

  /* ========================================================================
   * 8. Header & Footer Renderers
   * ======================================================================== */
  function renderHeader() {
    const user = getCurrentUser();
    const page = appState.page;
    const navItems = [
      { key: 'home', label: t('navHome') },
      { key: 'labs', label: t('navLabs') },
      { key: 'services', label: t('navServices') },
      { key: 'track', label: t('navTrack') },
      { key: 'my-reports', label: t('navReports') },
      { key: 'about', label: 'About' },
      { key: 'contact', label: 'Contact' },
    ];

    const desktopLinks = navItems
      .map(
        (item) =>
          '<button type="button" class="sc-nav-link ' +
          (page === item.key ? 'is-active' : '') +
          '" data-nav="' +
          item.key +
          '">' +
          escapeHtml(item.label) +
          '</button>'
      )
      .join('');

    const rightCta = user
      ? '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-nav="' +
        getDashboardPageForUser(user) +
        '">' +
        escapeHtml(t('dashboard')) +
        '</button>' +
        '<button type="button" class="sc-btn sc-btn-primary sc-btn-sm sc-nav-cta" data-nav="book">' +
        escapeHtml(t('navBook')) +
        '</button>'
      : '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-nav="auth">' +
        escapeHtml(t('signIn')) +
        '</button>' +
        '<button type="button" class="sc-btn sc-btn-primary sc-btn-sm sc-nav-cta" data-nav="book">' +
        escapeHtml(t('navBook')) +
        '</button>';

    const mobileDrawer = appState.mobileMenuOpen
      ? '<div class="sc-mobile-drawer">' +
        navItems
          .map(
            (item) =>
              '<button type="button" class="sc-mobile-link ' +
              (page === item.key ? 'is-active' : '') +
              '" data-nav="' +
              item.key +
              '">' +
              escapeHtml(item.label) +
              '</button>'
          )
          .join('') +
        '<button type="button" class="sc-btn sc-btn-primary sc-btn-block" data-nav="book">' +
        escapeHtml(t('navBook')) +
        '</button></div>'
      : '';

    return (
      '<div class="sc-container sc-nav-inner">' +
      '<button type="button" class="sc-brand" data-nav="home">' +
      '<span class="sc-brand-icon">' +
      icon('sprout', 20) +
      '</span>' +
      '<span class="sc-brand-text">' +
      escapeHtml(t('brand')) +
      '</span>' +
      '</button>' +
      '<nav class="sc-nav-links" aria-label="Primary Navigation">' +
      desktopLinks +
      '</nav>' +
      '<div class="sc-nav-actions">' +
      rightCta +
      '<button type="button" class="sc-menu-toggle" data-action="toggle-mobile-menu" aria-label="Toggle Menu">' +
      icon(appState.mobileMenuOpen ? 'x' : 'menu', 22) +
      '</button>' +
      '</div>' +
      '</div>' +
      mobileDrawer
    );
  }

  function renderFooter() {
    return (
      '<div class="sc-container sc-footer-inner">' +
      '<div class="sc-footer-grid">' +
      '<div style="display:flex;flex-direction:column;gap:0.85rem;">' +
      '<div style="display:flex;align-items:center;gap:0.65rem;">' +
      '<span style="width:32px;height:32px;border-radius:8px;background:var(--sc-fresh);color:#13291d;display:inline-flex;align-items:center;justify-content:center;">' +
      icon('sprout', 20) +
      '</span>' +
      '<span style="font-family:\'Plus Jakarta Sans\',sans-serif;font-size:1.25rem;font-weight:700;color:#fff;">SoilCare</span>' +
      '</div>' +
      '<p style="font-size:0.875rem;color:rgba(250,248,239,0.76);line-height:1.6;">Healthy Soil, Better Crops, Brighter Future. Connecting farmers with trusted soil laboratories and clear digital Soil Health Cards.</p>' +
      '</div>' +
      '<div>' +
      '<h4>Farmer Services</h4>' +
      '<ul>' +
      '<li><button type="button" class="sc-footer-link" data-nav="labs">Find Nearby Labs</button></li>' +
      '<li><button type="button" class="sc-footer-link" data-nav="services">Soil Testing Services</button></li>' +
      '<li><button type="button" class="sc-footer-link" data-nav="book">Book Appointment</button></li>' +
      '<li><button type="button" class="sc-footer-link" data-nav="track">Track Sample Status</button></li>' +
      '</ul>' +
      '</div>' +
      '<div>' +
      '<h4>Digital Tools</h4>' +
      '<ul>' +
      '<li><button type="button" class="sc-footer-link" data-nav="my-reports">My Soil Reports</button></li>' +
      '<li><button type="button" class="sc-footer-link" data-nav="health-card">Digital Soil Health Card</button></li>' +
      '<li><button type="button" class="sc-footer-link" data-nav="ai-assistant">AI Soil Assistant</button></li>' +
      '<li><button type="button" class="sc-footer-link" data-nav="auth">Partner Lab Portal</button></li>' +
      '</ul>' +
      '</div>' +
      '<div>' +
      '<h4>Helpline &amp; Support</h4>' +
      '<ul style="font-size:0.875rem;color:rgba(250,248,239,0.78);">' +
      '<li style="display:flex;align-items:center;gap:0.5rem;">' + icon('phone', 15) + '<span>1800-425-7645 (Toll-Free)</span></li>' +
      '<li style="display:flex;align-items:center;gap:0.5rem;">' + icon('mail', 15) + '<span>support@soilcare.in</span></li>' +
      '<li style="display:flex;align-items:center;gap:0.5rem;">' + icon('mapPin', 15) + '<span>Bengaluru · Mysuru · Mandya · Dharwad</span></li>' +
      '<li style="padding-top:0.25rem;"><button type="button" class="sc-footer-link" style="color:var(--sc-gold);font-weight:600;text-decoration:underline;" data-nav="contact">Send Feedback / Contact Us</button></li>' +
      '</ul>' +
      '</div>' +
      '</div>' +
      '<div class="sc-footer-bottom">' +
      '<p>© ' + new Date().getFullYear() + ' SoilCare Portal. Demo data clearly labelled; live Supabase cloud sync enabled.</p>' +
      '<div style="display:flex;gap:1.25rem;">' +
      '<button type="button" class="sc-footer-link" style="font-size:0.75rem;" data-nav="about">About SoilCare</button>' +
      '<button type="button" class="sc-footer-link" style="font-size:0.75rem;" data-nav="auth">Demo Accounts</button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
   * 9. Public Page Renderers
   * ======================================================================== */
  function renderHomePage() {
    const lang = getLang();
    const featuredLabs = store.labs.slice(0, 3);

    const howSteps = [
      {
        num: '01',
        ic: 'search',
        title: 'Search Nearby Labs',
        desc: 'Filter soil laboratories by village, district, PIN code, test fees, and pickup support.',
      },
      {
        num: '02',
        ic: 'calendar',
        title: 'Book Time Slot',
        desc: 'Pick a live lab drop-off window or farm sample collection in under two minutes.',
      },
      {
        num: '03',
        ic: 'flask',
        title: 'Track Soil Sample',
        desc: 'Follow sample receipt, lab testing progress, and technician notes in real time.',
      },
      {
        num: '04',
        ic: 'sparkles',
        title: 'Digital Card & AI Guide',
        desc: 'Download QR Soil Health Cards and ask our report-grounded AI assistant in EN / ಕನ್ನಡ.',
      },
    ];

    const testimonials = [
      {
        name: 'Ramesh Gowda (Demo Story)',
        place: 'Kanakapura, Ramanagara',
        quote: 'Knowing our Zinc was 0.52 ppm saved ₹4,500 per acre in wasted urea and boosted our ragi grain filling.',
      },
      {
        name: 'Lakshmi Devi (Demo Story)',
        place: 'Hinkal, Mysuru',
        quote: 'Home sample pickup and live sample tracking meant I did not lose a day of farm work during sowing.',
      },
      {
        name: 'Dr. Ananya Kulkarni (Demo Lab)',
        place: 'KrishiVeda Diagnostics, Bengaluru',
        quote: 'Uploading readings straight into SoilCare cuts paper errors and instantly delivers Kannada crop advice.',
      },
    ];

    return (
      '<div class="sc-page-stack">' +
      // 1. Hero
      '<section class="sc-hero">' +
      '<div class="sc-hero-bg">' +
      '<img src="./assets/images/hero_indian_farmland_1796658451617.jpg" alt="Lush green terraced Indian farmland at sunrise" />' +
      '<div class="sc-hero-overlay"></div>' +
      '</div>' +
      '<div class="sc-container sc-hero-content">' +
      '<div class="sc-hero-inner">' +
      '<p class="sc-hero-tagline">' + escapeHtml(t('tagline')) + '</p>' +
      '<h1 class="sc-hero-title">' + escapeHtml(t('heroHeadline')) + '</h1>' +
      '<p class="sc-hero-sub">' + escapeHtml(t('heroSubhead')) + '</p>' +
      '<form id="home-search-form" class="sc-hero-search">' +
      '<div class="sc-search-input-wrap">' +
      '<span class="sc-search-icon">' + icon('search', 18) + '</span>' +
      '<input type="text" id="home-search-input" class="sc-hero-input" value="' + escapeHtml(appState.labsQuery) + '" placeholder="' + escapeHtml(t('searchPlaceholder')) + '" />' +
      '</div>' +
      '<button type="submit" class="sc-btn sc-btn-gold sc-btn-lg">' + escapeHtml(t('searchBtn')) + '</button>' +
      '</form>' +
      '<div class="sc-hero-ctas">' +
      '<button type="button" class="sc-btn sc-btn-primary sc-btn-lg" data-nav="book">' + icon('calendar', 18) + '<span>' + escapeHtml(t('navBook')) + '</span></button>' +
      '<button type="button" class="sc-btn sc-btn-ghost-light sc-btn-lg" data-nav="track"><span>' + escapeHtml(t('navTrack')) + '</span>' + icon('arrowRight', 18) + '</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +

      // 2. Utility Strip
      '<section class="sc-container sc-utility-wrap">' +
      '<div class="sc-utility-bar">' +
      '<div class="sc-utility-links">' +
      '<span style="font-weight:700;color:var(--sc-forest);">Quick Access:</span>' +
      '<button type="button" data-nav="labs">Nearby Labs</button>' +
      '<button type="button" data-nav="track">Track Sample</button>' +
      '<button type="button" data-nav="health-card" data-code="RPT-2026-8801">Digital Soil Health Card</button>' +
      '<button type="button" data-nav="ai-assistant">AI Soil Assistant</button>' +
      '<button type="button" data-nav="auth">Partner Login</button>' +
      '</div>' +
      '<div class="sc-lang-toggle" role="group" aria-label="Language toggle">' +
      '<button type="button" class="sc-lang-btn ' + (lang === 'en' ? 'is-active' : '') + '" data-action="set-lang" data-lang="en">English</button>' +
      '<button type="button" class="sc-lang-btn ' + (lang === 'kn' ? 'is-active' : '') + '" data-action="set-lang" data-lang="kn">ಕನ್ನಡ</button>' +
      '</div>' +
      '</div>' +
      '</section>' +

      // 3. How SoilCare Works
      '<section class="sc-container">' +
      '<div class="sc-section-head">' +
      '<div>' +
      '<h2 class="sc-h2">' + escapeHtml(t('howItWorksTitle')) + '</h2>' +
      '<p class="sc-text-muted" style="margin-top:0.3rem;">Four simple steps from soil collection to smarter crop yields.</p>' +
      '</div>' +
      '</div>' +
      '<div class="sc-grid-4">' +
      howSteps
        .map(
          (st) =>
            '<div class="sc-card sc-hover-lift" style="padding:1.5rem;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;">' +
            '<span style="width:42px;height:42px;border-radius:10px;background:rgba(36,107,69,0.1);color:var(--sc-forest);display:inline-flex;align-items:center;justify-content:center;">' + icon(st.ic, 20) + '</span>' +
            '<span class="font-mono-num" style="font-size:0.75rem;font-weight:700;color:rgba(36,67,51,0.45);">' + st.num + '</span>' +
            '</div>' +
            '<h3 style="font-size:1rem;font-weight:700;">' + escapeHtml(st.title) + '</h3>' +
            '<p class="sc-text-muted" style="font-size:0.875rem;margin-top:0.45rem;line-height:1.55;">' + escapeHtml(st.desc) + '</p>' +
            '</div>'
        )
        .join('') +
      '</div>' +
      '</section>' +

      // 4. Featured Soil Testing Laboratories
      '<section class="sc-container">' +
      '<div class="sc-section-head">' +
      '<div>' +
      '<h2 class="sc-h2">' + escapeHtml(t('featuredLabsTitle')) + '</h2>' +
      '<p class="sc-text-muted" style="margin-top:0.3rem;">Compare accredited labs, pickup services, and transparent test charges.</p>' +
      '</div>' +
      '<button type="button" class="sc-link-btn" data-nav="labs"><span>View all laboratories</span>' + icon('arrowRight', 16) + '</button>' +
      '</div>' +
      '<div class="sc-grid-3">' +
      featuredLabs
        .map((lab) => {
          const labServices = store.services.filter((s) => Number(s.labId) === Number(lab.id));
          const minFee = labServices.length ? Math.min.apply(null, labServices.map((s) => Number(s.priceInr))) : 120;
          return (
            '<article class="sc-card sc-hover-lift sc-lab-card">' +
            '<div>' +
            '<div class="sc-aspect-4-3"><img src="' + escapeHtml(lab.imageUrl) + '" alt="' + escapeHtml(lab.name) + '" /></div>' +
            '<div style="padding:1.25rem;">' +
            '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.5rem;">' +
            '<h3 style="font-size:1.05rem;font-weight:700;line-height:1.3;">' + escapeHtml(lab.name) + '</h3>' +
            '<span class="font-mono-num" style="display:inline-flex;align-items:center;gap:0.25rem;font-size:0.75rem;font-weight:600;color:var(--sc-forest);flex-shrink:0;">' +
            '<span style="color:var(--sc-gold);display:inline-flex;">' + icon('star', 14) + '</span>' +
            escapeHtml(lab.ratingAvg) +
            '</span>' +
            '</div>' +
            '<p class="sc-text-muted" style="margin-top:0.45rem;font-size:0.78rem;display:flex;align-items:center;gap:0.35rem;">' + icon('mapPin', 14) + '<span>' + escapeHtml(lab.district + ', ' + lab.state + ' · ' + lab.pinCode) + '</span></p>' +
            '<p style="margin-top:0.65rem;font-size:0.875rem;color:rgba(36,67,51,0.82);line-height:1.5;">' + escapeHtml(lab.description.slice(0, 115)) + '...</p>' +
            '</div>' +
            '</div>' +
            '<div style="padding:0 1.25rem 1.25rem;padding-top:0.85rem;border-top:1px solid var(--sc-border);display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">' +
            '<div style="font-size:0.75rem;color:var(--sc-muted);">Starts from <span class="font-mono-num" style="font-size:0.95rem;font-weight:700;color:var(--sc-text);">₹' + minFee + '</span></div>' +
            '<div style="display:flex;gap:0.5rem;">' +
            '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-nav="lab-details" data-id="' + lab.id + '">Details</button>' +
            '<button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-nav="book" data-lab-id="' + lab.id + '">Book</button>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('') +
      '</div>' +
      '</section>' +

      // 5. Soil Testing Services Highlight
      '<section style="background:#fff;border-top:1px solid var(--sc-border);border-bottom:1px solid var(--sc-border);padding:3.5rem 0;">' +
      '<div class="sc-container">' +
      '<div class="sc-section-head">' +
      '<div>' +
      '<h2 class="sc-h2">' + escapeHtml(t('popularServicesTitle')) + '</h2>' +
      '<p class="sc-text-muted" style="margin-top:0.3rem;">Targeted diagnostics for pH balance, macronutrients, and trace elements.</p>' +
      '</div>' +
      '<button type="button" class="sc-link-btn" data-nav="services"><span>Explore all 8 test parameters</span>' + icon('arrowRight', 16) + '</button>' +
      '</div>' +
      '<div class="sc-grid-4">' +
      SOIL_SERVICES_HIGHLIGHTS.map(
        (svc) =>
          '<div class="sc-card-lg sc-hover-lift sc-bg-cream" style="padding:1.25rem;display:flex;flex-direction:column;justify-content:space-between;">' +
          '<div>' +
          '<h3 style="font-size:1rem;font-weight:700;">' + escapeHtml(svc.name) + '</h3>' +
          '<p class="sc-text-muted" style="font-size:0.875rem;margin-top:0.5rem;line-height:1.5;">' + escapeHtml(svc.summary) + '</p>' +
          '</div>' +
          '<div style="margin-top:1rem;padding-top:0.75rem;border-top:1px solid var(--sc-border);display:flex;align-items:center;justify-content:space-between;font-size:0.75rem;">' +
          '<span style="font-weight:600;color:var(--sc-forest);">' + escapeHtml(svc.turnaround) + '</span>' +
          '<span class="font-mono-num" style="font-weight:700;">' + escapeHtml(svc.typicalFee) + '</span>' +
          '</div>' +
          '</div>'
      ).join('') +
      '</div>' +
      '</div>' +
      '</section>' +

      // 6. Why Farmers Choose SoilCare
      '<section class="sc-container">' +
      '<div class="sc-card-lg" style="overflow:hidden;">' +
      '<div class="sc-grid-split" style="gap:0;">' +
      '<div style="padding:2rem 2.25rem;display:flex;flex-direction:column;justify-content:center;gap:1.25rem;">' +
      '<h2 class="sc-h2">' + escapeHtml(t('whySoilCareTitle')) + '</h2>' +
      '<p class="sc-text-muted" style="line-height:1.65;">Built specifically for Indian farmers, rural cooperatives, and accredited soil testing laboratories—eliminating lost paper slips and confusing chemical jargon.</p>' +
      '<ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:0.75rem;font-size:0.875rem;">' +
      '<li style="display:flex;align-items:flex-start;gap:0.65rem;"><span style="color:var(--sc-forest);margin-top:2px;">' + icon('shield', 18) + '</span><span>Verified Soil Health Cards with scannable QR authenticity codes.</span></li>' +
      '<li style="display:flex;align-items:flex-start;gap:0.65rem;"><span style="color:var(--sc-forest);margin-top:2px;">' + icon('clock', 18) + '</span><span>Transparent booking slots, turnaround timelines, and home sample collection flags.</span></li>' +
      '<li style="display:flex;align-items:flex-start;gap:0.65rem;"><span style="color:var(--sc-forest);margin-top:2px;">' + icon('sparkles', 18) + '</span><span>Report-grounded AI Soil Assistant supporting English and Kannada crop guidance.</span></li>' +
      '</ul>' +
      '<div style="padding-top:0.25rem;"><button type="button" class="sc-btn sc-btn-primary" data-nav="about">Read Our Mission</button></div>' +
      '</div>' +
      '<div class="sc-why-photos">' +
      '<img src="./assets/images/farmer_soil_collection_1796658451858.jpg" alt="Farmer collecting topsoil sample in field" />' +
      '<img src="./assets/images/lab_agronomist_team_1796658451765.jpg" alt="Agronomist reviewing digital soil report" />' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +

      // 7. Testimonials
      '<section class="sc-container">' +
      '<div class="sc-section-head"><div><h2 class="sc-h2">' + escapeHtml(t('testimonialsTitle')) + '</h2></div></div>' +
      '<div class="sc-grid-3">' +
      testimonials
        .map(
          (tm) =>
            '<div class="sc-card" style="padding:1.5rem;">' +
            '<p style="font-size:0.875rem;color:rgba(36,67,51,0.86);line-height:1.65;">“' + escapeHtml(tm.quote) + '”</p>' +
            '<div style="margin-top:1.1rem;padding-top:0.9rem;border-top:1px solid var(--sc-border);">' +
            '<p style="font-size:0.875rem;font-weight:700;">' + escapeHtml(tm.name) + '</p>' +
            '<p class="sc-text-muted" style="font-size:0.75rem;">' + escapeHtml(tm.place) + '</p>' +
            '</div>' +
            '</div>'
        )
        .join('') +
      '</div>' +
      '</section>' +

      // 8. FAQ Accordion
      '<section class="sc-container-sm" style="width:100%;">' +
      '<div style="text-align:center;margin-bottom:2rem;">' +
      '<h2 class="sc-h2">' + escapeHtml(t('faqTitle')) + '</h2>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:0.75rem;">' +
      FAQS.map((faq, idx) => {
        const isOpen = appState.openFaqIdx === idx;
        return (
          '<div class="sc-faq-item ' + (isOpen ? 'is-open' : '') + '">' +
          '<button type="button" class="sc-faq-btn" data-action="toggle-faq" data-idx="' + idx + '">' +
          '<span>' + escapeHtml(faq.q) + '</span>' +
          '<span class="sc-faq-chevron">' + icon('chevronDown', 18) + '</span>' +
          '</button>' +
          (isOpen ? '<div class="sc-faq-body">' + escapeHtml(faq.a) + '</div>' : '') +
          '</div>'
        );
      }).join('') +
      '</div>' +
      '<div class="sc-cta-banner">' +
      '<div>' +
      '<h3 style="font-size:1.35rem;font-weight:700;">Ready to test your farm soil?</h3>' +
      '<p style="color:rgba(250,248,239,0.82);font-size:0.875rem;margin-top:0.35rem;">Book your soil test slot in under 2 minutes or explore demo farmer &amp; lab dashboards.</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;">' +
      '<button type="button" class="sc-btn sc-btn-gold" data-nav="book">Book Soil Test</button>' +
      '<button type="button" class="sc-btn sc-btn-ghost-light" data-nav="auth">Try Demo Accounts</button>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '</div>'
    );
  }

  function renderAboutPage() {
    const cards = [
      { ic: 'shield', title: 'Transparent Lab Discovery', desc: 'Verified accreditation markers, upfront ₹ pricing, turnaround days, and farm collection flags.' },
      { ic: 'fileText', title: 'Digital Soil Health Cards', desc: 'Clean metric visualizations paired with scannable QR codes and print-ready formatting.' },
      { ic: 'sparkles', title: 'Report-Grounded AI Help', desc: 'Bilingual assistant that reads verified lab parameters without fabricating numbers or unsafe prescriptions.' },
    ];
    return (
      '<div class="sc-container-md sc-page-pad">' +
      '<div class="sc-card-lg" style="overflow:hidden;">' +
      '<div class="sc-grid-split" style="gap:0;">' +
      '<div style="padding:2rem 2.5rem;display:flex;flex-direction:column;justify-content:center;gap:1rem;">' +
      '<p style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--sc-forest);">About SoilCare</p>' +
      '<h1 class="sc-h1" style="font-size:2.2rem;line-height:1.15;">Healthy Soil, Better Crops, Brighter Future.</h1>' +
      '<p class="sc-text-muted" style="line-height:1.65;">SoilCare bridges the last-mile gap between farmers and soil-testing laboratories. Instead of guesswork fertilizer application, farmers book nearby lab tests, track sample custody transparently, and unlock QR-verified Digital Soil Health Cards.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;padding-top:0.35rem;">' +
      '<button type="button" class="sc-btn sc-btn-primary" data-nav="labs">Explore Laboratories</button>' +
      '<button type="button" class="sc-btn sc-btn-outline" data-nav="services">View Soil Parameters</button>' +
      '</div>' +
      '</div>' +
      '<div style="min-height:280px;"><img src="./assets/images/healthy_crops_harvest_1796658453926.jpg" alt="Healthy crops harvest from fertile soil" style="width:100%;height:100%;object-fit:cover;" /></div>' +
      '</div>' +
      '</div>' +
      '<div class="sc-grid-3">' +
      cards
        .map(
          (c) =>
            '<div class="sc-card" style="padding:1.5rem;">' +
            '<span style="color:var(--sc-forest);display:inline-flex;">' + icon(c.ic, 28) + '</span>' +
            '<h3 style="font-size:1.1rem;font-weight:700;margin-top:0.9rem;">' + escapeHtml(c.title) + '</h3>' +
            '<p class="sc-text-muted" style="font-size:0.875rem;margin-top:0.45rem;line-height:1.55;">' + escapeHtml(c.desc) + '</p>' +
            '</div>'
        )
        .join('') +
      '</div>' +
      '</div>'
    );
  }

  function renderContactPage() {
    const user = getCurrentUser();
    return (
      '<div class="sc-container-md sc-page-pad">' +
      '<div class="sc-grid-workspace sc-grid-workspace-5-7">' +
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div>' +
      '<h1 class="sc-h1">Contact &amp; Farmer Support</h1>' +
      '<p class="sc-text-muted" style="margin-top:0.5rem;">Reach out for soil collection guidance, lab onboarding verification, or portal assistance.</p>' +
      '</div>' +
      '<div class="sc-card" style="padding:1.25rem;display:flex;flex-direction:column;gap:1rem;font-size:0.875rem;">' +
      '<div style="display:flex;align-items:center;gap:0.75rem;"><span style="color:var(--sc-forest);">' + icon('phone', 20) + '</span><div><strong>Toll-Free Agri Helpline</strong><div class="sc-text-muted font-mono-num">1800-425-7645 (Mon–Sat, 8 AM – 7 PM)</div></div></div>' +
      '<div style="display:flex;align-items:center;gap:0.75rem;"><span style="color:var(--sc-forest);">' + icon('mail', 20) + '</span><div><strong>Portal Support Email</strong><div class="sc-text-muted">support@soilcare.in</div></div></div>' +
      '<div style="display:flex;align-items:center;gap:0.75rem;"><span style="color:var(--sc-forest);">' + icon('mapPin', 20) + '</span><div><strong>Regional Coordination Desk</strong><div class="sc-text-muted">Agri Tech Park, GKVK Post, Bengaluru 560065</div></div></div>' +
      '</div>' +
      '</div>' +
      '<div class="sc-card-lg" style="padding:1.75rem;">' +
      '<h2 style="font-size:1.25rem;font-weight:700;margin-bottom:1rem;">Send a Message or Feedback</h2>' +
      (appState.contactStatus
        ? '<div class="sc-alert sc-alert-success" style="margin-bottom:1rem;">' + icon('checkCircle', 18) + '<span>' + escapeHtml(appState.contactStatus) + '</span></div>'
        : '') +
      (appState.contactError
        ? '<div class="sc-alert sc-alert-error" style="margin-bottom:1rem;">' + escapeHtml(appState.contactError) + '</div>'
        : '') +
      '<form id="contact-form" style="display:flex;flex-direction:column;gap:0.9rem;">' +
      '<div class="sc-grid-2" style="gap:0.9rem;">' +
      '<div><label class="sc-label">Your Name *</label><input class="sc-input" name="senderName" required value="' + escapeHtml(user ? user.fullName : '') + '" /></div>' +
      '<div><label class="sc-label">Phone Number</label><input class="sc-input" name="senderPhone" value="' + escapeHtml(user ? user.phone : '') + '" /></div>' +
      '</div>' +
      '<div class="sc-grid-2" style="gap:0.9rem;">' +
      '<div><label class="sc-label">Email</label><input type="email" class="sc-input" name="senderEmail" value="' + escapeHtml(user ? user.email : '') + '" /></div>' +
      '<div><label class="sc-label">Category</label><select class="sc-select" name="category"><option value="support">Farmer Support</option><option value="feedback">Lab Feedback</option><option value="lab_onboarding">Lab Onboarding</option></select></div>' +
      '</div>' +
      '<div><label class="sc-label">Subject *</label><input class="sc-input" name="subject" required placeholder="e.g. Question about farm soil pickup in Mandya" /></div>' +
      '<div><label class="sc-label">Message *</label><textarea rows="4" class="sc-textarea" name="message" required placeholder="Describe your query or feedback..."></textarea></div>' +
      '<div><button type="submit" class="sc-btn sc-btn-primary">' + icon('send', 16) + '<span>Submit Support Ticket</span></button></div>' +
      '</form>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function getFilteredLabs() {
    const q = appState.labsQuery.trim().toLowerCase();
    const list = store.labs
      .map((lab) => {
        const labSvcs = store.services.filter((s) => Number(s.labId) === Number(lab.id) && s.isActive !== false);
        const minPrice = labSvcs.length ? Math.min.apply(null, labSvcs.map((s) => Number(s.priceInr))) : 0;
        const distanceKm = appState.userCoords
          ? haversineKm(appState.userCoords.lat, appState.userCoords.lng, lab.latitude, lab.longitude)
          : null;
        return { lab, labSvcs, minPrice, distanceKm };
      })
      .filter((item) => {
        const lab = item.lab;
        if (appState.labsVerifiedOnly && !lab.verified) return false;
        if (appState.labsCollectionOnly && !lab.supportsSampleCollection) return false;
        if (appState.labsServiceKey) {
          const hasSvc = item.labSvcs.some((s) => s.serviceKey === appState.labsServiceKey);
          if (!hasSvc) return false;
        }
        if (appState.labsMaxPrice && item.minPrice > Number(appState.labsMaxPrice)) return false;
        if (appState.labsMaxDistanceKm && item.distanceKm !== null && item.distanceKm > Number(appState.labsMaxDistanceKm)) {
          return false;
        }
        if (q) {
          const hay = [lab.name, lab.city, lab.district, lab.village, lab.state, lab.pinCode, lab.address].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

    if (appState.userCoords) {
      list.sort((a, b) => (a.distanceKm || 9999) - (b.distanceKm || 9999));
    }
    return list;
  }

  function renderFindLabsPage() {
    const items = getFilteredLabs();
    const selected = items.find((i) => Number(i.lab.id) === Number(appState.selectedLabId)) || items[0] || null;
    const compareItems = items.filter((i) => appState.compareIds.includes(i.lab.id));

    return (
      '<div class="sc-container sc-page-pad">' +
      '<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem;">' +
      '<div>' +
      '<h1 class="sc-h1">Find Soil Testing Laboratories</h1>' +
      '<p class="sc-text-muted" style="margin-top:0.3rem;">Search by village, district, city, or PIN code, compare pricing, and inspect lab locations on the map.</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.65rem;">' +
      '<button type="button" class="sc-btn sc-btn-outline" data-action="locate-user">' + icon('mapPin', 16) + '<span>' + (appState.userCoords ? 'Sorted by Your Distance' : 'Sort by My Distance') + '</span></button>' +
      (appState.compareIds.length >= 2
        ? '<button type="button" class="sc-btn sc-btn-gold" data-action="toggle-compare">' + (appState.showCompare ? 'Hide Comparison' : 'Compare Selected (' + appState.compareIds.length + ')') + '</button>'
        : '') +
      '</div>' +
      '</div>' +

      // Filter Panel
      '<div class="sc-card" style="padding:1.25rem;display:flex;flex-direction:column;gap:0.9rem;">' +
      '<div class="sc-grid-4" style="gap:0.9rem;">' +
      '<div><label class="sc-label">Location / Lab Name / PIN</label><input id="labs-query-input" class="sc-input" value="' + escapeHtml(appState.labsQuery) + '" placeholder="e.g. Bengaluru, Mysuru, 560065" /></div>' +
      '<div><label class="sc-label">Test Parameter</label><select id="labs-service-select" class="sc-select">' +
      '<option value="">All Parameters</option>' +
      '<option value="complete_health" ' + (appState.labsServiceKey === 'complete_health' ? 'selected' : '') + '>Complete Soil Health</option>' +
      '<option value="ph" ' + (appState.labsServiceKey === 'ph' ? 'selected' : '') + '>Soil pH Testing</option>' +
      '<option value="ec" ' + (appState.labsServiceKey === 'ec' ? 'selected' : '') + '>Electrical Conductivity (EC)</option>' +
      '<option value="nitrogen" ' + (appState.labsServiceKey === 'nitrogen' ? 'selected' : '') + '>Nitrogen (N)</option>' +
      '<option value="phosphorus" ' + (appState.labsServiceKey === 'phosphorus' ? 'selected' : '') + '>Phosphorus (P)</option>' +
      '<option value="potassium" ' + (appState.labsServiceKey === 'potassium' ? 'selected' : '') + '>Potassium (K)</option>' +
      '<option value="organic_carbon" ' + (appState.labsServiceKey === 'organic_carbon' ? 'selected' : '') + '>Organic Carbon</option>' +
      '<option value="micronutrients" ' + (appState.labsServiceKey === 'micronutrients' ? 'selected' : '') + '>Micronutrients (Zn, B, Fe, S)</option>' +
      '</select></div>' +
      '<div><label class="sc-label">Max Starting Price (₹)</label><input id="labs-max-price" type="number" class="sc-input" value="' + escapeHtml(appState.labsMaxPrice) + '" placeholder="e.g. 200" /></div>' +
      '<div><label class="sc-label">Max Distance (km)</label><input id="labs-max-dist" type="number" class="sc-input" value="' + escapeHtml(appState.labsMaxDistanceKm) + '" placeholder="' + (appState.userCoords ? 'e.g. 50' : 'Click Sort by Distance') + '" ' + (!appState.userCoords ? 'disabled' : '') + ' /></div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:1.5rem;padding-top:0.35rem;font-size:0.875rem;">' +
      '<label style="display:inline-flex;align-items:center;gap:0.45rem;cursor:pointer;"><input type="checkbox" id="labs-verified-chk" ' + (appState.labsVerifiedOnly ? 'checked' : '') + ' /> Verified Labs Only</label>' +
      '<label style="display:inline-flex;align-items:center;gap:0.45rem;cursor:pointer;"><input type="checkbox" id="labs-pickup-chk" ' + (appState.labsCollectionOnly ? 'checked' : '') + ' /> Supports Farm Sample Collection</label>' +
      '<span class="sc-text-subtle" style="margin-left:auto;font-size:0.75rem;">Showing ' + items.length + ' of ' + store.labs.length + ' laboratories</span>' +
      '</div>' +
      '</div>' +

      // Comparison Matrix
      (appState.showCompare && compareItems.length >= 2
        ? '<div class="sc-card-lg sc-table-wrap" style="padding:1.25rem;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.9rem;">' +
          '<h3 style="font-size:1rem;font-weight:700;">Lab Comparison Matrix</h3>' +
          '<button type="button" class="sc-link-btn" style="font-size:0.75rem;" data-action="clear-compare">Clear</button>' +
          '</div>' +
          '<table class="sc-table"><thead><tr><th>Attribute</th>' +
          compareItems.map((i) => '<th>' + escapeHtml(i.lab.name) + '</th>').join('') +
          '</tr></thead><tbody>' +
          '<tr><td>Location</td>' + compareItems.map((i) => '<td>' + escapeHtml(i.lab.district + ', ' + i.lab.pinCode) + '</td>').join('') + '</tr>' +
          '<tr><td>Starting Test Fee</td>' + compareItems.map((i) => '<td class="font-mono-num" style="font-weight:700;">₹' + i.minPrice + '</td>').join('') + '</tr>' +
          '<tr><td>Farm Sample Pickup</td>' + compareItems.map((i) => '<td>' + (i.lab.supportsSampleCollection ? 'Yes (₹' + i.lab.sampleCollectionFee + ')' : 'Drop-off Only') + '</td>').join('') + '</tr>' +
          '<tr><td>Operating Hours</td>' + compareItems.map((i) => '<td>' + escapeHtml(i.lab.operatingHours) + '</td>').join('') + '</tr>' +
          '<tr><td>Accreditation</td>' + compareItems.map((i) => '<td>' + escapeHtml(i.lab.accreditation) + '</td>').join('') + '</tr>' +
          '</tbody></table></div>'
        : '') +

      // Main 7 / 5 Grid
      '<div class="sc-grid-workspace sc-grid-workspace-7-5">' +
      '<div style="display:flex;flex-direction:column;gap:1rem;">' +
      (items.length === 0
        ? '<div class="sc-card" style="padding:2.5rem;text-align:center;"><p class="sc-text-muted">No soil laboratories match your current filters. Clear search filters to see all laboratories.</p></div>'
        : items
            .map((item) => {
              const lab = item.lab;
              const isSelected = selected && Number(selected.lab.id) === Number(lab.id);
              const inCompare = appState.compareIds.includes(lab.id);
              return (
                '<div class="sc-card sc-lab-row-card ' + (isSelected ? 'is-selected' : '') + '" data-action="select-lab" data-id="' + lab.id + '">' +
                '<div class="sc-lab-thumb"><img src="' + escapeHtml(lab.imageUrl) + '" alt="' + escapeHtml(lab.name) + '" /></div>' +
                '<div style="flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">' +
                '<div>' +
                '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.5rem;">' +
                '<h3 style="font-size:1.05rem;font-weight:700;">' + escapeHtml(lab.name) + '</h3>' +
                '<span class="font-mono-num" style="display:inline-flex;align-items:center;gap:0.25rem;font-size:0.75rem;font-weight:700;color:var(--sc-forest);">' +
                '<span style="color:var(--sc-gold);display:inline-flex;">' + icon('star', 14) + '</span>' + escapeHtml(lab.ratingAvg) + '</span>' +
                '</div>' +
                '<p class="sc-text-muted" style="font-size:0.78rem;margin-top:0.25rem;">' + escapeHtml(lab.address + ', ' + lab.city + ' · PIN ' + lab.pinCode) + '</p>' +
                '<div style="display:flex;flex-wrap:wrap;gap:0.9rem;margin-top:0.55rem;font-size:0.75rem;color:rgba(36,67,51,0.82);">' +
                '<span style="display:inline-flex;align-items:center;gap:0.3rem;">' + icon('shield', 14) + (lab.verified ? 'Verified Lab' : 'Pending Verification') + '</span>' +
                '<span style="display:inline-flex;align-items:center;gap:0.3rem;">' + icon('truck', 14) + (lab.supportsSampleCollection ? 'Farm Pickup ₹' + lab.sampleCollectionFee : 'Lab Drop-off') + '</span>' +
                (item.distanceKm !== null ? '<span class="font-mono-num" style="font-weight:700;color:var(--sc-forest);">' + item.distanceKm.toFixed(1) + ' km away</span>' : '') +
                '</div>' +
                '</div>' +
                '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding-top:0.75rem;border-top:1px solid var(--sc-border);">' +
                '<div style="font-size:0.75rem;color:var(--sc-muted);">Tests from <span class="font-mono-num" style="font-size:0.95rem;font-weight:700;color:var(--sc-text);">₹' + item.minPrice + '</span></div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;">' +
                '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="toggle-compare-id" data-id="' + lab.id + '">' + (inCompare ? 'Compared ✓' : 'Compare') + '</button>' +
                '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-nav="lab-details" data-id="' + lab.id + '">Details</button>' +
                '<button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-nav="book" data-lab-id="' + lab.id + '">Book Slot</button>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>'
              );
            })
            .join('')) +
      '</div>' +
      // Sticky Map Column
      '<div class="sc-sticky-lg">' +
      '<div class="sc-card" style="padding:1rem;display:flex;flex-direction:column;gap:0.85rem;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
      '<h3 style="font-size:0.875rem;font-weight:700;">Interactive Laboratory Map</h3>' +
      '<span class="sc-text-subtle" style="font-size:0.75rem;">Click any lab card to focus</span>' +
      '</div>' +
      (selected
        ? '<div class="sc-map-box"><iframe title="Selected Soil Laboratory Map" src="' + escapeHtml(googleMapsEmbedUrl(selected.lab.latitude, selected.lab.longitude)) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
          '<div class="sc-bg-cream" style="padding:0.9rem;border-radius:0.75rem;border:1px solid var(--sc-border);font-size:0.78rem;">' +
          '<p style="font-weight:700;">' + escapeHtml(selected.lab.name) + '</p>' +
          '<p class="sc-text-muted" style="margin-top:0.2rem;">' + escapeHtml(selected.lab.address + ', ' + selected.lab.district) + '</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:0.65rem;">' +
          '<a class="sc-link-btn" style="font-size:0.75rem;" href="' + escapeHtml(googleMapsDirUrl(selected.lab.latitude, selected.lab.longitude)) + '" target="_blank" rel="noreferrer">' + icon('external', 13) + '<span>Open Google Maps Directions</span></a>' +
          '<button type="button" class="sc-link-btn" style="font-size:0.75rem;" data-nav="lab-details" data-id="' + selected.lab.id + '">View Lab Services →</button>' +
          '</div>' +
          '</div>'
        : '<div class="sc-map-box" style="display:flex;align-items:center;justify-content:center;color:var(--sc-muted);">No lab selected</div>') +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderLabDetailsPage() {
    const labId = Number(appState.params.id || appState.selectedLabId || 1);
    const lab = store.labs.find((l) => Number(l.id) === labId) || store.labs[0];
    const services = store.services.filter((s) => Number(s.labId) === Number(lab.id) && s.isActive !== false);
    const today = dateOffset(0);
    const slots = store.slots.filter((s) => Number(s.labId) === Number(lab.id) && s.slotDate >= today && !s.isBlocked).slice(0, 10);
    const reviews = store.reviews.filter((r) => Number(r.labId) === Number(lab.id));

    return (
      '<div class="sc-container-md sc-page-pad">' +
      '<div><button type="button" class="sc-link-btn" data-nav="labs">' + icon('arrowLeft', 16) + '<span>Back to Find Labs</span></button></div>' +
      '<div class="sc-card-lg" style="overflow:hidden;">' +
      '<div class="sc-grid-split" style="gap:0;">' +
      '<div style="min-height:260px;"><img src="' + escapeHtml(lab.imageUrl) + '" alt="' + escapeHtml(lab.name) + '" style="width:100%;height:100%;object-fit:cover;" /></div>' +
      '<div style="padding:1.75rem;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;">' +
      '<div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">' +
      '<span style="font-size:0.75rem;font-weight:700;color:var(--sc-forest);">' + escapeHtml(lab.accreditation) + '</span>' +
      '<span class="font-mono-num" style="display:inline-flex;align-items:center;gap:0.25rem;font-size:0.875rem;font-weight:700;color:var(--sc-forest);">' +
      '<span style="color:var(--sc-gold);">' + icon('star', 16) + '</span>' + escapeHtml(lab.ratingAvg) + ' (' + reviews.length + ' reviews)</span>' +
      '</div>' +
      '<h1 class="sc-h1" style="margin-top:0.5rem;">' + escapeHtml(lab.name) + '</h1>' +
      '<p class="sc-text-muted" style="font-size:0.875rem;margin-top:0.65rem;line-height:1.6;">' + escapeHtml(lab.description) + '</p>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr;gap:0.45rem;font-size:0.85rem;">' +
      '<div style="display:flex;align-items:center;gap:0.5rem;">' + icon('mapPin', 15) + '<span>' + escapeHtml(lab.address + ', ' + lab.city + ', ' + lab.state + ' ' + lab.pinCode) + '</span></div>' +
      '<div style="display:flex;align-items:center;gap:0.5rem;">' + icon('clock', 15) + '<span>' + escapeHtml(lab.operatingHours) + '</span></div>' +
      '<div style="display:flex;align-items:center;gap:0.5rem;">' + icon('phone', 15) + '<span class="font-mono-num">' + escapeHtml(lab.phone) + ' · ' + escapeHtml(lab.email) + '</span></div>' +
      '<div style="display:flex;align-items:center;gap:0.5rem;">' + icon('truck', 15) + '<span>' + (lab.supportsSampleCollection ? 'Farm Sample Collection supported (₹' + lab.sampleCollectionFee + ')' : 'Lab sample drop-off only') + '</span></div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;padding-top:0.4rem;">' +
      '<button type="button" class="sc-btn sc-btn-primary" data-nav="book" data-lab-id="' + lab.id + '">Book Soil Test Appointment</button>' +
      '<a class="sc-btn sc-btn-outline" href="' + escapeHtml(googleMapsDirUrl(lab.latitude, lab.longitude)) + '" target="_blank" rel="noreferrer">' + icon('external', 15) + '<span>Directions on Google Maps</span></a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="sc-grid-workspace sc-grid-workspace-7-5">' +
      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div class="sc-card sc-table-wrap" style="padding:1.25rem;">' +
      '<h2 style="font-size:1.1rem;font-weight:700;margin-bottom:0.9rem;">Available Soil Testing Services &amp; Pricing</h2>' +
      '<table class="sc-table"><thead><tr><th>Test Name</th><th>Turnaround</th><th>Price</th><th style="text-align:right;">Action</th></tr></thead><tbody>' +
      services
        .map(
          (s) =>
            '<tr><td><div style="font-weight:600;">' + escapeHtml(s.name) + '</div><div class="sc-text-muted" style="font-size:0.75rem;margin-top:0.2rem;">' + escapeHtml(s.description) + '</div></td>' +
            '<td style="white-space:nowrap;">' + escapeHtml(s.processingDays) + ' days</td>' +
            '<td class="font-mono-num" style="font-weight:700;">₹' + s.priceInr + '</td>' +
            '<td style="text-align:right;"><button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-nav="book" data-lab-id="' + lab.id + '" data-service-id="' + s.id + '">Book</button></td></tr>'
        )
        .join('') +
      '</tbody></table>' +
      '</div>' +

      '<div class="sc-card" style="padding:1.25rem;">' +
      '<h2 style="font-size:1.1rem;font-weight:700;margin-bottom:0.9rem;">Farmer Reviews</h2>' +
      '<div style="display:flex;flex-direction:column;gap:0.75rem;margin-bottom:1.25rem;">' +
      reviews
        .map(
          (r) =>
            '<div class="sc-bg-cream" style="padding:0.9rem;border-radius:0.75rem;border:1px solid var(--sc-border);">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;font-size:0.8rem;"><strong>' + escapeHtml(r.authorName) + '</strong><span class="font-mono-num" style="color:var(--sc-forest);">★ ' + r.rating + '/5</span></div>' +
            '<p class="sc-text-muted" style="font-size:0.85rem;margin-top:0.35rem;">' + escapeHtml(r.comment) + '</p>' +
            '</div>'
        )
        .join('') +
      '</div>' +
      '<form id="lab-review-form" data-lab-id="' + lab.id + '" style="border-top:1px solid var(--sc-border);padding-top:1rem;display:flex;flex-direction:column;gap:0.75rem;">' +
      '<h3 style="font-size:0.9rem;font-weight:700;">Leave a Review</h3>' +
      '<div class="sc-grid-2" style="gap:0.75rem;">' +
      '<input class="sc-input" name="authorName" required placeholder="Your Name" />' +
      '<select class="sc-select" name="rating"><option value="5">5 Stars — Excellent</option><option value="4">4 Stars — Good</option><option value="3">3 Stars — Average</option></select>' +
      '</div>' +
      '<textarea class="sc-textarea" name="comment" rows="2" required placeholder="Share your lab experience..."></textarea>' +
      '<div><button type="submit" class="sc-btn sc-btn-outline sc-btn-sm">Submit Review</button></div>' +
      '</form>' +
      '</div>' +
      '</div>' +

      '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div class="sc-card" style="padding:1.25rem;">' +
      '<h3 style="font-size:1rem;font-weight:700;margin-bottom:0.75rem;">Laboratory Location Map</h3>' +
      '<div class="sc-map-box" style="height:280px;"><iframe title="Lab Map" src="' + escapeHtml(googleMapsEmbedUrl(lab.latitude, lab.longitude)) + '" loading="lazy"></iframe></div>' +
      '</div>' +
      '<div class="sc-card" style="padding:1.25rem;">' +
      '<h3 style="font-size:1rem;font-weight:700;margin-bottom:0.75rem;">Upcoming Appointment Windows</h3>' +
      '<div style="display:flex;flex-direction:column;gap:0.5rem;">' +
      slots
        .map((sl) => {
          const left = Math.max(0, Number(sl.maxCapacity) - Number(sl.bookedCount));
          return (
            '<div class="sc-bg-cream" style="display:flex;align-items:center;justify-content:space-between;padding:0.6rem 0.8rem;border-radius:0.55rem;font-size:0.8rem;">' +
            '<span><strong class="font-mono-num">' + escapeHtml(sl.slotDate) + '</strong> · ' + escapeHtml(sl.timeSlot) + '</span>' +
            '<span style="font-weight:600;color:' + (left > 0 ? 'var(--sc-forest)' : '#b91c1c') + ';">' + left + ' slots left</span>' +
            '</div>'
          );
        })
        .join('') +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderServicesPage() {
    const activeFilter = appState.servicesFilterKey || 'all';
    const filtered = store.services
      .filter((s) => s.isActive !== false && (activeFilter === 'all' || s.serviceKey === activeFilter))
      .map((s) => {
        const lab = store.labs.find((l) => Number(l.id) === Number(s.labId));
        return { service: s, lab };
      });

    return (
      '<div class="sc-container sc-page-pad">' +
      '<div>' +
      '<h1 class="sc-h1">Soil Testing Services &amp; Parameters</h1>' +
      '<p class="sc-text-muted" style="margin-top:0.35rem;max-width:740px;">Understand what each parameter measures and compare prices directly across SoilCare partner laboratories.</p>' +
      '</div>' +
      '<div class="sc-grid-4">' +
      PARAMETER_GUIDE.map(
        (g) =>
          '<button type="button" class="sc-card sc-hover-lift" style="padding:1.15rem;text-align:left;cursor:pointer;' +
          (activeFilter === g.key ? 'border-color:var(--sc-forest);box-shadow:0 0 0 2px rgba(36,107,69,0.16);' : '') +
          '" data-action="filter-service" data-key="' + g.key + '">' +
          '<h3 style="font-size:0.95rem;font-weight:700;">' + escapeHtml(g.title) + '</h3>' +
          '<p class="font-mono-num" style="font-size:0.72rem;font-weight:700;color:var(--sc-forest);margin-top:0.3rem;">Ideal: ' + escapeHtml(g.ideal) + '</p>' +
          '<p class="sc-text-muted" style="font-size:0.8rem;margin-top:0.5rem;line-height:1.45;">' + escapeHtml(g.why) + '</p>' +
          '</button>'
      ).join('') +
      '</div>' +

      '<div class="sc-card-lg sc-table-wrap" style="padding:1.25rem;">' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:1rem;">' +
      '<h2 style="font-size:1.1rem;font-weight:700;">Laboratory Pricing &amp; Turnaround Table</h2>' +
      (activeFilter !== 'all'
        ? '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="filter-service" data-key="all">Show All Parameters</button>'
        : '') +
      '</div>' +
      '<table class="sc-table"><thead><tr><th>Test Service</th><th>Laboratory</th><th>City</th><th>Turnaround</th><th>Fee</th><th style="text-align:right;">Book</th></tr></thead><tbody>' +
      filtered
        .map(
          (row) =>
            '<tr><td style="font-weight:600;">' + escapeHtml(row.service.name) + '</td>' +
            '<td><button type="button" class="sc-link-btn" style="font-size:0.85rem;" data-nav="lab-details" data-id="' + row.service.labId + '">' + escapeHtml(row.lab ? row.lab.name : '') + '</button></td>' +
            '<td class="sc-text-muted">' + escapeHtml(row.lab ? row.lab.city : '') + '</td>' +
            '<td>' + escapeHtml(row.service.processingDays) + ' days</td>' +
            '<td class="font-mono-num" style="font-weight:700;">₹' + row.service.priceInr + '</td>' +
            '<td style="text-align:right;"><button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-nav="book" data-lab-id="' + row.service.labId + '" data-service-id="' + row.service.id + '">Book Now</button></td></tr>'
        )
        .join('') +
      '</tbody></table>' +
      '</div>' +
      '</div>'
    );
  }
  /* ========================================================================
   * 10. Booking, Tracking, Soil Reports, Health Card & AI Assistant Pages
   * ======================================================================== */
  function getBookingDraft() {
    if (!appState.bookingDraft) {
      const user = getCurrentUser();
      const preLabId = Number(appState.params.labId || 1);
      const labSvcs = store.services.filter((s) => Number(s.labId) === preLabId && s.isActive !== false);
      const preSvcId = Number(appState.params.serviceId || (labSvcs[0] ? labSvcs[0].id : 1));
      appState.bookingDraft = {
        labId: preLabId,
        serviceId: preSvcId,
        appointmentDate: dateOffset(1),
        timeSlot: '09:00 AM - 10:00 AM',
        sampleCount: 1,
        collectionType: 'lab_visit',
        farmerName: user ? user.fullName : '',
        mobileNumber: user ? user.phone : '',
        villageDistrict: user && user.village ? user.village + ', ' + (user.district || '') : '',
        farmLocation: user ? user.farmLocation || '' : '',
        landArea: user && user.landAreaAcres ? user.landAreaAcres + ' Acres' : '',
        currentCrop: user ? user.primaryCrops || '' : '',
        preferredCrop: '',
        instructions: '',
        error: '',
        submitting: false,
      };
    } else {
      if (appState.params.labId && Number(appState.bookingDraft.labId) !== Number(appState.params.labId)) {
        appState.bookingDraft.labId = Number(appState.params.labId);
        const labSvcs = store.services.filter((s) => Number(s.labId) === appState.bookingDraft.labId && s.isActive !== false);
        appState.bookingDraft.serviceId = labSvcs[0] ? labSvcs[0].id : '';
      }
      if (appState.params.serviceId) {
        appState.bookingDraft.serviceId = Number(appState.params.serviceId);
      }
    }
    return appState.bookingDraft;
  }

  function renderBookPage() {
    const draft = getBookingDraft();
    const lab = store.labs.find((l) => Number(l.id) === Number(draft.labId)) || store.labs[0];
    const labSvcs = store.services.filter((s) => Number(s.labId) === Number(lab.id) && s.isActive !== false);
    const service = labSvcs.find((s) => Number(s.id) === Number(draft.serviceId)) || labSvcs[0];
    const daySlots = store.slots.filter(
      (s) => Number(s.labId) === Number(lab.id) && s.slotDate === draft.appointmentDate && !s.isBlocked
    );
    const pickupFee = draft.collectionType === 'home_collection' && lab.supportsSampleCollection ? Number(lab.sampleCollectionFee || 0) : 0;
    const baseFee = service ? Number(service.priceInr) * Number(draft.sampleCount || 1) : 0;
    const totalFee = baseFee + pickupFee;

    return (
      '<div class="sc-container-md sc-page-pad">' +
      '<div>' +
      '<h1 class="sc-h1">Book a Soil Testing Appointment</h1>' +
      '<p class="sc-text-muted" style="margin-top:0.35rem;">Select your laboratory, testing package, date slot, and farm sample details. Synced live with SoilCare Cloud (Supabase).</p>' +
      '</div>' +
      '<div class="sc-grid-workspace sc-grid-workspace-8-4">' +
      '<form id="booking-form" class="sc-card-lg" style="padding:1.5rem;display:flex;flex-direction:column;gap:1.15rem;">' +
      (draft.error ? '<div class="sc-alert sc-alert-error">' + escapeHtml(draft.error) + '</div>' : '') +
      '<div class="sc-grid-2" style="gap:0.9rem;">' +
      '<div><label class="sc-label">1. Select Laboratory *</label><select id="bk-lab" class="sc-select" required>' +
      store.labs.map((l) => '<option value="' + l.id + '" ' + (Number(l.id) === Number(lab.id) ? 'selected' : '') + '>' + escapeHtml(l.name + ' (' + l.city + ')') + '</option>').join('') +
      '</select></div>' +
      '<div><label class="sc-label">2. Select Soil Test Service *</label><select id="bk-service" class="sc-select" required>' +
      labSvcs.map((s) => '<option value="' + s.id + '" ' + (service && Number(s.id) === Number(service.id) ? 'selected' : '') + '>' + escapeHtml(s.name + ' — ₹' + s.priceInr) + '</option>').join('') +
      '</select></div>' +
      '</div>' +

      '<div class="sc-grid-2" style="gap:0.9rem;">' +
      '<div><label class="sc-label">3. Appointment Date *</label><input id="bk-date" type="date" min="' + dateOffset(0) + '" class="sc-input font-mono-num" value="' + escapeHtml(draft.appointmentDate) + '" required /></div>' +
      '<div><label class="sc-label">Sample Count *</label><input id="bk-samples" type="number" min="1" max="20" class="sc-input font-mono-num" value="' + escapeHtml(draft.sampleCount) + '" required /></div>' +
      '</div>' +

      '<div><label class="sc-label">4. Select Available Time Slot *</label>' +
      (daySlots.length === 0
        ? '<p class="sc-text-muted" style="font-size:0.85rem;">Standard windows available — select date or choose 09:00 AM - 10:00 AM.</p>'
        : '<div class="sc-slot-grid">' +
          daySlots
            .map((sl) => {
              const left = Math.max(0, Number(sl.maxCapacity) - Number(sl.bookedCount));
              const isSel = draft.timeSlot === sl.timeSlot;
              return (
                '<button type="button" class="sc-slot-btn ' + (isSel ? 'is-selected' : '') + '" data-action="pick-slot" data-slot="' + escapeHtml(sl.timeSlot) + '" ' + (left === 0 ? 'disabled' : '') + '>' +
                '<div class="font-mono-num">' + escapeHtml(sl.timeSlot) + '</div>' +
                '<div style="margin-top:0.2rem;opacity:0.8;">' + (left > 0 ? left + ' spots left' : 'Full') + '</div>' +
                '</button>'
              );
            })
            .join('') +
          '</div>') +
      '</div>' +

      '<div><label class="sc-label">5. Collection Method *</label>' +
      '<div class="sc-grid-2" style="gap:0.75rem;">' +
      '<label class="sc-card" style="padding:0.85rem;display:flex;align-items:center;gap:0.6rem;cursor:pointer;">' +
      '<input type="radio" name="collectionType" value="lab_visit" ' + (draft.collectionType === 'lab_visit' ? 'checked' : '') + ' />' +
      '<div><div style="font-size:0.875rem;font-weight:700;">Lab Drop-Off Visit</div><div class="sc-text-muted" style="font-size:0.75rem;">Deliver soil bag directly (₹0 extra)</div></div>' +
      '</label>' +
      '<label class="sc-card" style="padding:0.85rem;display:flex;align-items:center;gap:0.6rem;cursor:' + (lab.supportsSampleCollection ? 'pointer' : 'not-allowed') + ';opacity:' + (lab.supportsSampleCollection ? '1' : '0.55') + ';">' +
      '<input type="radio" name="collectionType" value="home_collection" ' + (draft.collectionType === 'home_collection' ? 'checked' : '') + ' ' + (!lab.supportsSampleCollection ? 'disabled' : '') + ' />' +
      '<div><div style="font-size:0.875rem;font-weight:700;">Farm Sample Collection</div><div class="sc-text-muted" style="font-size:0.75rem;">' + (lab.supportsSampleCollection ? 'Technician pickup (+₹' + lab.sampleCollectionFee + ')' : 'Not supported at this lab') + '</div></div>' +
      '</label>' +
      '</div></div>' +

      '<div class="sc-divider-top" style="padding-top:1rem;"><h3 style="font-size:0.95rem;font-weight:700;margin-bottom:0.75rem;">Farmer &amp; Plot Details</h3>' +
      '<div class="sc-grid-2" style="gap:0.9rem;">' +
      '<div><label class="sc-label">Farmer Full Name *</label><input id="bk-farmer-name" class="sc-input" required value="' + escapeHtml(draft.farmerName) + '" placeholder="e.g. Ramesh Gowda" /></div>' +
      '<div><label class="sc-label">Mobile Number *</label><input id="bk-mobile" class="sc-input font-mono-num" required value="' + escapeHtml(draft.mobileNumber) + '" placeholder="e.g. +91 98450 11223" /></div>' +
      '<div><label class="sc-label">Village &amp; District *</label><input id="bk-village" class="sc-input" required value="' + escapeHtml(draft.villageDistrict) + '" placeholder="e.g. Kanakapura, Ramanagara" /></div>' +
      '<div><label class="sc-label">Farm Survey / Plot Location *</label><input id="bk-farm" class="sc-input" required value="' + escapeHtml(draft.farmLocation) + '" placeholder="e.g. Survey No. 48/2, Doddalahalli" /></div>' +
      '<div><label class="sc-label">Land Area (Acres)</label><input id="bk-land" class="sc-input" value="' + escapeHtml(draft.landArea) + '" placeholder="e.g. 4.5 Acres" /></div>' +
      '<div><label class="sc-label">Current / Planned Crop</label><input id="bk-crop" class="sc-input" value="' + escapeHtml(draft.currentCrop) + '" placeholder="e.g. Paddy, Ragi, Maize" /></div>' +
      '</div>' +
      '<div style="margin-top:0.85rem;"><label class="sc-label">Sample Notes / Special Instructions</label><textarea id="bk-notes" rows="2" class="sc-textarea" placeholder="Optional details about soil depth, irrigation source, or crops...">' + escapeHtml(draft.instructions) + '</textarea></div>' +
      '</div>' +

      '<div><button type="submit" class="sc-btn sc-btn-primary sc-btn-lg sc-btn-block" ' + (draft.submitting ? 'disabled' : '') + '>' + (draft.submitting ? 'Submitting Booking...' : 'Confirm Soil Test Appointment') + '</button></div>' +
      '</form>' +

      // Sticky Fee Summary
      '<div class="sc-sticky-lg">' +
      '<div class="sc-card" style="padding:1.25rem;display:flex;flex-direction:column;gap:0.85rem;">' +
      '<h3 style="font-size:1rem;font-weight:700;">Booking Summary</h3>' +
      '<div class="sc-bg-cream" style="padding:0.9rem;border-radius:0.75rem;font-size:0.82rem;display:flex;flex-direction:column;gap:0.45rem;">' +
      '<div><strong>Lab:</strong> ' + escapeHtml(lab.name) + '</div>' +
      '<div><strong>Test:</strong> ' + escapeHtml(service ? service.name : '') + '</div>' +
      '<div><strong>Date &amp; Time:</strong> <span class="font-mono-num">' + escapeHtml(draft.appointmentDate + ' · ' + draft.timeSlot) + '</span></div>' +
      '<div><strong>Samples:</strong> ' + escapeHtml(draft.sampleCount) + ' × ₹' + (service ? service.priceInr : 0) + ' = <span class="font-mono-num">₹' + baseFee + '</span></div>' +
      '<div><strong>Collection Fee:</strong> <span class="font-mono-num">₹' + pickupFee + '</span></div>' +
      '<div class="sc-divider-top" style="padding-top:0.5rem;display:flex;justify-content:space-between;font-size:0.95rem;"><strong>Estimated Total</strong><strong class="font-mono-num" style="color:var(--sc-forest);">₹' + totalFee + '</strong></div>' +
      '</div>' +
      '<p class="sc-text-muted" style="font-size:0.75rem;line-height:1.5;">You will receive a unique Booking ID (e.g. SC-2026-xxxx) and Sample Code immediately after submission for live status tracking.</p>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderBookingConfirmationPage() {
    const appt = appState.bookingConfirmation || store.appointments[store.appointments.length - 1];
    if (!appt) {
      return '<div class="sc-container-sm sc-page-pad"><div class="sc-card" style="padding:2rem;text-align:center;"><p class="sc-text-muted">No recent booking found.</p><button type="button" class="sc-btn sc-btn-primary" style="margin-top:1rem;" data-nav="book">Book a Soil Test</button></div></div>';
    }
    return (
      '<div class="sc-container-sm sc-page-pad">' +
      '<div class="sc-card-lg" style="padding:2rem;display:flex;flex-direction:column;gap:1.25rem;">' +
      '<div style="display:flex;align-items:center;gap:0.85rem;">' +
      '<span style="width:48px;height:48px;border-radius:12px;background:rgba(36,107,69,0.12);color:var(--sc-forest);display:inline-flex;align-items:center;justify-content:center;">' + icon('checkCircle', 28) + '</span>' +
      '<div><h1 class="sc-h1" style="font-size:1.6rem;">Soil Test Appointment Confirmed</h1><p class="sc-text-muted" style="font-size:0.875rem;">Save your Booking ID and Sample Code below to track lab processing.</p></div>' +
      '</div>' +
      (appt.syncMessage ? '<div class="sc-alert ' + (appt.syncOk ? 'sc-alert-success' : 'sc-alert-warn') + '">' + escapeHtml(appt.syncMessage) + '</div>' : '') +
      '<div class="sc-grid-2 sc-bg-cream" style="padding:1.15rem;border-radius:0.85rem;border:1px solid var(--sc-border);gap:0.85rem;font-size:0.875rem;">' +
      '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">BOOKING ID</span><strong class="font-mono-num" style="font-size:1.1rem;color:var(--sc-forest);">' + escapeHtml(appt.bookingCode) + '</strong></div>' +
      '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">SAMPLE CODE</span><strong class="font-mono-num" style="font-size:1.1rem;">' + escapeHtml(appt.sampleCode) + '</strong></div>' +
      '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">LABORATORY</span><strong>' + escapeHtml(appt.labName) + '</strong></div>' +
      '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">TEST SERVICE</span><strong>' + escapeHtml(appt.serviceName) + '</strong></div>' +
      '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">DATE &amp; SLOT</span><strong class="font-mono-num">' + escapeHtml(appt.appointmentDate + ' · ' + appt.timeSlot) + '</strong></div>' +
      '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">TOTAL FEE</span><strong class="font-mono-num">₹' + escapeHtml(appt.priceInr) + '</strong></div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;">' +
      '<button type="button" class="sc-btn sc-btn-primary" data-nav="track" data-code="' + escapeHtml(appt.bookingCode) + '">Track Sample Live</button>' +
      '<button type="button" class="sc-btn sc-btn-outline" data-nav="labs">Browse More Labs</button>' +
      '<button type="button" class="sc-btn sc-btn-outline" data-nav="home">Return Home</button>' +
      '</div>' +
      '</div>' +
      '</div>'
const report = store.reports.find((r) => r.reportCode === code);    );
  }

  function renderTrackSamplePage() {
    const res = appState.trackResult;
    const activeIdx = res ? TRACK_STAGES.findIndex((s) => s.key === res.status) : -1;
    const quickIds = ['SC-2026-1041', 'SC-2026-1042', 'SC-2026-1043'];

    return (
      '<div class="sc-container-sm sc-page-pad">' +
      '<div>' +
      '<h1 class="sc-h1">Track Soil Sample Status</h1>' +
      '<p class="sc-text-muted" style="margin-top:0.35rem;">Enter your Booking ID (e.g. SC-2026-1042) or Sample Code (e.g. SMP-2026-4092) to inspect live lab progress.</p>' +
      '</div>' +

      '<div class="sc-card" style="padding:1.25rem;display:flex;flex-direction:column;gap:0.9rem;">' +
      '<form id="track-form" style="display:flex;flex-wrap:wrap;gap:0.75rem;">' +
      '<input id="track-input" class="sc-input font-mono-num" style="flex:1;min-width:220px;" value="' + escapeHtml(appState.trackCode) + '" placeholder="Enter Booking ID or Sample Code..." />' +
      '<button type="submit" class="sc-btn sc-btn-primary" ' + (appState.trackLoading ? 'disabled' : '') + '>' + icon('search', 16) + '<span>' + (appState.trackLoading ? 'Checking...' : 'Track Status') + '</span></button>' +
      '</form>' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;font-size:0.75rem;">' +
      '<span class="sc-text-subtle">Try Demo IDs:</span>' +
      quickIds.map((id) => '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm font-mono-num" data-action="quick-track" data-code="' + id + '">' + id + '</button>').join('') +
      '</div>' +
      '</div>' +

      (appState.trackError ? '<div class="sc-alert sc-alert-error">' + escapeHtml(appState.trackError) + '</div>' : '') +

      (res
        ? '<div class="sc-card-lg" style="padding:1.5rem;display:flex;flex-direction:column;gap:1.25rem;">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;padding-bottom:1rem;border-bottom:1px solid var(--sc-border);">' +
          '<div><p class="font-mono-num" style="font-weight:700;font-size:1.1rem;color:var(--sc-forest);">' + escapeHtml(res.bookingCode + ' · ' + res.sampleCode) + '</p>' +
          '<p class="sc-text-muted" style="font-size:0.85rem;margin-top:0.2rem;">' + escapeHtml(res.farmerName + ' — ' + res.serviceName + ' at ' + res.labName) + '</p></div>' +
          statusPillHtml(res.status) +
          '</div>' +
          (res.status === 'rejected' || res.status === 'cancelled'
            ? '<div class="sc-alert sc-alert-error">' + icon('xCircle', 18) + '<div><strong>Booking ' + escapeHtml(res.status) + '</strong><div>' + escapeHtml(res.rejectionReason || 'Contact laboratory desk for further information.') + '</div></div></div>'
            : '<div style="display:flex;flex-direction:column;gap:0.85rem;">' +
              TRACK_STAGES.map((st, idx) => {
                const done = activeIdx >= idx;
                const current = activeIdx === idx;
                return (
                  '<div style="display:flex;align-items:flex-start;gap:0.85rem;opacity:' + (done ? '1' : '0.45') + ';">' +
                  '<span style="width:26px;height:26px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px;background:' +
                  (done ? 'var(--sc-forest)' : 'var(--sc-cream)') + ';color:' + (done ? '#fff' : 'var(--sc-text)') + ';border:1px solid var(--sc-border-strong);">' +
                  (done ? icon('checkCircle', 15) : '<span class="font-mono-num" style="font-size:0.7rem;">' + (idx + 1) + '</span>') +
                  '</span>' +
                  '<div><div style="font-size:0.9rem;font-weight:' + (current ? '700' : '600') + ';color:' + (current ? 'var(--sc-forest)' : 'var(--sc-text)') + ';">' + escapeHtml(st.label) + '</div>' +
                  '<div class="sc-text-muted" style="font-size:0.78rem;">' + escapeHtml(st.desc) + '</div></div>' +
                  '</div>'
                );
              }).join('') +
              '</div>') +
          '<div class="sc-bg-cream" style="padding:0.9rem;border-radius:0.75rem;font-size:0.8rem;display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.75rem;">' +
          '<div><strong>Lab Remarks:</strong> ' + escapeHtml(res.sampleNotes || res.instructions || 'In standard processing queue.') + '</div>' +
          (res.reportCode
            ? '<button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-nav="health-card" data-code="' + escapeHtml(res.reportCode) + '">Open Soil Health Card (' + escapeHtml(res.reportCode) + ')</button>'
            : '') +
          '</div>' +
          '</div>'
        : '') +
      '</div>'
    );
  }

  function renderMyReportsPage() {
    const q = appState.reportSearch.trim().toLowerCase();
    const d = appState.reportDate;
    const reports = store.reports.filter((r) => {
      if (d && r.testingDate !== d) return false;
      if (q) {
        const hay = [r.reportCode, r.farmerName, r.farmLocation, r.cropTested, r.labName].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return (
      '<div class="sc-container-md sc-page-pad">' +
      '<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem;">' +
      '<div><h1 class="sc-h1">My Soil Reports &amp; Health Cards</h1><p class="sc-text-muted" style="margin-top:0.35rem;">Inspect verified laboratory readings, download QR Digital Soil Health Cards, or consult the AI Soil Assistant.</p></div>' +
      '<button type="button" class="sc-btn sc-btn-primary" data-nav="ai-assistant">' + icon('sparkles', 16) + '<span>Ask AI Soil Assistant</span></button>' +
      '</div>' +

      '<div class="sc-card" style="padding:1.1rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.9rem;">' +
      '<div><label class="sc-label">Search Reports</label><input id="rep-search" class="sc-input" value="' + escapeHtml(appState.reportSearch) + '" placeholder="Report ID, crop, location..." /></div>' +
      '<div><label class="sc-label">Filter by Testing Date</label><input id="rep-date" type="date" class="sc-input font-mono-num" value="' + escapeHtml(appState.reportDate) + '" /></div>' +
      '</div>' +

      '<div style="display:flex;flex-direction:column;gap:1rem;">' +
      (reports.length === 0
        ? '<div class="sc-card" style="padding:2rem;text-align:center;"><p class="sc-text-muted">No verified soil reports match your filter.</p></div>'
        : reports
            .map(
              (r) =>
                '<div class="sc-card" style="padding:1.25rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">' +
                '<div style="display:flex;flex-direction:column;gap:0.35rem;">' +
                '<div style="display:flex;align-items:center;gap:0.65rem;">' +
                '<span class="font-mono-num" style="font-weight:700;color:var(--sc-forest);">' + escapeHtml(r.reportCode) + '</span>' +
                '<span class="sc-status-pill is-good">Verified</span>' +
                '</div>' +
                '<h3 style="font-size:1.05rem;font-weight:700;">' + escapeHtml(r.farmerName + ' — ' + r.cropTested) + '</h3>' +
                '<p class="sc-text-muted" style="font-size:0.82rem;">' + escapeHtml(r.labName + ' · Tested ' + r.testingDate + ' · pH ' + r.phLevel + ', N ' + r.nitrogenKgHa + ', P ' + r.phosphorusKgHa + ', K ' + r.potassiumKgHa) + '</p>' +
                '</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:0.55rem;">' +
                '<button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-nav="health-card" data-code="' + escapeHtml(r.reportCode) + '">' + icon('qr', 15) + '<span>View Health Card</span></button>' +
                '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-nav="ai-assistant" data-report-code="' + escapeHtml(r.reportCode) + '">' + icon('sparkles', 15) + '<span>Explain with AI</span></button>' +
                '</div>' +
                '</div>'
            )
            .join('')) +
      '</div>' +
      '</div>'
    );
  }

  function renderHealthCardPage() {
    const code = appState.params.code || appState.selectedReportCode || 'RPT-2026-8801';
    const report = store.reports.find((r) => r.reportCode === code)
    if (!report) {
      return '<div class="sc-container-sm sc-page-pad"><div class="sc-card" style="padding:2rem;">No reports available yet.</div></div>';
    }
    const verifyUrl = window.location.origin + window.location.pathname + '?page=health-card&code=' + encodeURIComponent(report.reportCode);
    const qrSvg = generateQrSvg(verifyUrl, 136);

    const bars = [
      { label: 'Soil pH', val: report.phLevel, unit: '', metric: classifySoilMetric('ph', report.phLevel) },
      { label: 'Electrical Conductivity (EC)', val: report.ecDsM, unit: 'dS/m', metric: classifySoilMetric('ec', report.ecDsM) },
      { label: 'Available Nitrogen (N)', val: report.nitrogenKgHa, unit: 'kg/ha', metric: classifySoilMetric('n', report.nitrogenKgHa) },
      { label: 'Available Phosphorus (P)', val: report.phosphorusKgHa, unit: 'kg/ha', metric: classifySoilMetric('p', report.phosphorusKgHa) },
      { label: 'Available Potassium (K)', val: report.potassiumKgHa, unit: 'kg/ha', metric: classifySoilMetric('k', report.potassiumKgHa) },
      { label: 'Organic Carbon (OC)', val: report.organicCarbonPct, unit: '%', metric: classifySoilMetric('oc', report.organicCarbonPct) },
    ];

    return (
      '<div class="sc-container-md sc-page-pad">' +
      '<div class="no-print" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">' +
      '<button type="button" class="sc-link-btn" data-nav="my-reports">' + icon('arrowLeft', 16) + '<span>Back to My Reports</span></button>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.65rem;">' +
      '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-nav="ai-assistant" data-report-code="' + escapeHtml(report.reportCode) + '">' + icon('sparkles', 15) + '<span>Ask AI About This Report</span></button>' +
      '<button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-action="print-card">' + icon('printer', 15) + '<span>Print / Save PDF Card</span></button>' +
      '</div>' +
      '</div>' +

      '<article class="sc-card-lg print-only-card" style="overflow:hidden;">' +
      '<div style="background:var(--sc-forest);color:#fff;padding:1.5rem 2rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;">' +
      '<div>' +
      '<div style="font-size:0.75rem;color:var(--sc-gold);font-weight:700;letter-spacing:0.06em;">DIGITAL SOIL HEALTH CARD</div>' +
      '<h1 style="font-size:1.55rem;font-weight:800;margin-top:0.2rem;">' + escapeHtml(report.farmerName) + '</h1>' +
      '<p style="font-size:0.82rem;opacity:0.88;margin-top:0.2rem;">' + escapeHtml(report.farmLocation + ' · Crop: ' + report.cropTested) + '</p>' +
      '</div>' +
      '<div style="text-align:right;">' +
      '<div class="font-mono-num" style="font-size:1.15rem;font-weight:700;">' + escapeHtml(report.reportCode) + '</div>' +
      '<div style="font-size:0.75rem;opacity:0.85;">Tested: ' + escapeHtml(report.testingDate) + '</div>' +
      '</div>' +
      '</div>' +

      '<div style="padding:1.75rem 2rem;display:flex;flex-direction:column;gap:1.5rem;">' +
      '<div class="sc-grid-workspace sc-grid-workspace-8-4">' +
      '<div style="display:flex;flex-direction:column;gap:0.9rem;">' +
      '<h2 style="font-size:1rem;font-weight:700;">Primary Soil Fertility Parameters</h2>' +
      bars
        .map(
          (b) =>
            '<div>' +
            '<div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:0.25rem;">' +
            '<span style="font-weight:600;">' + escapeHtml(b.label) + '</span>' +
            '<span class="font-mono-num" style="font-weight:700;color:' + b.metric.color + ';">' + escapeHtml(b.val + (b.unit ? ' ' + b.unit : '')) + ' · ' + escapeHtml(b.metric.label) + '</span>' +
            '</div>' +
            '<div class="sc-progress-track"><div class="sc-progress-fill" style="width:' + Math.round(b.metric.pct) + '%;background:' + b.metric.color + ';"></div></div>' +
            '</div>'
        )
        .join('') +
      '</div>' +

      '<div class="sc-bg-cream" style="padding:1.25rem;border-radius:0.85rem;border:1px solid var(--sc-border);display:flex;flex-direction:column;align-items:center;text-align:center;gap:0.65rem;">' +
      '<div style="background:#fff;padding:0.5rem;border-radius:0.65rem;border:1px solid var(--sc-border);">' + qrSvg + '</div>' +
      '<div style="font-size:0.75rem;font-weight:700;">Scan QR to Verify Card</div>' +
      '<div class="sc-text-muted" style="font-size:0.72rem;">' + escapeHtml(report.labName + ' (' + report.labAccreditation + ')') + '</div>' +
      '</div>' +
      '</div>' +

      '<div class="sc-grid-4" style="gap:0.85rem;">' +
      '<div class="sc-bg-cream" style="padding:0.85rem;border-radius:0.7rem;"><div class="sc-text-subtle" style="font-size:0.72rem;">Zinc (Zn)</div><div class="font-mono-num" style="font-size:1.05rem;font-weight:700;">' + report.zincPpm + ' ppm</div></div>' +
      '<div class="sc-bg-cream" style="padding:0.85rem;border-radius:0.7rem;"><div class="sc-text-subtle" style="font-size:0.72rem;">Boron (B)</div><div class="font-mono-num" style="font-size:1.05rem;font-weight:700;">' + report.boronPpm + ' ppm</div></div>' +
      '<div class="sc-bg-cream" style="padding:0.85rem;border-radius:0.7rem;"><div class="sc-text-subtle" style="font-size:0.72rem;">Iron (Fe)</div><div class="font-mono-num" style="font-size:1.05rem;font-weight:700;">' + report.ironPpm + ' ppm</div></div>' +
      '<div class="sc-bg-cream" style="padding:0.85rem;border-radius:0.7rem;"><div class="sc-text-subtle" style="font-size:0.72rem;">Sulphur (S)</div><div class="font-mono-num" style="font-size:1.05rem;font-weight:700;">' + report.sulphurPpm + ' ppm</div></div>' +
      '</div>' +

      '<div class="sc-grid-2" style="gap:1rem;">' +
      '<div class="sc-card" style="padding:1rem;"><h3 style="font-size:0.9rem;font-weight:700;margin-bottom:0.4rem;">Laboratory Observations</h3><p class="sc-text-muted" style="font-size:0.84rem;line-height:1.55;">' + escapeHtml(report.observations) + '</p></div>' +
      '<div class="sc-card" style="padding:1rem;"><h3 style="font-size:0.9rem;font-weight:700;margin-bottom:0.4rem;">Agronomist Recommendations</h3><p class="sc-text-muted" style="font-size:0.84rem;line-height:1.55;">' + escapeHtml(report.recommendations) + '</p><p style="font-size:0.82rem;font-weight:700;color:var(--sc-forest);margin-top:0.5rem;">Suggested Crops: ' + escapeHtml(report.recommendedCrops) + '</p></div>' +
      '</div>' +
      '<div style="font-size:0.75rem;color:var(--sc-subtle);display:flex;flex-wrap:wrap;justify-content:space-between;border-top:1px solid var(--sc-border);padding-top:0.85rem;">' +
      '<span>Verified by: ' + escapeHtml(report.enteredByLabAdmin) + '</span>' +
      '<span>Lab Helpline: ' + escapeHtml(report.labPhone) + '</span>' +
      '</div>' +
      '</div>' +
      '</article>' +
      '</div>'
    );
  }

  function renderAIAssistantPage() {
    const report = store.reports.find((r) => r.reportCode === code);
    const lang = getLang();
    if (appState.aiMessages.length === 0) {
      appState.aiMessages.push({
        role: 'assistant',
        text:
          lang === 'kn'
            ? 'ನಮಸ್ಕಾರ! ನಾನು ಸಾಯಿಲ್‌ಕೇರ್ AI ಮಣ್ಣು ಸಹಾಯಕ. ನಿಮ್ಮ ದೃಢೀಕರಿಸಿದ ಮಣ್ಣು ಆರೋಗ್ಯ ವರದಿ (' + (report ? report.reportCode : 'N/A') + ') ಆಧರಿಸಿ ಮಣ್ಣಿನ ಫಲವತ್ತತೆ, ಗೊಬ್ಬರ ಸಮತೋಲನ ಮತ್ತು ಮುಂದಿನ ಬೆಳೆಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ.'
            : 'Namaskara! I am the SoilCare AI Assistant. Ask me to explain your verified soil test readings (' + (report ? report.reportCode : 'N/A') + '), nutrient gaps, or recommended next crops in English or Kannada.',
      });
    }

    const prompts = [
      'Summarize my Soil Health Card readings',
      'What fertilizer adjustments do I need?',
      'Which crops grow best in this soil?',
      'How can I improve Organic Carbon & Zinc?',
    ];

    return (
      '<div class="sc-container-md sc-page-pad">' +
      '<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem;">' +
      '<div><h1 class="sc-h1">' + escapeHtml(t('aiAssistantTitle')) + '</h1><p class="sc-text-muted" style="margin-top:0.3rem;">Grounded strictly in your verified SoilCare lab readings—never invents numbers.</p></div>' +
      '<div class="sc-lang-toggle">' +
      '<button type="button" class="sc-lang-btn ' + (lang === 'en' ? 'is-active' : '') + '" data-action="set-lang" data-lang="en">English</button>' +
      '<button type="button" class="sc-lang-btn ' + (lang === 'kn' ? 'is-active' : '') + '" data-action="set-lang" data-lang="kn">ಕನ್ನಡ</button>' +
      '</div>' +
      '</div>' +

      '<div class="sc-grid-workspace sc-grid-workspace-4-8">' +
      '<div class="sc-card" style="padding:1.25rem;display:flex;flex-direction:column;gap:1rem;">' +
      '<div><label class="sc-label">Attached Soil Report</label><select id="ai-report-select" class="sc-select font-mono-num">' +
      store.reports.map((r) => '<option value="' + escapeHtml(r.reportCode) + '" ' + (report && r.reportCode === report.reportCode ? 'selected' : '') + '>' + escapeHtml(r.reportCode + ' — ' + r.farmerName) + '</option>').join('') +
      '</select></div>' +
      (report
        ? '<div class="sc-bg-cream" style="padding:0.9rem;border-radius:0.75rem;font-size:0.78rem;display:flex;flex-direction:column;gap:0.35rem;">' +
          '<div><strong>Crop:</strong> ' + escapeHtml(report.cropTested) + '</div>' +
          '<div class="font-mono-num"><strong>pH:</strong> ' + report.phLevel + ' | <strong>EC:</strong> ' + report.ecDsM + '</div>' +
          '<div class="font-mono-num"><strong>N/P/K:</strong> ' + report.nitrogenKgHa + ' / ' + report.phosphorusKgHa + ' / ' + report.potassiumKgHa + '</div>' +
          '<div class="font-mono-num"><strong>OC:</strong> ' + report.organicCarbonPct + '% | <strong>Zn:</strong> ' + report.zincPpm + ' ppm</div>' +
          '</div>'
        : '') +
      '<div><div class="sc-label">Quick Questions</div><div style="display:flex;flex-direction:column;gap:0.45rem;">' +
      prompts.map((p) => '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" style="justify-content:flex-start;text-align:left;white-space:normal;" data-action="ai-quick" data-prompt="' + escapeHtml(p) + '">' + escapeHtml(p) + '</button>').join('') +
      '</div></div>' +
      '</div>' +

      '<div class="sc-card-lg sc-chat-card">' +
      '<div id="ai-chat-feed" class="sc-chat-messages">' +
      appState.aiMessages
        .map(
          (m) =>
            '<div class="sc-chat-bubble ' + (m.role === 'user' ? 'is-user' : 'is-assistant') + '">' + escapeHtml(m.text) + '</div>'
        )
        .join('') +
      '</div>' +
      '<form id="ai-chat-form" style="padding:0.9rem;border-top:1px solid var(--sc-border);display:flex;gap:0.65rem;">' +
      '<input id="ai-chat-input" class="sc-input" placeholder="' + (lang === 'kn' ? 'ನಿಮ್ಮ ಮಣ್ಣು ವರದಿಯ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ...' : 'Ask about pH, fertilizer timing, or crop suitability...') + '" required />' +
      '<button type="submit" class="sc-btn sc-btn-primary">' + icon('send', 16) + '</button>' +
      '</form>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  /* ========================================================================
   * 11. Auth & Role-Based Workspaces (Farmer / Lab Admin / Super Admin)
   * ======================================================================== */
  function renderAuthPage() {
    const isReg = appState.authMode === 'register';
    return (
      '<div class="sc-container-sm sc-page-pad">' +
      '<div class="sc-grid-split" style="align-items:start;">' +
      '<div class="sc-card-lg" style="padding:1.75rem;display:flex;flex-direction:column;gap:1.15rem;">' +
      '<div style="display:flex;gap:0.5rem;">' +
      '<button type="button" class="sc-btn ' + (!isReg ? 'sc-btn-primary' : 'sc-btn-outline') + ' sc-btn-sm" data-action="set-auth-mode" data-mode="login">Sign In</button>' +
      '<button type="button" class="sc-btn ' + (isReg ? 'sc-btn-primary' : 'sc-btn-outline') + ' sc-btn-sm" data-action="set-auth-mode" data-mode="register">Create Account</button>' +
      '</div>' +
      '<h1 class="sc-h1" style="font-size:1.5rem;">' + (isReg ? 'Register with SoilCare' : 'Sign In to Your SoilCare Account') + '</h1>' +
      (appState.authError ? '<div class="sc-alert sc-alert-error">' + escapeHtml(appState.authError) + '</div>' : '') +
      '<form id="auth-form" style="display:flex;flex-direction:column;gap:0.85rem;">' +
      (isReg
        ? '<div><label class="sc-label">Account Role *</label><select id="auth-role" name="role" class="sc-select">' +
          '<option value="farmer" ' + (appState.authRole === 'farmer' ? 'selected' : '') + '>Farmer</option>' +
          '<option value="lab_admin" ' + (appState.authRole === 'lab_admin' ? 'selected' : '') + '>Laboratory Administrator</option>' +
          '</select></div>' +
          '<div><label class="sc-label">Full Name *</label><input name="fullName" class="sc-input" required placeholder="Your full name" /></div>' +
          '<div><label class="sc-label">Phone Number *</label><input name="phone" class="sc-input" required placeholder="+91 98450 00000" /></div>'
        : '') +
      '<div><label class="sc-label">Email Address *</label><input type="email" name="email" class="sc-input" required placeholder="name@example.com" /></div>' +
      '<div><label class="sc-label">Password *</label><input type="password" name="password" class="sc-input" required placeholder="Enter password" /></div>' +
      (isReg && appState.authRole === 'lab_admin'
        ? '<div><label class="sc-label">Laboratory Name *</label><input name="labName" class="sc-input" required placeholder="e.g. Sahyadri Soil Clinic" /></div>' +
          '<div><label class="sc-label">City / District *</label><input name="labCity" class="sc-input" required placeholder="e.g. Shivamogga" /></div>'
        : '') +
      '<button type="submit" class="sc-btn sc-btn-primary sc-btn-block">' + (isReg ? 'Create Account' : 'Sign In') + '</button>' +
      '</form>' +
      '</div>' +

      '<div class="sc-card-lg" style="padding:1.75rem;display:flex;flex-direction:column;gap:1rem;">' +
      '<h2 style="font-size:1.15rem;font-weight:700;">One-Click Demo Role Access</h2>' +
      '<p class="sc-text-muted" style="font-size:0.85rem;">Test the complete Farmer, Laboratory Admin, and Super Admin dashboards instantly with seeded demo data.</p>' +
      '<button type="button" class="sc-btn sc-btn-soft sc-btn-block" style="justify-content:space-between;" data-action="demo-login" data-uid="demo-farmer-001"><span>1. Demo Farmer (Ramesh Gowda)</span><span>→</span></button>' +
      '<button type="button" class="sc-btn sc-btn-soft sc-btn-block" style="justify-content:space-between;" data-action="demo-login" data-uid="demo-lab-admin-001"><span>2. Demo Lab Admin (Dr. Ananya)</span><span>→</span></button>' +
      '<button type="button" class="sc-btn sc-btn-gold sc-btn-block" style="justify-content:space-between;" data-action="demo-login" data-uid="demo-super-admin-001"><span>3. Super Admin Portal (Kavitha Rao)</span><span>→</span></button>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderFarmerSidebar(activePage, user) {
    const items = [
      { key: 'farmer-dashboard', ic: 'user', label: 'Overview' },
      { key: 'my-appointments', ic: 'calendar', label: 'My Appointments' },
      { key: 'my-reports', ic: 'fileText', label: 'Soil Reports' },
      { key: 'ai-assistant', ic: 'sparkles', label: 'AI Soil Assistant' },
      { key: 'farmer-profile', ic: 'mapPin', label: 'Farm Profile' },
    ];
    return (
      '<aside class="sc-card sc-sidebar">' +
      '<div><div style="font-weight:700;font-size:1rem;">' + escapeHtml(user.fullName) + '</div><div class="sc-text-muted" style="font-size:0.78rem;">' + escapeHtml((user.village || 'Farmer') + (user.district ? ', ' + user.district : '')) + '</div></div>' +
      '<nav class="sc-side-nav">' +
      items.map((it) => '<button type="button" class="sc-side-btn ' + (activePage === it.key ? 'is-active' : '') + '" data-nav="' + it.key + '">' + icon(it.ic, 16) + '<span>' + it.label + '</span></button>').join('') +
      '<button type="button" class="sc-side-btn" style="color:#b91c1c;margin-top:0.5rem;" data-action="logout">' + icon('logOut', 16) + '<span>Sign Out</span></button>' +
      '</nav></aside>'
    );
  }

  function renderFarmerWorkspace() {
    const user = getCurrentUser();
    if (!user) return renderAuthPage();
    const page = appState.page;
    const appts = store.appointments.filter((a) => !a.userUid || a.userUid === user.uid || a.farmerName.includes(user.fullName.split(' ')[0]));
    const reports = store.reports.filter((r) => !r.farmerUserUid || r.farmerUserUid === user.uid);
    const notifs = store.notifications.filter((n) => n.userUid === user.uid);

    let mainHtml = '';
    if (page === 'farmer-dashboard') {
      mainHtml =
        '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
        '<div class="sc-grid-3" style="gap:1rem;">' +
        '<div class="sc-card" style="padding:1.25rem;"><div class="sc-text-muted" style="font-size:0.78rem;">Total Bookings</div><div class="font-mono-num" style="font-size:1.75rem;font-weight:700;margin-top:0.25rem;">' + appts.length + '</div></div>' +
        '<div class="sc-card" style="padding:1.25rem;"><div class="sc-text-muted" style="font-size:0.78rem;">Active Samples</div><div class="font-mono-num" style="font-size:1.75rem;font-weight:700;color:var(--sc-forest);margin-top:0.25rem;">' + appts.filter((a) => a.status !== 'completed' && a.status !== 'cancelled').length + '</div></div>' +
        '<div class="sc-card" style="padding:1.25rem;"><div class="sc-text-muted" style="font-size:0.78rem;">Verified Reports</div><div class="font-mono-num" style="font-size:1.75rem;font-weight:700;margin-top:0.25rem;">' + reports.length + '</div></div>' +
        '</div>' +
        '<div class="sc-card" style="padding:1.25rem;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;"><h2 style="font-size:1.05rem;font-weight:700;">Recent Notifications</h2>' + icon('bell', 18) + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:0.65rem;">' +
        notifs
          .map(
            (n) =>
              '<div class="sc-bg-cream" style="padding:0.85rem;border-radius:0.75rem;display:flex;justify-content:space-between;gap:0.75rem;">' +
              '<div><div style="font-size:0.875rem;font-weight:700;">' + escapeHtml(n.title) + '</div><div class="sc-text-muted" style="font-size:0.8rem;">' + escapeHtml(n.message) + '</div></div>' +
              (!n.isRead ? '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="mark-notif-read" data-id="' + n.id + '">Mark Read</button>' : '<span class="sc-text-subtle" style="font-size:0.72rem;">Read</span>') +
              '</div>'
          )
          .join('') +
        '</div></div>' +
        '<div class="sc-card sc-table-wrap" style="padding:1.25rem;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem;"><h2 style="font-size:1.05rem;font-weight:700;">Recent Soil Test History</h2><button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-nav="book">Book New Test</button></div>' +
        '<table class="sc-table"><thead><tr><th>Booking</th><th>Lab &amp; Service</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
        appts
          .slice(0, 5)
          .map(
            (a) =>
              '<tr><td class="font-mono-num" style="font-weight:700;">' + escapeHtml(a.bookingCode) + '</td>' +
              '<td><div>' + escapeHtml(a.labName) + '</div><div class="sc-text-muted" style="font-size:0.75rem;">' + escapeHtml(a.serviceName) + '</div></td>' +
              '<td class="font-mono-num">' + escapeHtml(a.appointmentDate) + '</td>' +
              '<td>' + statusPillHtml(a.status) + '</td>' +
              '<td><button type="button" class="sc-link-btn" style="font-size:0.78rem;" data-nav="track" data-code="' + escapeHtml(a.bookingCode) + '">Track</button></td></tr>'
          )
          .join('') +
        '</tbody></table></div></div>';
    } else if (page === 'my-appointments') {
      mainHtml =
        '<div class="sc-card sc-table-wrap" style="padding:1.25rem;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1rem;"><h1 class="sc-h1" style="font-size:1.4rem;">My Soil Test Appointments</h1><button type="button" class="sc-btn sc-btn-primary sc-btn-sm" data-nav="book">+ Book Appointment</button></div>' +
        '<table class="sc-table"><thead><tr><th>Booking / Sample</th><th>Laboratory &amp; Service</th><th>Slot</th><th>Fee</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
        appts
          .map(
            (a) =>
              '<tr><td class="font-mono-num"><strong>' + escapeHtml(a.bookingCode) + '</strong><div class="sc-text-muted" style="font-size:0.75rem;">' + escapeHtml(a.sampleCode) + '</div></td>' +
              '<td><div>' + escapeHtml(a.labName) + '</div><div class="sc-text-muted" style="font-size:0.75rem;">' + escapeHtml(a.serviceName) + '</div></td>' +
              '<td class="font-mono-num">' + escapeHtml(a.appointmentDate) + '<div class="sc-text-muted" style="font-size:0.72rem;">' + escapeHtml(a.timeSlot) + '</div></td>' +
              '<td class="font-mono-num">₹' + escapeHtml(a.priceInr) + '</td>' +
              '<td>' + statusPillHtml(a.status) + '</td>' +
              '<td style="display:flex;gap:0.4rem;">' +
              '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-nav="track" data-code="' + escapeHtml(a.bookingCode) + '">Track</button>' +
              (a.status === 'requested' || a.status === 'confirmed'
                ? '<button type="button" class="sc-btn sc-btn-danger-soft sc-btn-sm" data-action="farmer-cancel-appt" data-code="' + escapeHtml(a.bookingCode) + '">Cancel</button>'
                : '') +
              '</td></tr>'
          )
          .join('') +
        '</tbody></table></div>';
    } else {
      mainHtml =
        '<div class="sc-card-lg" style="padding:1.5rem;">' +
        '<h1 class="sc-h1" style="font-size:1.4rem;margin-bottom:1rem;">Farm &amp; Farmer Profile</h1>' +
        '<form id="farmer-profile-form" style="display:flex;flex-direction:column;gap:0.9rem;">' +
        '<div class="sc-grid-2" style="gap:0.9rem;">' +
        '<div><label class="sc-label">Full Name</label><input name="fullName" class="sc-input" value="' + escapeHtml(user.fullName || '') + '" required /></div>' +
        '<div><label class="sc-label">Phone</label><input name="phone" class="sc-input" value="' + escapeHtml(user.phone || '') + '" required /></div>' +
        '<div><label class="sc-label">Village</label><input name="village" class="sc-input" value="' + escapeHtml(user.village || '') + '" /></div>' +
        '<div><label class="sc-label">District</label><input name="district" class="sc-input" value="' + escapeHtml(user.district || '') + '" /></div>' +
        '<div><label class="sc-label">Land Area (Acres)</label><input name="landAreaAcres" type="number" step="0.1" class="sc-input font-mono-num" value="' + escapeHtml(user.landAreaAcres || '') + '" /></div>' +
        '<div><label class="sc-label">Primary Crops</label><input name="primaryCrops" class="sc-input" value="' + escapeHtml(user.primaryCrops || '') + '" /></div>' +
        '</div>' +
        '<div><label class="sc-label">Farm Survey / Address</label><input name="farmLocation" class="sc-input" value="' + escapeHtml(user.farmLocation || '') + '" /></div>' +
        '<div><button type="submit" class="sc-btn sc-btn-primary">Save Farm Profile</button></div>' +
        '</form></div>';
    }

    return '<div class="sc-container sc-page-pad"><div class="sc-grid-workspace sc-grid-workspace-3-9">' + renderFarmerSidebar(page, user) + mainHtml + '</div></div>';
  }

  function renderLabAdminWorkspace() {
    const user = getCurrentUser();
    if (!user || (user.role !== 'lab_admin' && user.role !== 'super_admin')) return renderAuthPage();
    const lab = store.labs.find((l) => l.ownerUid === user.uid) || store.labs[0];
    const labSvcs = store.services.filter((s) => Number(s.labId) === Number(lab.id));
    const labAppts = store.appointments.filter((a) => Number(a.labId) === Number(lab.id));
    const labSlots = store.slots.filter((s) => Number(s.labId) === Number(lab.id)).slice(0, 12);
    const page = appState.page;

    const side =
      '<aside class="sc-card sc-sidebar">' +
      '<div><div style="font-weight:700;font-size:0.95rem;">' + escapeHtml(lab.name) + '</div><div class="sc-text-muted" style="font-size:0.75rem;">' + escapeHtml(user.fullName) + '</div></div>' +
      '<nav class="sc-side-nav">' +
      '<button type="button" class="sc-side-btn ' + (page === 'lab-dashboard' ? 'is-active' : '') + '" data-nav="lab-dashboard">' + icon('building', 16) + '<span>Lab Overview</span></button>' +
      '<button type="button" class="sc-side-btn ' + (page === 'lab-appointments' ? 'is-active' : '') + '" data-nav="lab-appointments">' + icon('calendar', 16) + '<span>Appointments (' + labAppts.length + ')</span></button>' +
      '<button type="button" class="sc-side-btn ' + (page === 'lab-services' ? 'is-active' : '') + '" data-nav="lab-services">' + icon('flask', 16) + '<span>Services &amp; Slots</span></button>' +
      '<button type="button" class="sc-side-btn ' + (page === 'lab-upload-report' ? 'is-active' : '') + '" data-nav="lab-upload-report">' + icon('fileText', 16) + '<span>Upload Soil Report</span></button>' +
      '<button type="button" class="sc-side-btn" style="color:#b91c1c;margin-top:0.5rem;" data-action="logout">' + icon('logOut', 16) + '<span>Sign Out</span></button>' +
      '</nav></aside>';

    let body = '';
    if (page === 'lab-dashboard') {
      body =
        '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
        '<div class="sc-grid-3" style="gap:1rem;">' +
        '<div class="sc-card" style="padding:1.25rem;"><div class="sc-text-muted" style="font-size:0.78rem;">Lab Appointments</div><div class="font-mono-num" style="font-size:1.75rem;font-weight:700;">' + labAppts.length + '</div></div>' +
        '<div class="sc-card" style="padding:1.25rem;"><div class="sc-text-muted" style="font-size:0.78rem;">Pending / In Lab</div><div class="font-mono-num" style="font-size:1.75rem;font-weight:700;color:var(--sc-forest);">' + labAppts.filter((a) => a.status !== 'completed' && a.status !== 'cancelled').length + '</div></div>' +
        '<div class="sc-card" style="padding:1.25rem;"><div class="sc-text-muted" style="font-size:0.78rem;">Active Services</div><div class="font-mono-num" style="font-size:1.75rem;font-weight:700;">' + labSvcs.length + '</div></div>' +
        '</div>' +
        '<div class="sc-card" style="padding:1.25rem;">' +
        '<h2 style="font-size:1.05rem;font-weight:700;margin-bottom:0.75rem;">Quick Lab Workflow</h2>' +
        '<p class="sc-text-muted" style="font-size:0.875rem;margin-bottom:1rem;">Confirm farmer bookings, advance soil sample tracking milestones, manage prices/slots, and publish QR Soil Health Cards.</p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;">' +
        '<button type="button" class="sc-btn sc-btn-primary btn-sm" data-nav="lab-appointments">Manage Sample Queue</button>' +
        '<button type="button" class="sc-btn sc-btn-outline btn-sm" data-nav="lab-upload-report">Enter Lab Readings</button>' +
        '</div></div></div>';
    } else if (page === 'lab-appointments') {
      body =
        '<div class="sc-card sc-table-wrap" style="padding:1.25rem;">' +
        '<h1 class="sc-h1" style="font-size:1.35rem;margin-bottom:1rem;">Laboratory Sample &amp; Appointment Queue</h1>' +
        (appState.labAdminFeedback ? '<div class="sc-alert sc-alert-success" style="margin-bottom:1rem;">' + escapeHtml(appState.labAdminFeedback) + '</div>' : '') +
        '<table class="sc-table"><thead><tr><th>Booking</th><th>Farmer &amp; Crop</th><th>Slot</th><th>Status</th><th>Update Stage</th></tr></thead><tbody>' +
        labAppts
          .map(
            (a) =>
              '<tr><td class="font-mono-num"><strong>' + escapeHtml(a.bookingCode) + '</strong><div class="sc-text-muted" style="font-size:0.72rem;">' + escapeHtml(a.sampleCode) + '</div></td>' +
              '<td><div><strong>' + escapeHtml(a.farmerName) + '</strong></div><div class="sc-text-muted" style="font-size:0.75rem;">' + escapeHtml(a.serviceName) + '</div></td>' +
              '<td class="font-mono-num">' + escapeHtml(a.appointmentDate) + '</td>' +
              '<td>' + statusPillHtml(a.status) + '</td>' +
              '<td><select class="sc-select" style="font-size:0.75rem;padding:0.35rem;" data-action="lab-stage-change" data-code="' + escapeHtml(a.bookingCode) + '">' +
              BOOKING_STATUS_OPTIONS.map((opt) => '<option value="' + opt.value + '" ' + (a.status === opt.value ? 'selected' : '') + '>' + escapeHtml(opt.label) + '</option>').join('') +
              '</select></td></tr>'
          )
          .join('') +
        '</tbody></table></div>';
    } else if (page === 'lab-services') {
      body =
        '<div style="display:flex;flex-direction:column;gap:1.25rem;">' +
        '<div class="sc-card sc-table-wrap" style="padding:1.25rem;">' +
        '<h1 class="sc-h1" style="font-size:1.35rem;margin-bottom:1rem;">Manage Services &amp; Pricing</h1>' +
        '<table class="sc-table"><thead><tr><th>Service</th><th>Price (₹)</th><th>Days</th></tr></thead><tbody>' +
        labSvcs
          .map(
            (s) =>
              '<tr><td style="font-weight:600;">' + escapeHtml(s.name) + '</td><td class="font-mono-num">₹' + s.priceInr + '</td><td>' + s.processingDays + ' days</td></tr>'
          )
          .join('') +
        '</tbody></table>' +
        '<form id="add-lab-service-form" data-lab-id="' + lab.id + '" style="margin-top:1rem;padding-top:1rem;border-top:1px solid var(--sc-border);display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:0.65rem;">' +
        '<input name="name" class="sc-input" required placeholder="Add custom test service..." />' +
        '<input name="priceInr" type="number" class="sc-input font-mono-num" required placeholder="Fee ₹" />' +
        '<input name="processingDays" type="number" class="sc-input font-mono-num" value="2" required />' +
        '<button type="submit" class="sc-btn sc-btn-primary btn-sm">Add</button>' +
        '</form></div>' +
        '<div class="sc-card" style="padding:1.25rem;">' +
        '<h2 style="font-size:1.05rem;font-weight:700;margin-bottom:0.75rem;">Upcoming Time Slots</h2>' +
        '<div class="sc-grid-2" style="gap:0.5rem;">' +
        labSlots
          .map(
            (sl) =>
              '<div class="sc-bg-cream" style="display:flex;align-items:center;justify-content:space-between;padding:0.55rem 0.8rem;border-radius:0.55rem;font-size:0.78rem;">' +
              '<span class="font-mono-num">' + escapeHtml(sl.slotDate + ' · ' + sl.timeSlot) + '</span>' +
              '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="toggle-slot-block" data-id="' + sl.id + '">' + (sl.isBlocked ? 'Unblock' : 'Block') + '</button>' +
              '</div>'
          )
          .join('') +
        '</div></div></div>';
    } else {
      body =
        '<div class="sc-card-lg" style="padding:1.5rem;">' +
        '<h1 class="sc-h1" style="font-size:1.35rem;margin-bottom:0.4rem;">Publish Verified Soil Test Report</h1>' +
        '<p class="sc-text-muted" style="font-size:0.85rem;margin-bottom:1.1rem;">Publishing a report generates a QR Digital Soil Health Card and marks the appointment Completed.</p>' +
        (appState.labAdminFeedback ? '<div class="sc-alert sc-alert-success" style="margin-bottom:1rem;">' + escapeHtml(appState.labAdminFeedback) + '</div>' : '') +
        '<form id="upload-report-form" data-lab-id="' + lab.id + '" style="display:flex;flex-direction:column;gap:0.9rem;">' +
        '<div><label class="sc-label">Select Appointment *</label><select name="bookingCode" class="sc-select">' +
        labAppts.map((a) => '<option value="' + escapeHtml(a.bookingCode) + '">' + escapeHtml(a.bookingCode + ' — ' + a.farmerName + ' (' + a.serviceName + ')') + '</option>').join('') +
        '</select></div>' +
        '<div class="sc-grid-4" style="gap:0.75rem;">' +
        '<div><label class="sc-label">pH</label><input type="number" step="0.1" name="phLevel" class="sc-input font-mono-num" value="6.8" required /></div>' +
        '<div><label class="sc-label">EC (dS/m)</label><input type="number" step="0.01" name="ecDsM" class="sc-input font-mono-num" value="0.45" required /></div>' +
        '<div><label class="sc-label">Nitrogen (kg/ha)</label><input type="number" name="nitrogenKgHa" class="sc-input font-mono-num" value="265" required /></div>' +
        '<div><label class="sc-label">Phosphorus (kg/ha)</label><input type="number" step="0.1" name="phosphorusKgHa" class="sc-input font-mono-num" value="28" required /></div>' +
        '<div><label class="sc-label">Potassium (kg/ha)</label><input type="number" name="potassiumKgHa" class="sc-input font-mono-num" value="210" required /></div>' +
        '<div><label class="sc-label">Organic Carbon (%)</label><input type="number" step="0.01" name="organicCarbonPct" class="sc-input font-mono-num" value="0.72" required /></div>' +
        '<div><label class="sc-label">Zinc (ppm)</label><input type="number" step="0.01" name="zincPpm" class="sc-input font-mono-num" value="0.68" required /></div>' +
        '<div><label class="sc-label">Boron (ppm)</label><input type="number" step="0.01" name="boronPpm" class="sc-input font-mono-num" value="0.62" required /></div>' +
        '</div>' +
        '<div><label class="sc-label">Observations *</label><textarea name="observations" rows="2" class="sc-textarea" required>Balanced soil pH and safe salinity; moderate organic matter.</textarea></div>' +
        '<div><label class="sc-label">Recommendations *</label><textarea name="recommendations" rows="2" class="sc-textarea" required>Apply 3–4 tonnes/acre compost before sowing and follow split nitrogen application.</textarea></div>' +
        '<div><label class="sc-label">Recommended Crops *</label><input name="recommendedCrops" class="sc-input" required value="Paddy, Ragi, Maize, Red Gram" /></div>' +
        '<div><button type="submit" class="sc-btn sc-btn-primary">Publish Verified Soil Health Card</button></div>' +
        '</form></div>';
    }

    return '<div class="sc-container sc-page-pad"><div class="sc-grid-workspace sc-grid-workspace-3-9">' + side + body + '</div></div>';
  }

  function getMergedAdminBookings() {
    const map = new Map();
    appState.adminSupabaseRows.forEach((r) => map.set(r.bookingCode, r));
    store.appointments.forEach((a) => {
      if (!map.has(a.bookingCode)) map.set(a.bookingCode, a);
    });
    return Array.from(map.values()).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  function renderSuperAdminWorkspace() {
    const user = getCurrentUser();
    if (!user || user.role !== 'super_admin') return renderAuthPage();
    const allBookings = getMergedAdminBookings();
    const sq = appState.adminSearch.trim().toLowerCase();
    const sf = appState.adminStatusFilter;
    const filteredBookings = allBookings.filter((b) => {
      if (sf !== 'all' && b.status !== sf) return false;
      if (!sq) return true;
      return [b.bookingCode, b.sampleCode, b.farmerName, b.mobileNumber, b.villageDistrict, b.labName, b.serviceName].join(' ').toLowerCase().includes(sq);
    });

    return (
      '<div class="sc-container sc-page-pad">' +
      '<div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem;">' +
      '<div>' +
      '<span style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--sc-forest);">SoilCare Super Admin Portal</span>' +
      '<h1 class="sc-h1" style="margin-top:0.2rem;">Platform Operations &amp; Supabase Database</h1>' +
      '<p class="sc-text-muted" style="font-size:0.85rem;margin-top:0.25rem;">Verify laboratories, manage live bookings stored in Supabase, oversee farmers, and resolve support tickets.</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.65rem;">' +
      '<button type="button" class="sc-btn sc-btn-outline" data-action="sync-supabase" ' + (appState.adminSyncing ? 'disabled' : '') + '>' + icon('refresh', 15) + '<span>' + (appState.adminSyncing ? 'Syncing...' : 'Sync Database') + '</span></button>' +
      '<button type="button" class="sc-btn sc-btn-danger-soft" data-action="logout">' + icon('logOut', 15) + '<span>Sign Out</span></button>' +
      '</div>' +
      '</div>' +

      // 6 KPI Cards
      '<div class="sc-grid-kpi-6">' +
      '<div class="sc-card" style="padding:1rem;"><div class="sc-text-subtle" style="font-size:0.72rem;font-weight:600;">Verified Labs</div><div class="font-mono-num" style="font-size:1.5rem;font-weight:700;margin-top:0.2rem;">' + store.labs.filter((l) => l.verified).length + '/' + store.labs.length + '</div></div>' +
      '<div class="sc-card" style="padding:1rem;"><div class="sc-text-subtle" style="font-size:0.72rem;font-weight:600;">Total Bookings</div><div class="font-mono-num" style="font-size:1.5rem;font-weight:700;margin-top:0.2rem;">' + allBookings.length + '</div></div>' +
      '<div class="sc-card" style="padding:1rem;"><div class="sc-text-subtle" style="font-size:0.72rem;font-weight:600;">Pending Requests</div><div class="font-mono-num" style="font-size:1.5rem;font-weight:700;color:#d97706;margin-top:0.2rem;">' + allBookings.filter((b) => b.status === 'requested').length + '</div></div>' +
      '<div class="sc-card" style="padding:1rem;"><div class="sc-text-subtle" style="font-size:0.72rem;font-weight:600;">Completed Tests</div><div class="font-mono-num" style="font-size:1.5rem;font-weight:700;color:var(--sc-forest);margin-top:0.2rem;">' + allBookings.filter((b) => b.status === 'completed' || b.status === 'report_generated').length + '</div></div>' +
      '<div class="sc-card" style="padding:1rem;"><div class="sc-text-subtle" style="font-size:0.72rem;font-weight:600;">Registered Farmers</div><div class="font-mono-num" style="font-size:1.5rem;font-weight:700;margin-top:0.2rem;">' + store.users.filter((u) => u.role === 'farmer').length + '</div></div>' +
      '<div class="sc-card" style="padding:1rem;"><div class="sc-text-subtle" style="font-size:0.72rem;font-weight:600;display:flex;align-items:center;gap:0.3rem;">' + icon('database', 13) + '<span>Supabase Rows</span></div><div class="font-mono-num" style="font-size:1.5rem;font-weight:700;color:var(--sc-forest);margin-top:0.2rem;">' + appState.adminSupabaseCount + '</div></div>' +
      '</div>' +

      (appState.adminSupabaseError ? '<div class="sc-alert sc-alert-warn">Supabase Sync Notice: ' + escapeHtml(appState.adminSupabaseError) + '</div>' : '') +
      (appState.adminFeedback ? '<div class="sc-alert sc-alert-success">' + icon('checkCircle', 16) + '<span>' + escapeHtml(appState.adminFeedback) + '</span></div>' : '') +
      (appState.adminError ? '<div class="sc-alert sc-alert-error">' + escapeHtml(appState.adminError) + '</div>' : '') +

      // Tab Navigation
      '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;">' +
      [
        { key: 'appointments', label: 'Bookings Database (' + allBookings.length + ')' },
        { key: 'labs', label: 'Labs (' + store.labs.length + ')' },
        { key: 'farmers', label: 'Farmers (' + store.users.filter((u) => u.role === 'farmer').length + ')' },
        { key: 'tickets', label: 'Support Tickets (' + store.tickets.length + ')' },
      ]
        .map((tb) => '<button type="button" class="sc-btn ' + (appState.adminTab === tb.key ? 'sc-btn-primary' : 'sc-btn-outline') + ' sc-btn-sm" data-action="admin-tab" data-tab="' + tb.key + '">' + tb.label + '</button>')
        .join('') +
      '</div>' +

      (appState.adminTab === 'appointments'
        ? '<div class="sc-card" style="padding:1.25rem;display:flex;flex-direction:column;gap:1rem;">' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.75rem;justify-content:space-between;">' +
          '<input id="admin-search-input" class="sc-input" style="max-width:360px;" value="' + escapeHtml(appState.adminSearch) + '" placeholder="Search booking ID, farmer, phone, village, lab..." />' +
          '<select id="admin-status-select" class="sc-select" style="max-width:220px;">' +
          '<option value="all" ' + (sf === 'all' ? 'selected' : '') + '>All Statuses</option>' +
          BOOKING_STATUS_OPTIONS.map((o) => '<option value="' + o.value + '" ' + (sf === o.value ? 'selected' : '') + '>' + escapeHtml(o.label) + '</option>').join('') +
          '</select></div>' +
          '<div class="sc-table-wrap"><table class="sc-table"><thead><tr><th>Booking / Source</th><th>Farmer</th><th>Lab &amp; Service</th><th>Schedule</th><th>Fee</th><th>Status</th><th style="text-align:right;">Actions</th></tr></thead><tbody>' +
          filteredBookings
            .map(
              (b) =>
                '<tr><td class="font-mono-num"><strong>' + escapeHtml(b.bookingCode) + '</strong><div class="sc-text-muted" style="font-size:0.72rem;">' + escapeHtml(b.sampleCode) + ' · ' + (b.source === 'supabase' ? 'Cloud' : 'Local') + '</div></td>' +
                '<td><div><strong>' + escapeHtml(b.farmerName) + '</strong></div><div class="sc-text-muted font-mono-num" style="font-size:0.72rem;">' + escapeHtml(b.mobileNumber) + '</div><div class="sc-text-subtle" style="font-size:0.72rem;">' + escapeHtml(b.villageDistrict) + '</div></td>' +
                '<td><div>' + escapeHtml(b.labName) + '</div><div class="sc-text-muted" style="font-size:0.72rem;">' + escapeHtml(b.serviceName) + '</div></td>' +
                '<td class="font-mono-num">' + escapeHtml(b.appointmentDate) + '<div class="sc-text-muted" style="font-size:0.72rem;">' + escapeHtml(b.timeSlot) + '</div></td>' +
                '<td class="font-mono-num"><strong>₹' + escapeHtml(b.priceInr) + '</strong></td>' +
                '<td>' + statusPillHtml(b.status) + '</td>' +
                '<td style="text-align:right;"><div style="display:inline-flex;gap:0.35rem;">' +
                '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="admin-view-booking" data-code="' + escapeHtml(b.bookingCode) + '">' + icon('eye', 14) + '</button>' +
                '<button type="button" class="sc-btn sc-btn-soft sc-btn-sm" data-action="admin-edit-booking" data-code="' + escapeHtml(b.bookingCode) + '">' + icon('pencil', 14) + '</button>' +
                '<button type="button" class="sc-btn sc-btn-danger-soft sc-btn-sm" data-action="admin-cancel-booking" data-code="' + escapeHtml(b.bookingCode) + '">' + icon('trash', 14) + '</button>' +
                '</div></td></tr>'
            )
            .join('') +
          '</tbody></table></div></div>'
        : appState.adminTab === 'labs'
        ? '<div class="sc-card sc-table-wrap" style="padding:1.25rem;"><table class="sc-table"><thead><tr><th>Laboratory</th><th>City &amp; PIN</th><th>Accreditation</th><th>Status</th><th style="text-align:right;">Actions</th></tr></thead><tbody>' +
          store.labs
            .map(
              (l) =>
                '<tr><td><strong>' + escapeHtml(l.name) + '</strong></td><td>' + escapeHtml(l.city + ' · ' + l.pinCode) + '</td><td>' + escapeHtml(l.accreditation) + '</td>' +
                '<td>' + (l.verified ? '<span class="sc-status-pill is-good">Verified</span>' : '<span class="sc-status-pill">Pending</span>') + '</td>' +
                '<td style="text-align:right;"><div style="display:inline-flex;gap:0.4rem;">' +
                '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="admin-toggle-lab" data-id="' + l.id + '">' + (l.verified ? 'Unverify' : 'Verify Lab') + '</button>' +
                (appState.adminConfirmDeleteLabId === l.id
                  ? '<button type="button" class="sc-btn sc-btn-danger sc-btn-sm" data-action="admin-delete-lab-confirm" data-id="' + l.id + '">Confirm Delete</button>'
                  : '<button type="button" class="sc-btn sc-btn-danger-soft sc-btn-sm" data-action="admin-delete-lab-ask" data-id="' + l.id + '">Delete</button>') +
                '</div></td></tr>'
            )
            .join('') +
          '</tbody></table></div>'
        : appState.adminTab === 'farmers'
        ? '<div class="sc-card sc-table-wrap" style="padding:1.25rem;"><table class="sc-table"><thead><tr><th>Farmer</th><th>Phone &amp; Email</th><th>Location</th><th>Primary Crops</th></tr></thead><tbody>' +
          store.users
            .filter((u) => u.role === 'farmer')
            .map(
              (f) =>
                '<tr><td><strong>' + escapeHtml(f.fullName) + '</strong></td><td class="font-mono-num">' + escapeHtml(f.phone) + '<div class="sc-text-muted" style="font-size:0.75rem;">' + escapeHtml(f.email) + '</div></td><td>' + escapeHtml((f.village || '') + ' ' + (f.district || '')) + '</td><td>' + escapeHtml(f.primaryCrops || 'General') + '</td></tr>'
            )
            .join('') +
          '</tbody></table></div>'
        : '<div style="display:flex;flex-direction:column;gap:0.9rem;">' +
          store.tickets
            .map(
              (tk) =>
                '<div class="sc-card" style="padding:1.25rem;">' +
                '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;">' +
                '<div><strong>' + escapeHtml(tk.subject) + '</strong><div class="sc-text-muted" style="font-size:0.78rem;">' + escapeHtml(tk.senderName + ' · ' + (tk.senderPhone || '') + ' · ' + tk.category) + '</div></div>' +
                statusPillHtml(tk.status) +
                '</div>' +
                '<p class="sc-text-muted" style="font-size:0.85rem;margin-top:0.65rem;">' + escapeHtml(tk.message) + '</p>' +
                '<form class="ticket-reply-form" data-id="' + tk.id + '" style="margin-top:0.85rem;display:flex;flex-wrap:wrap;gap:0.5rem;">' +
                '<input name="adminReply" class="sc-input" style="flex:1;min-width:220px;" value="' + escapeHtml(tk.adminReply || '') + '" placeholder="Write admin reply..." />' +
                '<select name="status" class="sc-select" style="width:140px;"><option value="open" ' + (tk.status === 'open' ? 'selected' : '') + '>Open</option><option value="in_progress" ' + (tk.status === 'in_progress' ? 'selected' : '') + '>In Progress</option><option value="resolved" ' + (tk.status === 'resolved' ? 'selected' : '') + '>Resolved</option></select>' +
                '<button type="submit" class="sc-btn sc-btn-primary sc-btn-sm">Save Reply</button>' +
                '</form></div>'
            )
            .join('') +
          '</div>') +
      '</div>'
    );
  }

  /* ========================================================================
   * 12. Modals & Master Render Pipeline
   * ======================================================================== */
  function renderModal() {
    const m = appState.modal;
    if (!m) return '';

    if (m.type === 'view-booking') {
      const b = m.booking;
      return (
        '<div class="sc-modal-backdrop" data-action="close-modal-backdrop">' +
        '<div class="sc-modal-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--sc-border);padding-bottom:0.85rem;margin-bottom:1rem;">' +
        '<div><h3 style="font-size:1.15rem;font-weight:700;">Booking Details</h3><p class="font-mono-num" style="font-size:0.8rem;color:var(--sc-forest);">' + escapeHtml(b.bookingCode + ' · ' + b.sampleCode) + '</p></div>' +
        '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="close-modal">Close</button>' +
        '</div>' +
        '<div class="sc-grid-2" style="gap:0.85rem;font-size:0.85rem;">' +
        '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">Farmer</span><strong>' + escapeHtml(b.farmerName) + '</strong></div>' +
        '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">Mobile</span><strong class="font-mono-num">' + escapeHtml(b.mobileNumber) + '</strong></div>' +
        '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">Village / District</span><strong>' + escapeHtml(b.villageDistrict) + '</strong></div>' +
        '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">Farm Location</span><strong>' + escapeHtml(b.farmLocation) + '</strong></div>' +
        '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">Laboratory</span><strong>' + escapeHtml(b.labName) + '</strong></div>' +
        '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">Service &amp; Fee</span><strong>' + escapeHtml(b.serviceName + ' (₹' + b.priceInr + ')') + '</strong></div>' +
        '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">Schedule</span><strong class="font-mono-num">' + escapeHtml(b.appointmentDate + ' · ' + b.timeSlot) + '</strong></div>' +
        '<div><span class="sc-text-subtle" style="font-size:0.72rem;display:block;">Status</span>' + statusPillHtml(b.status) + '</div>' +
        '</div>' +
        '<div class="sc-bg-cream" style="margin-top:1rem;padding:0.85rem;border-radius:0.75rem;font-size:0.82rem;"><strong>Instructions / Notes:</strong> ' + escapeHtml(b.instructions || 'None') + '</div>' +
        '</div></div>'
      );
    }

    if (m.type === 'edit-booking') {
      const b = m.booking;
      return (
        '<div class="sc-modal-backdrop" data-action="close-modal-backdrop">' +
        '<div class="sc-modal-card is-sm">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--sc-border);padding-bottom:0.85rem;margin-bottom:1rem;">' +
        '<div><h3 style="font-size:1.1rem;font-weight:700;">Edit / Update Booking</h3><p class="font-mono-num" style="font-size:0.78rem;color:var(--sc-forest);">' + escapeHtml(b.bookingCode) + '</p></div>' +
        '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="close-modal">Close</button>' +
        '</div>' +
        '<form id="admin-edit-booking-form" data-code="' + escapeHtml(b.bookingCode) + '" style="display:flex;flex-direction:column;gap:0.85rem;">' +
        '<div><label class="sc-label">Status</label><select name="status" class="sc-select">' +
        BOOKING_STATUS_OPTIONS.map((o) => '<option value="' + o.value + '" ' + (b.status === o.value ? 'selected' : '') + '>' + escapeHtml(o.label) + '</option>').join('') +
        '</select></div>' +
        '<div class="sc-grid-2" style="gap:0.75rem;">' +
        '<div><label class="sc-label">Appointment Date</label><input type="date" name="appointmentDate" class="sc-input font-mono-num" value="' + escapeHtml(b.appointmentDate) + '" required /></div>' +
        '<div><label class="sc-label">Sample Count</label><input type="number" min="1" name="sampleCount" class="sc-input font-mono-num" value="' + escapeHtml(b.sampleCount || 1) + '" required /></div>' +
        '</div>' +
        '<div><label class="sc-label">Time Slot</label><input name="timeSlot" class="sc-input font-mono-num" value="' + escapeHtml(b.timeSlot) + '" required /></div>' +
        '<div><label class="sc-label">Instructions / Remarks</label><textarea name="instructions" rows="2" class="sc-textarea">' + escapeHtml(b.instructions || '') + '</textarea></div>' +
        '<div style="display:flex;justify-content:flex-end;gap:0.65rem;padding-top:0.5rem;">' +
        '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="close-modal">Cancel</button>' +
        '<button type="submit" class="sc-btn sc-btn-primary sc-btn-sm">Save Changes</button>' +
        '</div></form></div></div>'
      );
    }

    if (m.type === 'cancel-booking') {
      const b = m.booking;
      return (
        '<div class="sc-modal-backdrop" data-action="close-modal-backdrop">' +
        '<div class="sc-modal-card is-sm">' +
        '<h3 style="font-size:1.1rem;font-weight:700;margin-bottom:0.35rem;">Cancel Soil Test Booking</h3>' +
        '<p class="sc-text-muted" style="font-size:0.85rem;margin-bottom:0.9rem;">Cancelling <strong class="font-mono-num">' + escapeHtml(b.bookingCode) + '</strong> (' + escapeHtml(b.farmerName) + ') updates status to Cancelled in SoilCare &amp; Supabase.</p>' +
        '<form id="admin-cancel-booking-form" data-code="' + escapeHtml(b.bookingCode) + '" style="display:flex;flex-direction:column;gap:0.85rem;">' +
        '<div><label class="sc-label">Cancellation Reason *</label><input name="reason" class="sc-input" required value="Cancelled by SoilCare administrator" /></div>' +
        '<div style="display:flex;justify-content:flex-end;gap:0.65rem;">' +
        '<button type="button" class="sc-btn sc-btn-outline sc-btn-sm" data-action="close-modal">Keep Booking</button>' +
        '<button type="submit" class="sc-btn sc-btn-danger sc-btn-sm">Confirm Cancellation</button>' +
        '</div></form></div></div>'
      );
    }

    return '';
  }

  function renderCurrentPage() {
    switch (appState.page) {
      case 'home': return renderHomePage();
      case 'about': return renderAboutPage();
      case 'contact': return renderContactPage();
      case 'labs': return renderFindLabsPage();
      case 'lab-details': return renderLabDetailsPage();
      case 'services': return renderServicesPage();
      case 'book': return renderBookPage();
      case 'booking-confirmation': return renderBookingConfirmationPage();
      case 'track': return renderTrackSamplePage();
      case 'my-reports': return renderMyReportsPage();
      case 'health-card': return renderHealthCardPage();
      case 'ai-assistant': return renderAIAssistantPage();
      case 'auth': return renderAuthPage();
      case 'farmer-dashboard':
      case 'my-appointments':
      case 'farmer-profile':
        return renderFarmerWorkspace();
      case 'lab-dashboard':
      case 'lab-services':
      case 'lab-appointments':
      case 'lab-upload-report':
        return renderLabAdminWorkspace();
      case 'super-admin':
        return renderSuperAdminWorkspace();
      default:
        return renderHomePage();
    }
  }

  function renderAll() {
    const headerEl = document.getElementById('site-header');
    const rootEl = document.getElementById('app-root');
    const footerEl = document.getElementById('site-footer');
    const modalEl = document.getElementById('modal-root');

    if (headerEl) headerEl.innerHTML = renderHeader();
    if (rootEl) rootEl.innerHTML = renderCurrentPage();
    if (footerEl) footerEl.innerHTML = renderFooter();
    if (modalEl) modalEl.innerHTML = renderModal();
  }

  /* ========================================================================
   * 13. Event Delegation & Application Bootstrap
   * ======================================================================== */
  function handleActionClick(actionEl) {
    const action = actionEl.getAttribute('data-action');
    if (!action) return;

    if (action === 'toggle-mobile-menu') {
      appState.mobileMenuOpen = !appState.mobileMenuOpen;
      renderAll();
    } else if (action === 'set-lang') {
      session.language = actionEl.getAttribute('data-lang') === 'kn' ? 'kn' : 'en';
      saveSession(session);
      renderAll();
    } else if (action === 'toggle-faq') {
      const idx = Number(actionEl.getAttribute('data-idx'));
      appState.openFaqIdx = appState.openFaqIdx === idx ? -1 : idx;
      renderAll();
    } else if (action === 'locate-user') {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            appState.userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            renderAll();
          },
          () => {
            appState.userCoords = { lat: 12.9716, lng: 77.5946 };
            renderAll();
          }
        );
      } else {
        appState.userCoords = { lat: 12.9716, lng: 77.5946 };
        renderAll();
      }
    } else if (action === 'select-lab') {
      appState.selectedLabId = Number(actionEl.getAttribute('data-id'));
      renderAll();
    } else if (action === 'toggle-compare-id') {
      const id = Number(actionEl.getAttribute('data-id'));
      if (appState.compareIds.includes(id)) {
        appState.compareIds = appState.compareIds.filter((x) => x !== id);
      } else if (appState.compareIds.length < 3) {
        appState.compareIds.push(id);
      }
      renderAll();
    } else if (action === 'toggle-compare') {
      appState.showCompare = !appState.showCompare;
      renderAll();
    } else if (action === 'clear-compare') {
      appState.compareIds = [];
      appState.showCompare = false;
      renderAll();
    } else if (action === 'filter-service') {
      appState.servicesFilterKey = actionEl.getAttribute('data-key') || 'all';
      renderAll();
    } else if (action === 'pick-slot') {
      const draft = getBookingDraft();
      draft.timeSlot = actionEl.getAttribute('data-slot') || draft.timeSlot;
      renderAll();
    } else if (action === 'quick-track') {
      const code = actionEl.getAttribute('data-code') || '';
      void performTrackLookup(code);
    } else if (action === 'print-card') {
      window.print();
    } else if (action === 'ai-quick') {
      const prompt = actionEl.getAttribute('data-prompt') || '';
      const report = store.reports.find((r) => r.reportCode === appState.aiReportCode) || store.reports[0];
      appState.aiMessages.push({ role: 'user', text: prompt });
      appState.aiMessages.push({ role: 'assistant', text: generateSoilAiReply(prompt, report, getLang()) });
      renderAll();
      const feed = document.getElementById('ai-chat-feed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    } else if (action === 'set-auth-mode') {
      appState.authMode = actionEl.getAttribute('data-mode') || 'login';
      appState.authError = '';
      renderAll();
    } else if (action === 'demo-login') {
      const uid = actionEl.getAttribute('data-uid');
      const u = store.users.find((x) => x.uid === uid);
      if (u) {
        session.userUid = u.uid;
        saveSession(session);
        navigate(getDashboardPageForUser(u));
      }
    } else if (action === 'logout') {
      session.userUid = null;
      saveSession(session);
      navigate('home');
    } else if (action === 'mark-notif-read') {
      const id = Number(actionEl.getAttribute('data-id'));
      const n = store.notifications.find((x) => x.id === id);
      if (n) {
        n.isRead = true;
        saveStore(store);
        renderAll();
      }
    } else if (action === 'farmer-cancel-appt') {
      const code = actionEl.getAttribute('data-code');
      const appt = store.appointments.find((a) => a.bookingCode === code);
      if (appt) {
        appt.status = 'cancelled';
        appt.rejectionReason = 'Cancelled by farmer';
        saveStore(store);
        void supabaseUpdateAppointment(code, { status: 'cancelled', rejectionReason: appt.rejectionReason });
        renderAll();
      }
    } else if (action === 'toggle-slot-block') {
      const id = Number(actionEl.getAttribute('data-id'));
      const sl = store.slots.find((x) => x.id === id);
      if (sl) {
        sl.isBlocked = !sl.isBlocked;
        saveStore(store);
        renderAll();
      }
    } else if (action === 'sync-supabase') {
      void syncSupabaseBookings(true);
    } else if (action === 'admin-tab') {
      appState.adminTab = actionEl.getAttribute('data-tab') || 'appointments';
      renderAll();
    } else if (action === 'admin-view-booking') {
      const code = actionEl.getAttribute('data-code');
      const b = getMergedAdminBookings().find((x) => x.bookingCode === code);
      if (b) {
        appState.modal = { type: 'view-booking', booking: b };
        renderAll();
      }
    } else if (action === 'admin-edit-booking') {
      const code = actionEl.getAttribute('data-code');
      const b = getMergedAdminBookings().find((x) => x.bookingCode === code);
      if (b) {
        appState.modal = { type: 'edit-booking', booking: b };
        renderAll();
      }
    } else if (action === 'admin-cancel-booking') {
      const code = actionEl.getAttribute('data-code');
      const b = getMergedAdminBookings().find((x) => x.bookingCode === code);
      if (b) {
        appState.modal = { type: 'cancel-booking', booking: b };
        renderAll();
      }
    } else if (action === 'admin-toggle-lab') {
      const id = Number(actionEl.getAttribute('data-id'));
      const l = store.labs.find((x) => x.id === id);
      if (l) {
        l.verified = !l.verified;
        saveStore(store);
        appState.adminFeedback = l.name + ' marked as ' + (l.verified ? 'Verified' : 'Pending Verification') + '.';
        renderAll();
      }
    } else if (action === 'admin-delete-lab-ask') {
      appState.adminConfirmDeleteLabId = Number(actionEl.getAttribute('data-id'));
      renderAll();
    } else if (action === 'admin-delete-lab-confirm') {
      const id = Number(actionEl.getAttribute('data-id'));
      store.labs = store.labs.filter((x) => x.id !== id);
      appState.adminConfirmDeleteLabId = null;
      appState.adminFeedback = 'Laboratory removed from local directory.';
      saveStore(store);
      renderAll();
    } else if (action === 'close-modal') {
      appState.modal = null;
      renderAll();
    }
  }

  function bindEvents() {
    document.addEventListener('click', (e) => {
      const backdrop = e.target.closest('[data-action="close-modal-backdrop"]');
      if (backdrop && e.target === backdrop) {
        appState.modal = null;
        renderAll();
        return;
      }

      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        handleActionClick(actionBtn);
        return;
      }

      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        const target = navBtn.getAttribute('data-nav');
        const params = {};
        if (navBtn.getAttribute('data-id')) params.id = navBtn.getAttribute('data-id');
        if (navBtn.getAttribute('data-lab-id')) params.labId = navBtn.getAttribute('data-lab-id');
        if (navBtn.getAttribute('data-service-id')) params.serviceId = navBtn.getAttribute('data-service-id');
        if (navBtn.getAttribute('data-code')) params.code = navBtn.getAttribute('data-code');
        if (navBtn.getAttribute('data-report-code')) params.reportCode = navBtn.getAttribute('data-report-code');
        navigate(target, params);
      }
    });

    document.addEventListener('input', (e) => {
      const id = e.target.id;
      if (id === 'labs-query-input') {
        appState.labsQuery = e.target.value;
        renderAll();
        const el = document.getElementById('labs-query-input');
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      } else if (id === 'labs-max-price') {
        appState.labsMaxPrice = e.target.value;
        renderAll();
      } else if (id === 'labs-max-dist') {
        appState.labsMaxDistanceKm = e.target.value;
        renderAll();
      } else if (id === 'rep-search') {
        appState.reportSearch = e.target.value;
        renderAll();
        const el = document.getElementById('rep-search');
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      } else if (id === 'admin-search-input') {
        appState.adminSearch = e.target.value;
        renderAll();
        const el = document.getElementById('admin-search-input');
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      } else if (id === 'bk-samples' || id === 'bk-farmer-name' || id === 'bk-mobile' || id === 'bk-village' || id === 'bk-farm' || id === 'bk-land' || id === 'bk-crop' || id === 'bk-notes') {
        const d = getBookingDraft();
        if (id === 'bk-samples') { d.sampleCount = Math.max(1, Number(e.target.value || 1)); renderAll(); }
        if (id === 'bk-farmer-name') d.farmerName = e.target.value;
        if (id === 'bk-mobile') d.mobileNumber = e.target.value;
        if (id === 'bk-village') d.villageDistrict = e.target.value;
        if (id === 'bk-farm') d.farmLocation = e.target.value;
        if (id === 'bk-land') d.landArea = e.target.value;
        if (id === 'bk-crop') d.currentCrop = e.target.value;
        if (id === 'bk-notes') d.instructions = e.target.value;
      }
    });

    document.addEventListener('change', (e) => {
      const tEl = e.target;
      if (tEl.id === 'labs-service-select') {
        appState.labsServiceKey = tEl.value;
        renderAll();
      } else if (tEl.id === 'labs-verified-chk') {
        appState.labsVerifiedOnly = tEl.checked;
        renderAll();
      } else if (tEl.id === 'labs-pickup-chk') {
        appState.labsCollectionOnly = tEl.checked;
        renderAll();
      } else if (tEl.id === 'rep-date') {
        appState.reportDate = tEl.value;
        renderAll();
      } else if (tEl.id === 'ai-report-select') {
        appState.aiReportCode = tEl.value;
        appState.aiMessages = [];
        renderAll();
      } else if (tEl.id === 'auth-role') {
        appState.authRole = tEl.value;
        renderAll();
      } else if (tEl.id === 'admin-status-select') {
        appState.adminStatusFilter = tEl.value;
        renderAll();
      } else if (tEl.id === 'bk-lab') {
        const d = getBookingDraft();
        d.labId = Number(tEl.value);
        const svcs = store.services.filter((s) => Number(s.labId) === d.labId && s.isActive !== false);
        d.serviceId = svcs[0] ? svcs[0].id : '';
        d.collectionType = 'lab_visit';
        renderAll();
      } else if (tEl.id === 'bk-service') {
        getBookingDraft().serviceId = Number(tEl.value);
        renderAll();
      } else if (tEl.id === 'bk-date') {
        getBookingDraft().appointmentDate = tEl.value;
        renderAll();
      } else if (tEl.name === 'collectionType') {
        getBookingDraft().collectionType = tEl.value;
        renderAll();
      } else if (tEl.getAttribute('data-action') === 'lab-stage-change') {
        const code = tEl.getAttribute('data-code');
        const nextStatus = tEl.value;
        const appt = store.appointments.find((a) => a.bookingCode === code);
        if (appt) {
          appt.status = nextStatus;
          saveStore(store);
          void supabaseUpdateAppointment(code, { status: nextStatus });
          appState.labAdminFeedback = 'Updated ' + code + ' to "' + nextStatus.replace(/_/g, ' ') + '".';
          renderAll();
        }
      }
    });

    document.addEventListener('submit', async (e) => {
      const form = e.target;
      e.preventDefault();

      if (form.id === 'home-search-form') {
        const inp = document.getElementById('home-search-input');
        navigate('labs', { q: inp ? inp.value : '' });
      } else if (form.id === 'contact-form') {
        const fd = new FormData(form);
        const user = getCurrentUser();
        store.tickets.unshift({
          id: Date.now(),
          userUid: user ? user.uid : null,
          labId: null,
          senderName: String(fd.get('senderName') || ''),
          senderPhone: String(fd.get('senderPhone') || ''),
          senderEmail: String(fd.get('senderEmail') || ''),
          category: String(fd.get('category') || 'support'),
          subject: String(fd.get('subject') || ''),
          message: String(fd.get('message') || ''),
          status: 'open',
          adminReply: '',
        });
        saveStore(store);
        appState.contactStatus = 'Thank you! Your support ticket has been logged and assigned to the SoilCare coordination team.';
        appState.contactError = '';
        renderAll();
      } else if (form.id === 'lab-review-form') {
        const labId = Number(form.getAttribute('data-lab-id'));
        const fd = new FormData(form);
        store.reviews.unshift({
          id: Date.now(),
          labId,
          authorName: String(fd.get('authorName') || 'Farmer'),
          rating: Number(fd.get('rating') || 5),
          comment: String(fd.get('comment') || ''),
          isDemo: false,
        });
        saveStore(store);
        renderAll();
      } else if (form.id === 'track-form') {
        const inp = document.getElementById('track-input');
        void performTrackLookup(inp ? inp.value : '');
      } else if (form.id === 'ai-chat-form') {
        const inp = document.getElementById('ai-chat-input');
        const txt = inp ? inp.value.trim() : '';
        if (!txt) return;
        const report = store.reports.find((r) => r.reportCode === appState.aiReportCode) || store.reports[0];
        appState.aiMessages.push({ role: 'user', text: txt });
        appState.aiMessages.push({ role: 'assistant', text: generateSoilAiReply(txt, report, getLang()) });
        renderAll();
        const feed = document.getElementById('ai-chat-feed');
        if (feed) feed.scrollTop = feed.scrollHeight;
      } else if (form.id === 'booking-form') {
        const d = getBookingDraft();
        const lab = store.labs.find((l) => Number(l.id) === Number(d.labId)) || store.labs[0];
        const svc = store.services.find((s) => Number(s.id) === Number(d.serviceId));
        if (!d.farmerName.trim() || !d.mobileNumber.trim() || !d.villageDistrict.trim() || !d.farmLocation.trim()) {
          d.error = 'Please fill all required farmer and farm location fields.';
          renderAll();
          return;
        }
        d.error = '';
        d.submitting = true;
        renderAll();

        const randSuffix = Math.floor(1000 + Math.random() * 9000);
        const bookingCode = 'SC-2026-' + randSuffix;
        const sampleCode = 'SMP-2026-' + randSuffix;
        const pickupFee = d.collectionType === 'home_collection' && lab.supportsSampleCollection ? Number(lab.sampleCollectionFee || 0) : 0;
        const totalInr = (svc ? Number(svc.priceInr) * Number(d.sampleCount || 1) : 0) + pickupFee;
        const user = getCurrentUser();

        const newAppt = {
          id: Date.now(),
          bookingCode,
          sampleCode,
          userUid: user ? user.uid : null,
          labId: lab.id,
          labName: lab.name,
          labCity: lab.city,
          labPhone: lab.phone,
          serviceId: svc ? svc.id : 1,
          serviceName: svc ? svc.name : 'Soil Test',
          farmerName: d.farmerName.trim(),
          mobileNumber: d.mobileNumber.trim(),
          villageDistrict: d.villageDistrict.trim(),
          farmLocation: d.farmLocation.trim(),
          landArea: d.landArea.trim(),
          currentCrop: d.currentCrop.trim(),
          preferredCrop: d.preferredCrop.trim(),
          priceInr: totalInr,
          appointmentDate: d.appointmentDate,
          timeSlot: d.timeSlot,
          sampleCount: Number(d.sampleCount || 1),
          collectionType: d.collectionType,
          instructions: d.instructions.trim(),
          status: 'requested',
          rejectionReason: '',
          sampleNotes: 'Awaiting laboratory confirmation.',
          updatedBy: 'Farmer Portal',
          reportCode: null,
          source: 'supabase',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        const slotObj = store.slots.find(
          (sl) => Number(sl.labId) === Number(lab.id) && sl.slotDate === d.appointmentDate && sl.timeSlot === d.timeSlot
        );
        if (slotObj) slotObj.bookedCount = Number(slotObj.bookedCount) + 1;

        const supaRes = await supabaseInsertAppointment(newAppt);
        newAppt.syncOk = supaRes.ok;
        newAppt.syncMessage = supaRes.ok
          ? 'Saved to live SoilCare Cloud database (Supabase) and available for instant tracking.'
          : 'Saved locally in your browser (Cloud sync notice: ' + supaRes.error + ').';

        store.appointments.unshift(newAppt);
        saveStore(store);

        appState.bookingConfirmation = newAppt;
        appState.bookingDraft = null;
        navigate('booking-confirmation');
      } else if (form.id === 'auth-form') {
        const fd = new FormData(form);
        const email = String(fd.get('email') || '').trim().toLowerCase();
        const password = String(fd.get('password') || '');
        if (appState.authMode === 'login') {
          const found = store.users.find((u) => u.email.toLowerCase() === email && (u.password === password || u.isDemo));
          if (!found) {
            appState.authError = 'Invalid email or password. Or click one of the Demo Role buttons on the right.';
            renderAll();
            return;
          }
          session.userUid = found.uid;
          saveSession(session);
          appState.authError = '';
          navigate(getDashboardPageForUser(found));
        } else {
          if (store.users.some((u) => u.email.toLowerCase() === email)) {
            appState.authError = 'An account with this email already exists.';
            renderAll();
            return;
          }
          const role = String(fd.get('role') || 'farmer');
          const uid = 'user-' + Date.now();
          const newUser = {
            id: Date.now(),
            uid,
            email,
            password,
            fullName: String(fd.get('fullName') || 'SoilCare User'),
            phone: String(fd.get('phone') || ''),
            role,
            isDemo: false,
            village: '',
            district: String(fd.get('labCity') || ''),
          };
          store.users.push(newUser);
          if (role === 'lab_admin') {
            const nextLabId = Math.max.apply(null, store.labs.map((l) => Number(l.id))) + 1;
            store.labs.push({
              id: nextLabId,
              ownerUid: uid,
              name: String(fd.get('labName') || 'Partner Soil Lab'),
              code: 'LAB-' + nextLabId,
              description: 'Newly registered SoilCare partner laboratory.',
              address: String(fd.get('labCity') || 'Karnataka'),
              village: String(fd.get('labCity') || ''),
              district: String(fd.get('labCity') || ''),
              city: String(fd.get('labCity') || ''),
              state: 'Karnataka',
              pinCode: '560001',
              phone: newUser.phone,
              email,
              latitude: 12.9716,
              longitude: 77.5946,
              operatingHours: 'Mon–Sat: 9:00 AM – 6:00 PM',
              supportsSampleCollection: true,
              sampleCollectionFee: 150,
              verified: false,
              isDemo: false,
              ratingAvg: 5.0,
              reviewCount: 0,
              imageUrl: './assets/images/lab_soil_testing_1796658451362.jpg',
              accreditation: 'Pending Verification',
            });
          }
          saveStore(store);
          session.userUid = uid;
          saveSession(session);
          navigate(getDashboardPageForUser(newUser));
        }
      } else if (form.id === 'farmer-profile-form') {
        const user = getCurrentUser();
        if (user) {
          const fd = new FormData(form);
          user.fullName = String(fd.get('fullName') || user.fullName);
          user.phone = String(fd.get('phone') || user.phone);
          user.village = String(fd.get('village') || '');
          user.district = String(fd.get('district') || '');
          user.landAreaAcres = Number(fd.get('landAreaAcres') || 0);
          user.primaryCrops = String(fd.get('primaryCrops') || '');
          user.farmLocation = String(fd.get('farmLocation') || '');
          saveStore(store);
          renderAll();
        }
      } else if (form.id === 'add-lab-service-form') {
        const labId = Number(form.getAttribute('data-lab-id'));
        const fd = new FormData(form);
        store.services.push({
          id: Date.now(),
          labId,
          serviceKey: 'custom',
          name: String(fd.get('name') || ''),
          description: 'Laboratory custom soil diagnostic service.',
          priceInr: Number(fd.get('priceInr') || 200),
          processingDays: Number(fd.get('processingDays') || 2),
          isActive: true,
        });
        saveStore(store);
        renderAll();
      } else if (form.id === 'upload-report-form') {
        const labId = Number(form.getAttribute('data-lab-id'));
        const lab = store.labs.find((l) => Number(l.id) === labId) || store.labs[0];
        const fd = new FormData(form);
        const bookingCode = String(fd.get('bookingCode') || '');
        const appt = store.appointments.find((a) => a.bookingCode === bookingCode);
        const reportCode = 'RPT-2026-' + Math.floor(1000 + Math.random() * 9000);
        store.reports.unshift({
          id: Date.now(),
          reportCode,
          appointmentId: appt ? appt.id : 0,
          labId: lab.id,
          farmerUserUid: appt ? appt.userUid : null,
          farmerName: appt ? appt.farmerName : 'Farmer',
          farmLocation: appt ? appt.farmLocation + ', ' + appt.villageDistrict : lab.city,
          cropTested: appt ? appt.currentCrop || 'General Crop' : 'General Crop',
          collectionDate: appt ? appt.appointmentDate : dateOffset(-2),
          testingDate: dateOffset(0),
          phLevel: Number(fd.get('phLevel') || 6.8),
          ecDsM: Number(fd.get('ecDsM') || 0.45),
          nitrogenKgHa: Number(fd.get('nitrogenKgHa') || 250),
          phosphorusKgHa: Number(fd.get('phosphorusKgHa') || 25),
          potassiumKgHa: Number(fd.get('potassiumKgHa') || 200),
          organicCarbonPct: Number(fd.get('organicCarbonPct') || 0.7),
          zincPpm: Number(fd.get('zincPpm') || 0.65),
          boronPpm: Number(fd.get('boronPpm') || 0.6),
          ironPpm: 5.4,
          sulphurPpm: 15.0,
          observations: String(fd.get('observations') || ''),
          recommendations: String(fd.get('recommendations') || ''),
          recommendedCrops: String(fd.get('recommendedCrops') || ''),
          enteredByLabAdmin: getCurrentUser() ? getCurrentUser().fullName : 'Lab Admin',
          verifiedByLab: true,
          labName: lab.name,
          labAddress: lab.address + ', ' + lab.city,
          labCity: lab.city,
          labPhone: lab.phone,
          labAccreditation: lab.accreditation,
          isDemo: false,
        });
        if (appt) {
          appt.status = 'completed';
          appt.reportCode = reportCode;
          void supabaseUpdateAppointment(appt.bookingCode, { status: 'completed' });
        }
        saveStore(store);
        appState.labAdminFeedback = 'Published Soil Health Card ' + reportCode + ' and marked ' + bookingCode + ' completed!';
        renderAll();
      } else if (form.id === 'admin-edit-booking-form') {
        const code = form.getAttribute('data-code');
        const fd = new FormData(form);
        const patch = {
          status: String(fd.get('status') || 'requested'),
          appointmentDate: String(fd.get('appointmentDate') || ''),
          sampleCount: Number(fd.get('sampleCount') || 1),
          timeSlot: String(fd.get('timeSlot') || ''),
          instructions: String(fd.get('instructions') || ''),
        };
        const local = store.appointments.find((a) => a.bookingCode === code);
        if (local) Object.assign(local, patch);
        const remote = appState.adminSupabaseRows.find((a) => a.bookingCode === code);
        if (remote) Object.assign(remote, patch);
        saveStore(store);
        const res = await supabaseUpdateAppointment(code, patch);
        appState.modal = null;
        appState.adminFeedback = res.ok
          ? 'Booking ' + code + ' updated in both Portal and Supabase.'
          : 'Booking ' + code + ' updated locally.';
        renderAll();
      } else if (form.id === 'admin-cancel-booking-form') {
        const code = form.getAttribute('data-code');
        const fd = new FormData(form);
        const reason = String(fd.get('reason') || 'Cancelled by administrator');
        const local = store.appointments.find((a) => a.bookingCode === code);
        if (local) {
          local.status = 'cancelled';
          local.rejectionReason = reason;
        }
        const remote = appState.adminSupabaseRows.find((a) => a.bookingCode === code);
        if (remote) {
          remote.status = 'cancelled';
          remote.rejectionReason = reason;
        }
        saveStore(store);
        await supabaseUpdateAppointment(code, { status: 'cancelled', rejectionReason: reason });
        appState.modal = null;
        appState.adminFeedback = 'Booking ' + code + ' cancelled.';
        renderAll();
      } else if (form.classList.contains('ticket-reply-form')) {
        const id = Number(form.getAttribute('data-id'));
        const fd = new FormData(form);
        const tk = store.tickets.find((x) => x.id === id);
        if (tk) {
          tk.adminReply = String(fd.get('adminReply') || '');
          tk.status = String(fd.get('status') || 'resolved');
          saveStore(store);
          appState.adminFeedback = 'Saved support ticket #' + id + ' reply.';
          renderAll();
        }
      }
    });

    window.addEventListener('popstate', () => {
      const r = readRouteFromUrl();
      appState.page = r.page;
      appState.params = r.params;
      renderAll();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const initial = readRouteFromUrl();
    appState.page = initial.page;
    appState.params = initial.params;
    if (initial.params.q) appState.labsQuery = initial.params.q;
    if (initial.params.code) {
      appState.trackCode = initial.params.code;
      appState.selectedReportCode = initial.params.code;
    }
    if (initial.params.reportCode) appState.aiReportCode = initial.params.reportCode;

    bindEvents();
    renderAll();

    if (appState.page === 'track') {
      void performTrackLookup(appState.trackCode);
    } else if (appState.page === 'super-admin') {
      void syncSupabaseBookings(false);
    }
  });
})();
