
import { 
  Alert, AlertLevel, AlertType, EmergencyContact, EmergencyContactCategory, FeedItem, FeedItemType, SurvivalGuide, 
  VolunteerNeed, VolunteerNeedStatus, MentalHealthResource, CalmingContent, Language 
} from './types';
import { ShieldAlertIcon, MapPinIcon, PhoneIcon, MegaphoneIcon, BookOpenIcon, UsersIcon, HeartIcon } from './components/Icons';

export const UI_STRINGS = {
  appName: { en: "PondyShield", ta: "பாண்டிஷீல்ட்" },
  languageToggle: { en: "English", ta: "தமிழ்" },
  alerts: { en: "Alerts", ta: "எச்சரிக்கைகள்" },
  map: { en: "Crisis Map", ta: "நெருக்கடி வரைபடம்" },
  guides: { en: "Survival Guides", ta: "உயிர்வாழும் வழிகாட்டிகள்" },
  community: { en: "Community Feed", ta: "சமூக ஓடை" },
  more: { en: "More", ta: "மேலும்" },
  emergencyContacts: { en: "Emergency Contacts", ta: "அவசர தொடர்புகள்" },
  sos: { en: "SOS", ta: "SOS" },
  sosCta: { en: "SOS", ta: "அவசரம்!" },
  sosMessage: (location: string, timestamp: string) => ({
    en: `I am in an emergency. My approximate location is ${location}. Timestamp: ${timestamp}. Please help.`,
    ta: `நான் அவசரத்தில் இருக்கிறேன். எனது தோராயமான இருப்பிடம் ${location}. நேரம்: ${timestamp}. தயவுசெய்து உதவுங்கள்.`
  }),
  call: { en: "Call", ta: "அழை" },
  official: { en: "Official", ta: "அதிகாரப்பூர்வ" },
  userReport: { en: "User Report", ta: "பயனர் அறிக்கை" },
  pendingVerification: { en: "Pending Verification", ta: "சரிபார்ப்பு நிலுவையில் உள்ளது" },
  dos: { en: "Do's", ta: "செய்ய வேண்டியவை" },
  donts: { en: "Don'ts", ta: "செய்யக்கூடாதவை" },
  volunteerCoordination: { en: "Volunteer Coordination", ta: "தன்னார்வலர் ஒருங்கிணைப்பு" },
  registerVolunteer: { en: "Register as Volunteer", ta: "உதவிக்கு பதிவு செய்துகொள்" },
  volunteerRegistration: { en: "Volunteer Registration", ta: "தன்னார்வலர் பதிவு" },
  fullName: { en: "Full Name", ta: "முழு பெயர்" },
  phoneNumber: { en: "Phone Number", ta: "தொலைபேசி எண்" },
  skills: { en: "Skills (e.g., First Aid, Driving)", ta: "திறன்கள் (எ.கா., முதலுதவி, ஓட்டுநர்)" },
  register: { en: "Register", ta: "பதிவு" },
  cancel: { en: "Cancel", ta: "ரத்துசெய்" },
  thankYouForRegistering: { en: "Thank you for registering!", ta: "பதிவு செய்ததற்கு நன்றி!" },
  mentalHealth: { en: "Mental Health Support", ta: "மனநல ஆதரவு" },
  helplines: { en: "Helplines", ta: "உதவி எண்கள்" },
  calmingContent: { en: "Calming Corner", ta: "அமைதி மூலை" },
  mapLayers: { en: "Map Layers", ta: "வரைபட அடுக்குகள்" },
  safeShelters: { en: "Safe Shelters", ta: "பாதுகாப்பான முகாம்கள்" },
  dangerZones: { en: "Danger Zones", ta: "ஆபத்தான மண்டலங்கள்" },
  roadBlocks: { en: "Road Blocks", ta: "சாலைத் தடைகள்" },
  volunteers: { en: "Volunteers", ta: "தன்னார்வலர்கள்" },
  activeRequests: { en: "Active Requests", ta: "செயலில் உள்ள கோரிக்கைகள்" },
  userReports: { en: "User Reports", ta: "பயனர் அறிக்கைகள்" },
  sosModalTitle: { en: "Confirm SOS Activation", ta: "SOS செயல்படுத்தலை உறுதிப்படுத்தவும்" },
  sosModalBody: { en: "This will open your messaging app to send an alert with your approximate location. Are you sure you want to proceed?", ta: "உங்கள் தோராயமான இருப்பிடத்துடன் எச்சரிக்கை அனுப்ப இது உங்கள் செய்தியிடல் பயன்பாட்டைத் திறக்கும். தொடர விரும்புகிறீர்களா?" },
  sosModalCancel: { en: "Cancel", ta: "ரத்துசெய்" },
  sosModalProceed: { en: "Proceed", ta: "தொடரவும்" },
  contactCategories: {
    [EmergencyContactCategory.General]: { en: "General Emergency", ta: "பொது அவசரநிலை" },
    [EmergencyContactCategory.Authorities]: { en: "Authorities", ta: "அதிகாரிகள்" },
    [EmergencyContactCategory.Medical]: { en: "Medical", ta: "மருத்துவம்" },
    [EmergencyContactCategory.Utilities]: { en: "Utilities", ta: "பயன்பாடுகள்" },
  }
};

export const ALERTS_DATA: Alert[] = [
  {
    level: AlertLevel.Emergency,
    alertType: AlertType.Cyclone,
    title: { en: "Cyclone 'Nivar' - Landfall Expected", ta: "நிவர் புயல் - கரையை கடக்க வாய்ப்பு" },
    description: { en: "Severe cyclonic storm 'Nivar' is expected to make landfall near Pondicherry within the next 6 hours. High-speed winds and extremely heavy rainfall are predicted. Evacuate low-lying areas immediately. Stay indoors.", ta: "நிவர்' புயல் அடுத்த 6 மணி நேரத்தில் பாண்டிச்சேரி அருகே கரையை கடக்க வாய்ப்புள்ளது. அதிவேக காற்று மற்றும் மிக கனமழை பெய்யும் என கணிக்கப்பட்டுள்ளது. தாழ்வான பகுதிகளில் இருந்து உடனடியாக வெளியேறவும். வீட்டிற்குள் இருக்கவும்." },
    time: "2h ago",
  },
  {
    level: AlertLevel.Warning,
    alertType: AlertType.Flood,
    title: { en: "Flood Warning for Urban Areas", ta: "நகர்ப்புறங்களுக்கு வெள்ள அபாய எச்சரிக்கை" },
    description: { en: "Continuous heavy rainfall has led to waterlogging in major parts of the city. Avoid non-essential travel. Power outages are possible.", ta: "தொடர் கனமழை காரணமாக நகரின் முக்கிய பகுதிகளில் தண்ணீர் தேங்கியுள்ளது. அத்தியாவசியமற்ற பயணத்தை தவிர்க்கவும். மின்வெட்டு ஏற்பட வாய்ப்புள்ளது." },
    time: "8h ago",
  },
  {
    level: AlertLevel.Advisory,
    alertType: AlertType.Heatwave,
    title: { en: "Heatwave Advisory", ta: "வெப்ப அலை அறிவுரை" },
    description: { en: "Temperatures are expected to rise above 40°C. Stay hydrated, avoid direct sun exposure between 11 AM and 4 PM.", ta: "வெப்பநிலை 40°Cக்கு மேல் உயரக்கூடும். நீரேற்றத்துடன் இருங்கள், காலை 11 மணி முதல் மாலை 4 மணி வரை நேரடி சூரிய ஒளியைத் தவிர்க்கவும்." },
    time: "1 day ago",
  },
];

export const EMERGENCY_CONTACTS_DATA: EmergencyContact[] = [
  { name: { en: "Police Control Room", ta: "காவல் கட்டுப்பாட்டு அறை" }, number: "100", icon: ShieldAlertIcon, category: EmergencyContactCategory.General },
  { name: { en: "Fire & Rescue", ta: "தீயணைப்பு மற்றும் மீட்பு" }, number: "101", icon: UsersIcon, category: EmergencyContactCategory.General },
  { name: { en: "Ambulance", ta: "ஆம்புலன்ஸ்" }, number: "108", icon: HeartIcon, category: EmergencyContactCategory.Medical },
  { name: { en: "Disaster Management Cell", ta: "பேரிடர் மேலாண்மை மையம்" }, number: "1077", icon: PhoneIcon, category: EmergencyContactCategory.Authorities },
  { name: { en: "Govt. General Hospital", ta: "அரசு பொது மருத்துவமனை" }, number: "0413-222-2255", icon: HeartIcon, category: EmergencyContactCategory.Medical },
  { name: { en: "Electricity Department", ta: "மின்சாரத் துறை" }, number: "1912", icon: PhoneIcon, category: EmergencyContactCategory.Utilities },
  { name: { en: "Puducherry Municipality", ta: "புதுச்சேரி நகராட்சி" }, number: "0413-233-4371", icon: PhoneIcon, category: EmergencyContactCategory.Authorities },
];

export const COMMUNITY_FEED_DATA: FeedItem[] = [
  {
    id: 1,
    type: FeedItemType.Official,
    author: { en: "Govt. of Puducherry", ta: "புதுச்சேரி அரசு" },
    content: { en: "Relief shelter has been set up at Indira Gandhi Sports Complex. Food and medical aid are available.", ta: "இந்திரா காந்தி விளையாட்டு வளாகத்தில் நிவாரண முகாம் அமைக்கப்பட்டுள்ளது. உணவு மற்றும் மருத்துவ உதவி கிடைக்கும்." },
    timestamp: "1h ago",
    icon: MegaphoneIcon,
    verified: true,
  },
  {
    id: 2,
    type: FeedItemType.User,
    author: { en: "Anonymous User", ta: "அடையாளம் தெரியாத பயனர்" },
    content: { en: "Large tree fallen on Mission Street, blocking traffic. Please use alternative routes.", ta: "மிஷன் தெருவில் பெரிய மரம் விழுந்து போக்குவரத்து தடைபட்டுள்ளது. மாற்று வழிகளைப் பயன்படுத்தவும்." },
    timestamp: "3h ago",
    icon: UsersIcon,
    verified: false,
  },
  {
    id: 3,
    type: FeedItemType.User,
    author: { en: "Anonymous User", ta: "அடையாளம் தெரியாத பயனர்" },
    content: { en: "Waterlogging reported in Rainbow Nagar. Water is knee-deep.", ta: "ரெயின்போ நகரில் தண்ணீர் தேங்கியுள்ளது. முழங்கால் அளவு தண்ணீர் உள்ளது." },
    timestamp: "4h ago",
    icon: UsersIcon,
    verified: false,
  },
];

export const SURVIVAL_GUIDES_DATA: SurvivalGuide[] = [
  {
    id: 'cyclone',
    title: { en: "Cyclone", ta: "புயல்" },
    icon: ShieldAlertIcon,
    dos: {
      title: { en: "Before the Cyclone", ta: "புயலுக்கு முன்" },
      points: [
        { icon: '🔋', text: { en: "Charge all electronic devices.", ta: "அனைத்து மின்னணு சாதனங்களையும் சார்ஜ் செய்யவும்." } },
        { icon: '📦', text: { en: "Keep an emergency kit ready.", ta: "அவசரகால பெட்டியை தயாராக வைக்கவும்." } },
        { icon: '📰', text: { en: "Stay informed through official news.", ta: "அதிகாரப்பூர்வ செய்திகள் மூலம் தகவல் தெரிந்து கொள்ளுங்கள்." } },
        { icon: '🏠', text: { en: "Secure loose items outside your house.", ta: "வீட்டிற்கு வெளியே உள்ள தளர்வான பொருட்களை பாதுகாக்கவும்." } },
      ],
    },
    donts: {
      title: { en: "During the Cyclone", ta: "புயலின் போது" },
      points: [
        { icon: '🚶', text: { en: "Don't go outside.", ta: "வெளியே செல்ல வேண்டாம்." } },
        { icon: ' rumours', text: { en: "Don't spread rumours.", ta: "வதந்திகளை பரப்ப வேண்டாம்." } },
        { icon: '🚗', text: { en: "Don't drive or ride any vehicle.", ta: "எந்த வாகனத்தையும் ஓட்ட வேண்டாம்." } },
        { icon: '🏢', text: { en: "Don't take shelter in old buildings.", ta: "பழைய கட்டிடங்களில் தஞ்சம் அடைய வேண்டாம்." } },
      ],
    }
  },
  {
    id: 'flood',
    title: { en: "Flood", ta: "வெள்ளம்" },
    icon: UsersIcon,
    dos: {
      title: { en: "During a Flood", ta: "வெள்ளத்தின் போது" },
      points: [
        { icon: '⚡', text: { en: "Turn off electricity and gas.", ta: "மின்சாரம் மற்றும் எரிவாயுவை அணைக்கவும்." } },
        { icon: '🔼', text: { en: "Move to a higher ground.", ta: "உயரமான இடத்திற்கு செல்லவும்." } },
        { icon: '💧', text: { en: "Drink boiled water.", ta: "கொதிக்க வைத்த நீரைக் குடிக்கவும்." } },
        { icon: '⚕️', text: { en: "Keep a first-aid kit handy.", ta: "முதலுதவி பெட்டியை கையில் வைத்திருக்கவும்." } },
      ],
    },
    donts: {
      title: { en: "During a Flood", ta: "வெள்ளத்தின் போது" },
      points: [
        { icon: '🌊', text: { en: "Don't walk through flowing water.", ta: "ஓடும் நீரில் நடக்க வேண்டாம்." } },
        { icon: '🍔', text: { en: "Don't eat food that has been in floodwater.", ta: "வெள்ள நீரில் இருந்த உணவை சாப்பிட வேண்டாம்." } },
        { icon: '🔌', text: { en: "Don't touch electrical equipment.", ta: "மின் சாதனங்களைத் தொட வேண்டாம்." } },
        { icon: '🚗', text: { en: "Don't drive into flooded areas.", ta: "வெள்ளம் பாதித்த பகுதிகளுக்கு வாகனம் ஓட்ட வேண்டாம்." } },
      ],
    }
  },
  {
    id: 'heatwave',
    title: { en: "Heatwave", ta: "வெப்ப அலை" },
    icon: HeartIcon,
    dos: {
      title: { en: "During a Heatwave", ta: "வெப்ப அலையின் போது" },
      points: [
        { icon: '💧', text: { en: "Drink plenty of water.", ta: "நிறைய தண்ணீர் குடிக்கவும்." } },
        { icon: '👕', text: { en: "Wear light-colored, loose cotton clothes.", ta: "வெளிர் நிற, தளர்வான பருத்தி ஆடைகளை அணியுங்கள்." } },
        { icon: '🏠', text: { en: "Stay indoors in cool places.", ta: "குளிர்ந்த இடங்களில் வீட்டிற்குள் இருங்கள்." } },
        { icon: '🍉', text: { en: "Eat fruits with high water content.", ta: "அதிக நீர்ச்சத்து உள்ள பழங்களை உண்ணுங்கள்." } },
      ],
    },
    donts: {
      title: { en: "During a Heatwave", ta: "வெப்ப அலையின் போது" },
      points: [
        { icon: '☀️', text: { en: "Don't go out in the sun, especially in the afternoon.", ta: "வெயிலில் வெளியே செல்ல வேண்டாம், குறிப்பாக மதியம்." } },
        { icon: '☕', text: { en: "Don't drink alcohol, tea, or coffee.", ta: "மது, தேநீர், அல்லது காபி குடிக்க வேண்டாம்." } },
        { icon: ' strenuous', text: { en: "Don't perform strenuous activities.", ta: "கடினமான செயல்களைச் செய்ய வேண்டாம்." } },
        { icon: '👶', text: { en: "Don't leave children or pets in parked vehicles.", ta: "நிறுத்தப்பட்ட வாகனங்களில் குழந்தைகளையோ செல்லப்பிராணிகளையோ விட வேண்டாம்." } },
      ],
    }
  }
];

export const VOLUNTEER_NEEDS_DATA: VolunteerNeed[] = [
  { id: 1, title: { en: "Food Packet Distribution", ta: "உணவுப் பொட்டல விநியோகம்" }, description: { en: "Need volunteers to distribute food packets in Lawspet area.", ta: "லாஸ்பேட்டை பகுதியில் உணவுப் பொட்டலங்களை விநியோகிக்க தன்னார்வலர்கள் தேவை." }, status: VolunteerNeedStatus.Urgent },
  { id: 2, title: { en: "Shelter Management", ta: "முகாம் மேலாண்மை" }, description: { en: "Help needed to manage the crowd and supplies at the Govt. Boys School shelter.", ta: "அரசு ஆண்கள் பள்ளி முகாமில் கூட்டத்தையும் பொருட்களையும் நிர்விக்க உதவி தேவை." }, status: VolunteerNeedStatus.Pending },
  { id: 3, title: { en: "Medical Aid Support", ta: "மருத்துவ உதவி ஆதரவு" }, description: { en: "Assisted the medical team at the community hall.", ta: "சமுதாய கூடத்தில் மருத்துவக் குழுவிற்கு உதவியது." }, status: VolunteerNeedStatus.Met },
];

export const MENTAL_HEALTH_RESOURCES_DATA: MentalHealthResource[] = [
  { name: { en: "State Mental Health Helpline", ta: "மாநில மனநல உதவி எண்" }, number: "104" },
  { name: { en: "Tele-MANAS Helpline", ta: "டெலி-மானஸ் உதவி எண்" }, number: "14416" },
];

export const CALMING_CONTENT_DATA: CalmingContent[] = [
    { quote: { en: "This too shall pass.", ta: "இதுவும் கடந்து போகும்." }, author: { en: "Persian adage", ta: "பாரசீக பழமொழி" } },
    { quote: { en: "In the middle of difficulty lies opportunity.", ta: "கடினத்தின் நடுவில் வாய்ப்பு உள்ளது." }, author: { en: "Albert Einstein", ta: "ஆல்பர்ட் ஐன்ஸ்டீன்" } },
    { quote: { en: "The oak fought the wind and was broken, the willow bent when it must and survived.", ta: "ஓக் மரம் காற்றுடன் சண்டையிட்டு உடைந்தது, வில்லோ மரம் வளைந்து கொடுத்து உயிர் தப்பியது." }, author: { en: "Robert Jordan", ta: "ராபர்ட் ஜோர்டான்" } },
    { quote: { en: "Fear is a reaction. Courage is a decision.", ta: "பயம் ஒரு எதிர்வினை. தைரியம் ஒரு முடிவு." }, author: { en: "Winston Churchill", ta: "வின்ஸ்டன் சர்ச்சில்" } },
];