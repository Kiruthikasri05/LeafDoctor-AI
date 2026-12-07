import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      nav: {
        dashboard: 'Dashboard',
        history: 'History',
        stats: 'Statistics',
        details: 'Details',
        translate: 'Translate'
      },
      stats: {
        title: 'Disease Statistics Dashboard',
        subtitle: 'Eco-System Health Analytics',
        totalScans: 'Total Scans',
        diseasesFound: 'Diseases Found',
        healthyPlants: 'Healthy Plants',
        mostCommonDisease: 'Most Common Disease',
        mostScannedPlant: 'Most Scanned Plant',
        avgConfidence: 'Avg Confidence',
        diseaseDistribution: 'Disease Distribution',
        affectedPlants: 'Most Affected Plants',
        activity: 'Daily Scan Activity',
        today: 'Today',
        last7Days: 'Last 7 Days',
        last30Days: 'Last 30 Days',
        allTime: 'All Time',
        download: 'Download Statistics PDF',
        scans: 'Scans',
        severityDistribution: 'Severity Distribution'
      },
      auth: {
        logout: 'Sign Out',
        account: 'Account',
        history: 'Prediction History'
      },
      dashboard: {
        title: 'Upload Leaf Image',
        subtitle: 'Please upload a clear image of the leaf to initiate diagnostic AI analysis.',
        button: 'Capture / Select Image',
        camera: 'Open Camera',
        analyzing: 'Plant Analysis in Progress...',
        confidence: 'Confidence Score',
        pathogen: 'PATHOGEN DETECTED',
        healthy: 'HEALTHY',
        description: 'AI Description',
        plant: 'PLANT',
        leaf: 'LEAF',
        disease: 'DISEASE',
        immediate: 'Immediate Solution',
        prevention: 'Prevention Strategy',
        maintenance: 'Maintenance Routine',
        analysisTitle: 'Disease Condition Analysis',
        infection: 'Infection Level',
        severity: 'Severity Status',
        mild: 'Small disease detected',
        moderate: 'Disease spreading slowly',
        severe: 'Immediate treatment needed',
        veryMild: 'Very minor issues found',
        critical: 'Extremely high risk - Immediate action!',
        spreadLevel: 'Disease Spread Level',
        outOf100: 'out of 100%',
        infectionExplanation: 'The disease currently affects about {{percentage}}% of the leaf area.',
        highRisk: 'HIGH RISK ALERT',
        immediateAction: 'Immediate action required to prevent spread.',
        recommendation: 'Recommended Action',
        mildTooltip: 'Small affected area.',
        moderateTooltip: 'Disease may spread if untreated.',
        severeTooltip: 'High risk to plant health.',
        veryMildTooltip: 'Minimal disease presence.',
        criticalTooltip: 'Plant life at high risk.'
      },
      history: {
        title: 'History',
        archive: 'Diagnostic Archives',
        clear: 'Clear All',
        empty: 'No Previous Reports Found',
        emptySub: 'Start by scanning plant leaves on the dashboard to build your diagnostic history.',
        view: 'View Audit'
      },
       details: {
        report: 'Biological Audit Report',
        noData: 'No Analysis Data Available',
        noDataSub: 'Please upload and analyze a leaf image first to view detailed reports.',
        strategy: 'Strategy & Remediation',
        prevention: 'Structural Prevention',
        maintenance: 'Maintenance Protocol',
        restricted: 'Restricted Actions',
        causes: 'Probable Causes',
        fertilizers: 'Recommended Fertilizers',
        severity: 'Severity Level',
        infection: 'Estimated Infection',
        mild: 'Mild',
        moderate: 'Moderate',
        severe: 'Severe',
        highRisk: 'High Risk Alert',
        immediateAction: 'Immediate action required to prevent spread.',
        analysisTitle: 'Disease Severity Analysis',
        recommendation: 'Recommendation'
      },
      fertilizer: {
        title: 'Recommended Fertilizers',
        organic: 'Organic',
        chemical: 'Chemical',
        bio: 'Bio Fertilizer',
        name: 'Fertilizer',
        type: 'Type',
        usage: 'Usage',
        quantity: 'Quantity',
        time: 'Apply Time',
        precaution: 'Precaution',
        download: 'Download Fertilizer Guide PDF',
        healthyTitle: 'Suggested Growth Fertilizers'
      },
      footer: {
        division: 'LeafDoctor AI Biological Audit Division',
        tagline: 'Empowering ecological intelligence through vision-based AI since 2026'
      },
      messages: {
        success: 'Biological Audit Report Saved Locally',
        error: 'An unexpected error occurred',
        clearSuccess: 'History cleared successfully',
        noData: 'No analysis data available to save',
        analyzing: 'Analyzing Image...',
        translating: 'Applying Language Pack...'
      },
      report: {
        title: 'LeafDoctor AI Plant Disease Report',
        plant: 'Plant',
        leaf: 'Leaf',
        disease: 'Disease',
        status: 'Status',
        confidence: 'Confidence',
        summary: 'Summary',
        date: 'Date',
        footer: 'Generated by LeafDoctor AI'
      },
      buttons: {
        start: 'START DIAGNOSTIC',
        reupload: 'RE-UPLOAD',
        rescan: 'RE-SCAN SAMPLE',
        save: 'SAVE REPORT'
      },
      chatbot: {
        title: 'AI Farmer Assistant',
        welcome: 'Hello Farmer 🌱\nI am your AI Farming Assistant.\nAsk me anything about plant diseases, fertilizers, pests, or crop care.',
        placeholder: 'Ask a question...',
        typing: 'AI is typing...',
        suggestions: {
          disease: 'How to prevent leaf disease?',
          fertilizer: 'Best fertilizer for tomato?',
          pest: 'Organic pest control',
          watering: 'Watering tips',
          soil: 'Soil health'
        }
      },
      weather: {
        title: 'Weather Disease Risk Alert',
        temp: 'Temperature',
        humidity: 'Humidity',
        rain: 'Rain Probability',
        wind: 'Wind Speed',
        risk: 'Disease Risk',
        low: 'LOW RISK',
        medium: 'MEDIUM RISK',
        high: 'HIGH RISK',
        critical: 'CRITICAL RISK',
        recommendation: 'Recommendation',
        detecting: 'Detecting Location...',
        manualCity: 'Enter City Name',
        update: 'Update Weather'
      }
    }
  },
  ta: {
    translation: {
      nav: {
        dashboard: 'முகப்பு',
        history: 'வரலாறு',
        stats: 'புள்ளியியல்',
        details: 'விவரங்கள்',
        translate: 'மொழிமாற்றம்'
      },
      stats: {
        title: 'நோய் புள்ளியியல் டாஷ்போர்டு',
        subtitle: 'சுற்றுச்சூழல் சுகாதார பகுப்பாய்வு',
        totalScans: 'மொத்த ஸ்கேன்கள்',
        diseasesFound: 'கண்டறியப்பட்ட நோய்கள்',
        healthyPlants: 'ஆரோக்கியமான தாவரங்கள்',
        mostCommonDisease: 'அதிகமான நோய்',
        mostScannedPlant: 'அதிகமாக ஸ்கேன் செய்யப்பட்ட தாவரம்',
        avgConfidence: 'சராசரி நம்பிக்கை',
        diseaseDistribution: 'நோய் பரவல்',
        affectedPlants: 'பாதிக்கப்பட்ட தாவரங்கள்',
        activity: 'தினசரி ஸ்கேன் செயல்பாடு',
        today: 'இன்று',
        last7Days: 'கடந்த 7 நாட்கள்',
        last30Days: 'கடந்த 30 நாட்கள்',
        allTime: 'எல்லா நேரமும்',
        download: 'புள்ளியியல் PDF பதிவிறக்கம்',
        scans: 'ஸ்கேன்கள்',
        severityDistribution: 'தீவிர பரவல்'
      },
      auth: {
        logout: 'வெளியேறு',
        account: 'கணக்கு',
        history: 'கணிப்பு வரலாறு'
      },
      dashboard: {
        title: 'இலை படத்தை பதிவேற்றவும்',
        subtitle: 'நோய் கண்டறியும் AI பகுப்பாய்வைத் தொடங்க இலையின் தெளிவான ஒரு படத்தை பதிவேற்றவும்.',
        button: 'படம் எடுக்கவும் / தேர்ந்தெடுக்கவும்',
        camera: 'கேமரா திறக்கவும்',
        analyzing: 'தாவர பகுப்பாய்வு நடக்கிறது...',
        confidence: 'நம்பிக்கை சதவீதம்',
        pathogen: 'நோய் கிருமி கண்டறியப்பட்டது',
        healthy: 'ஆரோக்கியமானது',
        description: 'AI விளக்கம்',
        plant: 'தாவரம்',
        leaf: 'இலை',
        disease: 'நோய்',
        immediate: 'உடனடி தீர்வு',
        prevention: 'தடுப்பு முறை',
        maintenance: 'பராமரிப்பு முறை',
        analysisTitle: 'நோய் நிலை ஆய்வு',
        infection: 'பாதிப்பு அளவு',
        severity: 'பாதிப்பு நிலை',
        mild: 'ஆரம்ப நிலை பாதிப்பு',
        moderate: 'நோய் மெதுவாக பரவுகிறது',
        severe: 'உடனடி சிகிச்சை தேவை',
        veryMild: 'மிகக் குறைந்த பாதிப்பு',
        critical: 'மிகவும் ஆபத்தான நிலை - உடனே கவனிக்கவும்!',
        spreadLevel: 'நோய் பரவல் அளவு',
        outOf100: '100% இல்',
        infectionExplanation: 'இந்த நோய் தற்போது இலையின் பரப்பளவில் சுமார் {{percentage}}% பாதித்துள்ளது.',
        highRisk: 'அதிக ஆபத்து எச்சரிக்கை',
        immediateAction: 'பயிரைப் பாதுகாக்க உடனடி நடவடிக்கை தேவை.',
        recommendation: 'பரிந்துரைக்கப்பட்ட நடவடிக்கை',
        mildTooltip: 'சிறிய அளவிலான பாதிப்பு',
        moderateTooltip: 'சிகிச்சை அளிக்கப்படாவிட்டால் நோய் பரவக்கூடும்.',
        severeTooltip: 'தாவர ஆரோக்கியத்திற்கு அதிக ஆபத்து.',
        veryMildTooltip: 'குறைந்த அளவிலான நோய் இருப்பு.',
        criticalTooltip: 'தாவர உயிர் அதிக ஆபத்தில் உள்ளது.'
      },
      history: {
        title: 'வரலாறு',
        archive: 'கண்டறியும் காப்பகங்கள்',
        clear: 'அனைத்தையும் நீக்கு',
        empty: 'முந்தைய அறிக்கைகள் எதுவும் இல்லை',
        emptySub: 'உங்கள் வரலாற்றை உருவாக்க முகப்பில் இலைகளை ஸ்கேன் செய்யத் தொடங்குங்கள்.',
        view: 'விவரங்களைக் காண்க'
      },
      details: {
        report: 'உயிரியல் ஆய்வு அறிக்கை',
        noData: 'பகுப்பாய்வு தரவு இல்லை',
        noDataSub: 'விவரமான அறிக்கைகளைப் பார்க்க முதலில் ஒரு இலை படத்தை பதிவேற்றி பகுப்பாய்வு செய்யவும்.',
        strategy: 'தீர்வு மற்றும் பரிகாரம்',
        prevention: 'தடுப்பு முறைகள்',
        maintenance: 'பராமரிப்பு நெறிமுறை',
        restricted: 'தடைசெய்யப்பட்ட செயல்கள்',
        causes: 'சாத்தியமான காரணங்கள்',
        fertilizers: 'பரிந்துரைக்கப்பட்ட உரங்கள்',
        severity: 'தீவிர நிலை',
        infection: 'மதிப்பிடப்பட்ட தொற்று',
        mild: 'மிதமான',
        moderate: 'நடுத்தர',
        severe: 'கடுமையான',
        highRisk: 'அதிக அபாய எச்சரிக்கை',
        immediateAction: 'உடனடி நடவடிக்கை எடுக்கவும்',
        viewReport: 'முழு அறிக்கையைக் காண்க',
      },
      chat: {
        title: 'தாவர பராமரிப்பு ஆலோசகர்',
        subtitle: 'நோய்கள், உரங்கள் அல்லது வளர்ச்சி குறிப்புகள் பற்றி கேளுங்கள்',
        start: 'உரையாடலைத் தொடங்குங்கள்',
        placeholder: 'கேள்வியைக் கேளுங்கள்...',
        typing: 'AI பதிலளிக்கிறது...',
        suggestions: {
          disease: 'இலை நோயைத் தடுப்பது எப்படி?',
          fertilizer: 'தக்காளிக்கு சிறந்த உரம் எது?',
          pest: 'இயற்கை பூச்சி கட்டுப்பாடு',
          watering: 'தண்ணீர் ஊற்றும் குறிப்புகள்',
          soil: 'மண் ஆரோக்கியம்'
        }
      },
      weather: {
        title: 'வானிலை நோய் அபாய எச்சரிக்கை',
        temp: 'வெப்பநிலை',
        humidity: 'ஈரப்பதம்',
        rain: 'மழை வாய்ப்பு',
        wind: 'காற்றின் வேகம்',
        risk: 'நோய் அபாயம்',
        low: 'குறைந்த அபாயம்',
        medium: 'மிதமான அபாயம்',
        high: 'அதிக அபாயம்',
        critical: 'மிகவும் ஆபத்தான நிலை',
        recommendation: 'பரிந்துரை',
        detecting: 'இடத்தை கண்டறிகிறது...',
        manualCity: 'நகரத்தின் பெயரை உள்ளிடவும்',
        update: 'வானிலையை புதுப்பிக்கவும்'
      }
    }
  },
  hi: {
    translation: {
      nav: {
        dashboard: 'डैशबोर्ड',
        history: 'इतिहास',
        stats: 'आंकड़े',
        details: 'विवरण',
        translate: 'अनुवाद'
      },
      stats: {
        title: 'रोग सांख्यिकी डैशबोर्ड',
        subtitle: 'पारिस्थितिकी तंत्र स्वास्थ्य विश्लेषण',
        totalScans: 'कुल स्कैन',
        diseasesFound: 'पाए गए रोग',
        healthyPlants: 'स्वस्थ पौधे',
        mostCommonDisease: 'सबसे आम रोग',
        mostScannedPlant: 'सर्वाधिक स्कैन किया गया पौधा',
        avgConfidence: 'औसत सटीकता',
        diseaseDistribution: 'रोग वितरण',
        affectedPlants: 'सर्वाधिक प्रभावित पौधे',
        activity: 'दैनिक स्कैन गतिविधि',
        today: 'आज',
        last7Days: 'पिछले 7 दिन',
        last30Days: 'पिछले 30 दिन',
        allTime: 'कुल समय',
        download: 'सांख्यिकी PDF डाउनलोड करें',
        scans: 'स्कैन',
        severityDistribution: 'गंभीरता वितरण'
      },
      auth: {
        logout: 'साइन आउट',
        account: 'खाता',
        history: 'पूर्वानुमान इतिहास'
      },
      dashboard: {
        title: 'पत्ती की छवि अपलोड करें',
        subtitle: 'नैदानिक AI विश्लेषण शुरू करने के लिए कृपया पत्ती की एक स्पष्ट छवि अपलोड करें।',
        button: 'छवि लें / चुनें',
        camera: 'कैமरा खोलें',
        analyzing: 'पौधे का विश्लेषण जारी है...',
        confidence: 'सटीकता स्कोर',
        pathogen: 'रोगजनक का पता चला',
        healthy: 'स्वस्थ',
        description: 'AI विवरण',
        plant: 'पौधा',
        leaf: 'पत्ती',
        disease: 'रोग',
        immediate: 'तत्काल समाधान',
        prevention: 'रोकथाम रणनीति',
        maintenance: 'रखरखाव दिनचर्या',
        analysisTitle: 'रोग की स्थिति का विश्लेषण',
        infection: 'संक्रमण का स्तर',
        severity: 'गंभीरता की स्थिति',
        mild: 'कम बीमारी पाई गई',
        moderate: 'बीमारी धीरे-धीरे फैल रही है',
        severe: 'तत्काल उपचार की आवश्यकता',
        veryMild: 'बहुत मामूली लक्षण मिले',
        critical: 'अत्यंत गंभीर - तुरंत कार्रवाई करें!',
        spreadLevel: 'बीमारी फैलने का स्तर',
        outOf100: '100% में से',
        infectionExplanation: 'बीमारी वर्तमान में पत्ती के लगभग {{percentage}}% क्षेत्र को प्रभावित कर रही है।',
        highRisk: 'उच्च जोखिम अलर्ट',
        immediateAction: 'फैलने से रोकने के लिए तुरंत कदम उठाएं.',
        recommendation: 'अनुशंसित कार्यवाही',
        mildTooltip: 'छोटा प्रभावित क्षेत्र।',
        moderateTooltip: 'इलाज न होने पर बीमारी फैल सकती है।',
        severeTooltip: 'पौधे के स्वास्थ्य के लिए उच्च जोखिम।',
        veryMildTooltip: 'न्यूनतम बीमारी की उपस्थिति।',
        criticalTooltip: 'पौधे का जीवन उच्च जोखिम में।'
      },
      fertilizer: {
        title: 'अनुशंसित उर्वरक',
        organic: 'जैविक',
        chemical: 'रासायनिक',
        bio: 'बायो उर्वरक',
        name: 'उर्वरक',
        type: 'प्रकार',
        usage: 'उपयोग विधि',
        quantity: 'मात्रा',
        time: 'लगाने का समय',
        precaution: 'सावधानी',
        download: 'उर्वरक गाइड PDF डाउनलोड करें',
        healthyTitle: 'सुझाए गए विकास उर्वरक'
      },
      history: {
        title: 'इतिहास',
        archive: 'नैदानिक पुरालेख',
        clear: 'सभी हटाएं',
        empty: 'कोई पिछला रिकॉर्ड नहीं मिला',
        emptySub: 'अपना इतिहास बनाने के लिए डैशबोर्ड पर पत्तियों को स्कैन करें।',
        view: 'ऑडिट देखें'
      },
      details: {
        report: 'जैविक ऑडिट रिपोर्ट',
        noData: 'कोई विश्लेषण डेटा उपलब्ध नहीं है',
        noDataSub: 'विस्तृत रिपोर्ट देखने के लिए कृपया पहले एक छवि अपलोड करें।',
        strategy: 'रणनीति और उपचार',
        prevention: 'संरचनात्मक रोकथाम',
        maintenance: 'रखरखाव प्रोटोकॉल',
        restricted: 'प्रतिबंधित कार्य',
        causes: 'संभावित कारण',
        fertilizers: 'अनुशंसित उर्वरक',
        severity: 'गंभीरता स्तर',
        infection: 'अनुमानित संक्रमण',
        mild: 'हल्का',
        moderate: 'मध्यम',
        severe: 'गंभीर',
        highRisk: 'उच्च जोखिम अलर्ट',
        immediateAction: 'तत्काल कार्रवाई आवश्यक',
        viewReport: 'पूरी रिपोर्ट देखें'
      },
      footer: {
        division: 'LeafDoctor AI जैविक ऑडिट विभाग',
        tagline: '2026 से विजन-आधारित AI के माध्यम से पारिस्थितिक बुद्धिमत्ता को सशक्त बनाना'
      },
      messages: {
        success: 'आडिट रिपोर्ट सफलतापूर्वक सहेजी गई',
        error: 'एक अप्रत्याशित त्रुटि हुई',
        clearSuccess: 'इतिहास सफलतापूर्वक साफ़ किया गया',
        noData: 'सहेजने के लिए कोई डेटा उपलब्ध नहीं है',
        analyzing: 'छवि का विश्लेषण हो रहा है...',
        translating: 'भाषा पैक लागू हो रहा है...'
      },
      report: {
        title: 'पौधों के रोग की रिपोर्ट',
        plant: 'पौधा',
        leaf: 'पत्ती',
        disease: 'रोग',
        status: 'स्थिति',
        confidence: 'आत्मविश्वास',
        summary: 'सारांश',
        date: 'दिनांक',
        footer: 'LeafDoctor AI द्वारा निर्मित'
      },
      buttons: {
        start: 'विश्लेषण शुरू करें',
        reupload: 'पुनः अपलोड करें',
        rescan: 'पुनः स्कैन करें',
        save: 'रिपोर्ट सहेजें'
      },
      chatbot: {
        title: 'AI किसान सहायक',
        welcome: 'नमस्ते किसान 🌱\nमैं आपका AI किसान सहायक हूँ।\nपौधों की बीमारियों, उर्वरकों, कीटों या फसल की देखभाल के बारे में मुझसे कुछ भी पूछें।',
        placeholder: 'एक प्रश्न पूछें...',
        typing: 'AI टाइप कर रहा है...',
        suggestions: {
          disease: 'पत्ती रोग को कैसे रोकें?',
          fertilizer: 'टमाटर के लिए सबसे अच्छा उर्वरक कौन सा है?',
          pest: 'जैविक कीट नियंत्रण',
          watering: 'पानी देने के टिप्स',
          soil: 'मिट्टी का स्वास्थ्य'
        }
      },
      weather: {
        title: 'मौसम आधारित रोग जोखिम अलर्ट',
        temp: 'तापमान',
        humidity: 'नमी',
        rain: 'बारिश की संभावना',
        wind: 'हवा की गति',
        risk: 'रोग जोखिम',
        low: 'कम जोखिम',
        medium: 'मध्यम जोखिम',
        high: 'उच्च जोखिम',
        critical: 'गंभीर जोखिम',
        recommendation: 'सिफारिश',
        detecting: 'स्थान का पता लगा रहा है...',
        manualCity: 'शहर का नाम दर्ज करें',
        update: 'मौसम अपडेट करें'
      }
    }
  },
  mr: {
    translation: {
      nav: {
        dashboard: 'डॅशボード',
        history: 'इतिहास',
        stats: 'सांख्यिकी',
        details: 'तपशील',
        translate: 'भाषांतर'
      },
      stats: {
        title: 'रोग सांख्यिकी डॅशबोर्ड',
        subtitle: 'पर्यावरण आरोग्य विश्लेषण',
        totalScans: 'एकूण स्कॅन',
        diseasesFound: 'आढळलेले रोग',
        healthyPlants: 'निरोगी रोपे',
        mostCommonDisease: 'सर्वात सामान्य रोग',
        mostScannedPlant: 'सर्वात जास्त स्कॅन केलेले रोप',
        avgConfidence: 'सरासरी खात्री',
        diseaseDistribution: 'रोग वितरण',
        affectedPlants: 'सर्वाधिक प्रभावित रोपे',
        activity: 'दैनिक स्कॅन क्रियाकलाप',
        today: 'आज',
        last7Days: 'मागील ७ दिवस',
        last30Days: 'मागील ३० दिवस',
        allTime: 'सर्व वेळ',
        download: 'सांख्यिकी PDF डाउनलोड करा',
        scans: 'स्कॅन',
        severityDistribution: 'गंभीरता वितरण'
      },
      auth: {
        logout: 'साइन आउट',
        account: 'खाते',
        history: 'निदान इतिहास'
      },
      dashboard: {
        title: 'पानाचे चित्र अपलोड करा',
        subtitle: 'निदान करण्यासाठी एआय (AI) विश्लेषण सुरू करण्याकरिता कृपया पानाचे स्पष्ट चित्र अपलोड करा.',
        button: 'फोटो काढा / निवडा',
        camera: 'कॅमेरा उघडा',
        analyzing: 'रोपाचे विश्लेषण सुरू आहे...',
        confidence: 'खात्रीशीरपणा स्कोर',
        pathogen: 'रोगजनक आढळले',
        healthy: 'निरोगी',
        description: 'एआय विवरण',
        plant: 'रोप / वनस्पती',
        leaf: 'पान',
        disease: 'रोग',
        immediate: 'त्वरित उपाय',
        prevention: 'प्रतिबंधात्मक धोरण',
        maintenance: 'देखभाल दिनचर्या',
        analysisTitle: 'रोगाच्या स्थितीचे विश्लेषण',
        infection: 'संसर्गाची पातळी',
        severity: 'गंभीरतेची स्थिती',
        mild: 'कमी रोग आढळला',
        moderate: 'रोग हळूहळू पसरत आहे',
        severe: 'तात्काळ उपचारांची गरज',
        highRisk: 'धोक्याचा इशारा',
        immediateAction: 'पसरण्यापासून रोखण्यासाठी त्वरित पावले उचला.',
        recommendation: 'शिफारस केलेली कृती',
        mildTooltip: 'लहान प्रभावित क्षेत्र.',
        moderateTooltip: 'उपचार न केल्यास रोग पसरू शकतो.',
        severeTooltip: 'रोपाच्या आरोग्यासाठी मोठा धोका.'
      },
      history: {
        title: 'इतिहास',
        archive: 'निदान विलेखागार',
        clear: 'सर्व हटवा',
        empty: 'मागील कोणतेही अहवाल आढळले नाहीत',
        emptySub: 'तुमचा इतिहास तयार करण्यासाठी डॅशबोर्डवर पानांचे स्कॅनिंग सुरू करा.',
        view: 'ऑडिट पहा'
      },
      details: {
        report: 'जैविक ऑडिट रिपोर्ट',
        noData: 'विश्लेषण डेटा उपलब्ध नाही',
        noDataSub: 'अहवाल पाहण्यासाठी कृपया प्रथम पानाचे चित्र अपलोड करा.',
        strategy: 'धोरण आणि उपाय',
        prevention: 'प्रतिबंधात्मक उपाय',
        maintenance: 'देखभाल प्रोटोकॉल',
        restricted: 'प्रतिबंधित कृती',
        causes: 'संभाव्य कारणे'
      },
      footer: {
        division: 'LeafDoctor AI जैविक ऑडिट विभाग',
        tagline: '२०२६ पासून विजन-आधारित एआय द्वारे वनस्पती पर्यावरणाचे सक्षमीकरण'
      },
      messages: {
        success: 'ऑडिट अहवाल यशस्वीरीत्या जतन केला',
        error: 'काहीतरी त्रुटी आली',
        clearSuccess: 'इतिहास यशस्वीरीत्या हटवला',
        noData: 'जतन करण्यासाठी कोणताही डेटा उपलब्ध नाही',
        analyzing: 'चित્રાचे विश्लेषण होत आहे...',
        translating: 'भाषा संच लागू करत आहे...'
      },
      report: {
        title: 'वनस्पती रोग अहवाल',
        plant: 'वनस्पती',
        leaf: 'पान',
        disease: 'रोग',
        status: 'स्थिती',
        confidence: 'खात्री',
        summary: 'सारांश',
        date: 'दिनांक',
        footer: 'LeafDoctor AI द्वारे व्युत्पन्न'
      },
      buttons: {
        start: 'विश्लेषण सुरू करा',
        reupload: 'पुन्हा अपलोड करा',
        rescan: 'पुन्हा स्कॅन करा',
        save: 'अहवाल जतन करा'
      },
      chatbot: {
        title: 'AI शेतकरी सहायक',
        welcome: 'नमस्ते शेतकरी 🌱\nमी तुमचा AI शेतकरी सहायक आहे.\nवनस्पतींचे रोग, खते, कीटक किंवा पिकांची काळजी याबद्दल मला काहीही विचारा.',
        placeholder: 'एक प्रश्न विचारा...',
        typing: 'AI टाईपिंग करत आहे...',
        suggestions: {
          disease: 'पानांचे रोग कसे थांबवायचे?',
          fertilizer: 'टोमॅटोसाठी सर्वोत्तम खत कोणते?',
          pest: 'सेंद्रिय कीड नियंत्रण',
          watering: 'पाणी देण्याच्या टिप्स',
          soil: 'मातीचे आरोग्य'
        }
      }
    }
  },
  te: {
    translation: {
      nav: {
        dashboard: 'డాష్‌బోర్డ్',
        history: 'చరిత్ర',
        stats: 'గణాంకాలు',
        details: 'వివరాలు',
        translate: 'అనువాదం'
      },
      stats: {
        title: 'వ్యాధి గణాంకాల డాష్‌బోర్డ్',
        subtitle: 'పర్యావరణ ఆరోగ్య విశ్లేషణ',
        totalScans: 'మొత్తం స్కాన్‌లు',
        diseasesFound: 'కనుగొనబడిన వ్యాధులు',
        healthyPlants: 'ఆరోగ్యకరమైన మొక్కలు',
        mostCommonDisease: 'అత్యంత సాధారణ వ్యాధి',
        mostScannedPlant: 'ఎక్కువగా స్కాన్ చేసిన మొక్క',
        avgConfidence: 'సగటు ఖచ్చితత్వం',
        diseaseDistribution: 'వ్యాధి పంపిణీ',
        affectedPlants: 'అత్యధికంగా ప్రభావితమైన మొక్కలు',
        activity: 'రోజువారీ స్కాన్ కార్యకలాపాలు',
        today: 'నేడు',
        last7Days: 'గత 7 రోజులు',
        last30Days: 'గత 30 రోజులు',
        allTime: 'మొత్తం కాలం',
        download: 'గణాంకాల PDF ని డౌన్‌లోడ్ చేయండి',
        scans: 'స్కాన్‌లు',
        severityDistribution: 'తీవ్రత పంపిణీ'
      },
      auth: {
        logout: 'సైన్ అవుట్',
        account: 'ఖాతా',
        history: 'నిర్ధారణ చరిత్ర'
      },
      dashboard: {
        title: 'ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి',
        subtitle: 'నిర్ధారణ AI విశ్లేషణను ప్రారంభించడానికి దయచేసి ఆకు యొక్క స్పష్టమైన చిత్రాన్ని అప్‌లోడ్ చేయండి.',
        button: 'ఫోటో తీయండి / ఎంచుకోండి',
        camera: 'కెమెరా తెరువు',
        analyzing: 'మొక్క విశ్లేషణ జరుగుతోంది...',
        confidence: 'ఖచ్చితత్వ స్కోరు',
        pathogen: 'వ్యాధి కారకం కనుగొనబడింది',
        healthy: 'ఆరోగ్యకరమైనది',
        description: 'AI వివరణ',
        plant: 'మొక్క',
        leaf: 'ఆకు',
        disease: 'వ్యాధి',
        immediate: 'తక్షణ పరిష్కారం',
        prevention: 'నివారణ వ్యూహం',
        maintenance: 'నిర్వహణ దినచర్య',
        analysisTitle: 'వ్యాధి పరిస్థితి విశ్లేషణ',
        infection: 'ఇన్ఫెక్షన్ స్థాయి',
        severity: 'తీవ్రత పరిస్థితి',
        mild: 'తక్కువ వ్యాధి కనుగొనబడింది',
        moderate: 'వ్యాధి నెమ్మదిగా వ్యాపిస్తోంది',
        severe: 'వెంటనే చికిత్స అవసరం',
        veryMild: 'చాలా స్వల్ప ఫలితాలు కనిపించాయి',
        critical: 'అత్యంత రిస్క్ అలర్ట్',
        spreadLevel: 'వ్యాధి వ్యాప్తి స్థాయి',
        outOf100: '100% లో',
        infectionExplanation: 'ఈ వ్యాధి ప్రస్తుతం ఆకు వైశాల్యంలో {{percentage}}% ని ప్రభావితం చేస్తోంది.',
        highRisk: 'అధిక రిస్క్ అలర్ట్',
        immediateAction: 'వ్యాపించకుండా ఉండటానికి వెంటనే చర్య తీసుకోండి.',
        recommendation: 'సిఫార్సు చేయబడిన చర్య',
        mildTooltip: 'చిన్న ప్రభావిత ప్రాంతం.',
        moderateTooltip: 'చికిత్స చేయకపోతే వ్యాధి వ్యాపించవచ్చు.',
        severeTooltip: 'మొక్కల ఆరోగ్యానికి అధిక ప్రమాదం.',
        veryMildTooltip: 'కనీస వ్యాధి ఉనికి.',
        criticalTooltip: 'మొక్క ప్రాణానికి ముప్పు.'
      },
      history: {
        title: 'చరిత్ర',
        archive: 'నిర్ధారణ ఆర్కైవ్స్',
        clear: 'అన్నీ తొలగించండి',
        empty: 'గత రిపోర్ట్‌లు ఏవీ లేవు',
        emptySub: 'మీ చరిత్రను రూపొందించడానికి డాష్‌బోర్డ్‌లో ఆకులను స్కాన్ చేయడం ప్రారంభించండి.',
        view: 'ఆడిట్ చూడండి'
      },
      details: {
        report: 'బయోలాజికల్ ఆడిట్ రిపోర్ట్',
        noData: 'విశ్లేషణ డేటా అందుబాటులో లేదు',
        noDataSub: 'రిపోర్ట్‌లను చూడటానికి దయచేసి మొదట చిత్రాన్ని అప్‌లోడ్ చేయండి.',
        strategy: 'వ్యూహం మరియు నివారణ',
        prevention: 'నివారణ చర్యలు',
        maintenance: 'నిర్వహణ ప్రోటోకాల్',
        restricted: 'నిషేధించబడిన చర్యలు',
        causes: 'సంభావ్య కారణాలు'
      },
      footer: {
        division: 'LeafDoctor AI బయోలాజికల్ ఆడిట్ విభాగం',
        tagline: '2026 నుండి AI ద్వారా పర్యావరణ పరిరక్షణ'
      },
      messages: {
        success: 'రిపోర్ట్ సేవ్ చేయబడింది',
        error: 'అనుకోని లోపం సంభవించింది',
        clearSuccess: 'చరిత్ర తొలగించబడింది',
        noData: 'సేవ్ చేయడానికి డేటా లేదు',
        analyzing: 'చిత్రాన్ని విశ్లేషిస్తోంది...',
        translating: 'భాషా ప్యాక్‌ను వర్తింపజేస్తోంది...'
      },
      report: {
        title: 'మొక్కల వ్యాధి నివేదిక',
        plant: 'మొక్క',
        leaf: 'ఆకు',
        disease: 'వ్యాధి',
        status: 'స్థితి',
        confidence: 'నమ్మకం',
        summary: 'సారాంశం',
        date: 'తేదీ',
        footer: 'లేఫ్ డాక్టర్ AI ద్వారా రూపొందించబడింది'
      },
      buttons: {
        start: 'విశ్లేషణ ప్రారంభించండి',
        reupload: 'మళ్ళీ అప్‌లోడ్ చేయండి',
        rescan: 'మళ్ళీ స్కాన్ చేయండి',
        save: 'రిపోర్ట్ సేవ్ చేయండి'
      },
      chatbot: {
        title: 'AI రైతు సహాయకుడు',
        welcome: 'నమస్తే రైతు 🌱\nనేను మీ AI రైతు సహాయకుడిని.\nమొక్కల వ్యాధులు, ఎరువులు, తెగుళ్లు లేదా పంట సంరక్షణ గురించి నన్ను ఏదైనా అడగండి.',
        placeholder: 'ఒక ప్రశ్న అడగండి...',
        typing: 'AI టైప్ చేస్తోంది...',
        suggestions: {
          disease: 'ఆకు వ్యాధిని ఎలా నివారించాలి?',
          fertilizer: 'టొమాటోకి ఉత్తమ ఎరువు ఏది?',
          pest: 'సేంద్రియ తెగుళ్ల నివారణ',
          watering: 'నీటి పారుదల చిట్కాలు',
          soil: 'నేల ఆరోగ్యం'
        }
      },
      weather: {
        title: 'వాతావరణ ఆధారిత వ్యాధి ప్రమాద హెచ్చరిక',
        temp: 'ఉష్ణోగ్రత',
        humidity: 'తేమ',
        rain: 'వర్షం పడే అవకాశం',
        wind: 'గాలి వేగం',
        risk: 'వ్యాధి ప్రమాదం',
        low: 'తక్కువ ప్రమాదం',
        medium: 'మధ్యస్థ ప్రమాదం',
        high: 'అధిక ప్రమాదం',
        critical: 'తీవ్రమైన ప్రమాదం',
        recommendation: 'సిఫార్సు',
        detecting: 'స్థానాన్ని గుర్తిస్తోంది...',
        manualCity: 'నగరం పేరును నమోదు చేయండి',
        update: 'వాతావరణాన్ని నవీకరించండి'
      }
    }
  },
  kn: {
    translation: {
      nav: {
        dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
        history: 'ಇತಿಹಾಸ',
        stats: 'ಅಂಕಿಅಂಶಗಳು',
        details: 'ವಿವರಗಳು',
        translate: 'ಅನುವಾದ'
      },
      stats: {
        title: 'ರೋಗಾಂಕಿಅಂಶಗಳ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
        subtitle: 'ಪರಿಸರ ವ್ಯವಸ್ಥೆಯ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ',
        totalScans: 'ಒಟ್ಟು ಸ್ಕ್ಯಾನ್‌ಗಳು',
        diseasesFound: 'ಕಂಡುಬಂದ ರೋಗಗಳು',
        healthyPlants: 'ಆರೋಗ್ಯಕರ ಸಸ್ಯಗಳು',
        mostCommonDisease: 'ಅತಿ ಹೆಚ್ಚು ಕಂಡುಬರುವ ರೋಗ',
        mostScannedPlant: 'ಅತಿ ಹೆಚ್ಚು ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಸಸ್ಯ',
        avgConfidence: 'ಸರಾಸರಿ ನಿಖರತೆ',
        diseaseDistribution: 'ರೋಗ ವಿತರಣೆ',
        affectedPlants: 'ಹೆಚ್ಚು ಬಾಧಿತ ಸಸ್ಯಗಳು',
        activity: 'ದೈನಂದಿನ ಸ್ಕ್ಯಾನ್ ಚಟುವಟಿಕೆ',
        today: 'ಇಂದು',
        last7Days: 'ಕಳೆದ 7 ದಿನಗಳು',
        last30Days: 'ಕಳೆದ 30 ದಿನಗಳು',
        allTime: 'ಒಟ್ಟು ಸಮಯ',
        download: 'ಅಂಕಿಅಂಶಗಳ PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
        scans: 'ಸ್ಕ್ಯಾನ್‌ಗಳು',
        severityDistribution: 'ತೀವ್ರತೆಯ ವಿತರಣೆ'
      },
      auth: {
        logout: 'ಸೈನ್ ಔಟ್',
        account: 'ಖಾತೆ',
        history: 'ನಿಶ್ಚಿತಾರ್ಥದ ಇತಿಹಾಸ'
      },
      dashboard: {
        title: 'ಎಲೆಯ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
        subtitle: 'AI ವಿಶ್ಲೇಷಣೆ ಪ್ರಾರಂಭಿಸಲು ಎಲೆಯ ಸ್ಪಷ್ಟ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
        button: 'ಫೋಟೋ ತೆಗೆಯಿರಿ / ಆರಿಸಿ',
        camera: 'ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ',
        analyzing: 'ಸಸ್ಯದ ವಿಶ್ಲೇಷಣೆ ನಡೆಯುತ್ತಿದೆ...',
        confidence: 'ನಿಖರತೆಯ ಸ್ಕೋರ್',
        pathogen: 'ರೋಗಕಾರಕ ಪತ್ತೆಯಾಗಿದೆ',
        healthy: 'ಆರೋಗ್ಯಕರವಾಗಿದೆ',
        description: 'AI ವಿವರಣೆ',
        plant: 'ಸಸ್ಯ',
        leaf: 'ಎಲೆ',
        disease: 'ರೋಗ',
        immediate: 'ತಕ್ಷಣದ ಪರಿಹಾರ',
        prevention: 'ತಡೆಗಟ್ಟುವ ತಂತ್ರ',
        maintenance: 'ನಿರ್ವಹಣೆಯ ದಿನಚರಿ',
        analysisTitle: 'ರೋಗದ ಸ್ಥಿತಿಯ ವಿಶ್ಲೇಷಣೆ',
        infection: 'ಸೋಂಕಿನ ಮಟ್ಟ',
        severity: 'ತೀವ್ರತೆಯ ಸ್ಥಿತಿ',
        mild: 'கடிಮೆ ರೋಗ ಪತ್ತೆಯಾಗಿದೆ',
        moderate: 'ರೋಗವು ನಿಧಾನವಾಗಿ ಹರಡುತ್ತಿದೆ',
        severe: 'ತಕ್ಷಣದ ಚಿಕಿತ್ಸೆ ಅಗತ್ಯವಿದೆ',
        veryMild: 'ಅತ್ಯಂತ ಸಣ್ಣ ಸಮಸ್ಯೆಗಳು ಕಂಡುಬಂದಿವೆ',
        critical: 'ಅತೀವ ಅಪಾಯಕಾರಿ - ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ!',
        spreadLevel: 'ರೋಗ ಹರಡುವ ಮಟ್ಟ',
        outOf100: '100% ರಲ್ಲಿ',
        infectionExplanation: 'ಈ ರೋಗವು ಪ್ರಸ್ತುತ ಎಲೆಯ ಸುಮಾರು {{percentage}}% ಪ್ರದೇಶದ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುತ್ತಿದೆ.',
        highRisk: 'ಹೆಚ್ಚಿನ ಅಪಾಯದ ಅಲರ್ಟ್',
        immediateAction: 'ಹರಡುವುದನ್ನು ತಡೆಯಲು ತಕ್ಷಣವೇ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.',
        recommendation: 'ಶಿಫಾರಸು ಮಾಡಲಾದ ಕ್ರಮ',
        mildTooltip: 'ಸಣ್ಣ ಪೀಡಿತ ಪ್ರದೇಶ.',
        moderateTooltip: 'ಚಿಕಿತ್ಸೆ ನೀಡದಿದ್ದರೆ ರೋಗ ಹರಡಬಹುದು.',
        severeTooltip: 'ಸಸ್ಯದ ಆರೋಗ್ಯಕ್ಕೆ ಹೆಚ್ಚಿನ ಅಪಾಯ.',
        veryMildTooltip: 'ಕನಿಷ್ಠ ರೋಗದ ಉಪಸ್ಥಿತಿ.',
        criticalTooltip: 'ಸಸ್ಯದ ಜೀವಕ್ಕೆ ತೀವ್ರ ಅಪಾಯ.'
      },
      history: {
        title: 'ಇತಿಹಾಸ',
        archive: 'ರೋಗ ಪತ್ತೆ ಆರ್ಕೈವ್ಸ್',
        clear: 'ಎಲ್ಲವನ್ನೂ ಅಳಿಸಿ',
        empty: 'ಹಿಂದಿನ ವರದಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
        emptySub: 'ನಿಮ್ಮ ಇತಿಹಾಸವನ್ನು ರಚಿಸಲು ಎಲೆಗಳನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.',
        view: 'ವರದಿ ನೋಡಿ'
      },
      details: {
        report: 'ಜೈವಿಕ ತಪಾಸಣಾ ವರದಿ',
        noData: 'ವಿಶ್ಲೇಷಣಾ ಡೇಟಾ ಲಭ್ಯವಿಲ್ಲ',
        noDataSub: 'ವರದಿಗಳನ್ನು ನೋಡಲು ದಯವಿಟ್ಟು ಮೊದಲು ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.',
        strategy: 'ತಂತ್ರ ಮತ್ತು ಪರಿಹಾರ',
        prevention: 'ತಡೆಗಟ್ಟುವ ಕ್ರಮಗಳು',
        maintenance: 'ನಿರ್ವಹಣಾ ಪ್ರೋಟೋಕಾಲ್',
        restricted: 'ನಿರ್ಬಂಧಿತ ಕ್ರಮಗಳು',
        causes: 'ಸಂಭವನೀಯ ಕಾರಣಗಳು'
      },
      footer: {
        division: 'LeafDoctor AI ಜೈವಿಕ ತಪಾಸಣಾ ವಿಭಾಗ',
        tagline: '2026 ರಿಂದ AI ಮೂಲಕ ಪರಿಸರ ಕಾಳಜಿ'
      },
      messages: {
        success: 'ವರದಿ ಉಳಿಸಲಾಗಿದೆ',
        error: 'ದೋಷ ಕಂಡುಬಂದಿದೆ',
        clearSuccess: 'ಇತಿಹಾಸ ಅಳಿಸಲಾಗಿದೆ',
        noData: 'ಉಳಿಸಲು ಡೇಟಾ ಇಲ್ಲ',
        analyzing: 'ವಿಶ್ಲೇಷಣೆ ನಡೆಸಲಾಗುತ್ತಿದೆ...',
        translating: 'ಭಾಷಾ ಗುಂಪನ್ನು ಅನ್ವయಿಸಲಾಗುತ್ತಿದೆ...'
      },
      report: {
        title: 'ಸಸ್ಯ ರೋಗ ವರದಿ',
        plant: 'ಸಸ್ಯ',
        leaf: 'ಎಲೆ',
        disease: 'ರೋಗ',
        status: 'ಸ್ಥಿತಿ',
        confidence: 'ಭರವಸೆ',
        summary: 'ಸಾರಾಂಶ',
        date: 'ದಿನಾಂక',
        footer: 'ಲೀಫ್ ಡಾಕ್ಟರ್ AI ಇಂದ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ'
      },
      buttons: {
        start: 'ವಿಶ್ಲೇಷಣೆ ಆರಂಭಿಸಿ',
        reupload: 'ಮತ್ತೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
        rescan: 'ಮತ್ತೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
        save: 'ವರದಿ ಉಳಿಸಿ'
      },
      chatbot: {
        title: 'AI ರೈತ ಸಹಾಯಕ',
        welcome: 'ನಮಸ್ಕಾರ ರೈತ ಮಿತ್ರರೇ 🌱\nನಾನು ನಿಮ್ಮ AI ರೈತ ಸಹಾಯಕ.\nಸಸ್ಯ ರೋಗಗಳು, ಗೊಬ್ಬರಗಳು, ಕೀಟಗಳು ಅಥವಾ ಬೆಳೆಗಳ ಆರೈಕೆಯ ಬಗ್ಗೆ ನನ್ನನ್ನು ಏನು ಬೇಕಾದರೂ ಕೇಳಿ.',
        placeholder: 'ಒಂದು ಪ್ರಶ್ನೆ ಕೇಳಿ...',
        typing: 'AI ಟೈಪ್ ಮಾಡುತ್ತಿದೆ...',
        suggestions: {
          disease: 'ಎಲೆ ರೋಗ ತಡೆಗಟ್ಟುವುದು ಹೇಗೆ?',
          fertilizer: 'ಟೊಮೆಟೊಗೆ ಉತ್ತಮ ಗೊಬ್ಬರ ಯಾವುದು?',
          pest: 'ಸಾವಯವ ಕೀಟ ನಿಯಂತ್ರಣ',
          watering: 'ನೀರುಣಿಸುವ ಸಲಹೆಗಳು',
          soil: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ'
        }
      },
      weather: {
        title: 'ಹವಾಮಾನ ಆಧಾರಿತ ರೋಗದ ಅಪಾಯದ ಎಚ್ಚರಿಕೆ',
        temp: 'ತಾಪಮಾನ',
        humidity: 'ಆರ್ದ್ರತೆ',
        rain: 'ಮಳೆಯ ಸಾಧ್ಯತೆ',
        wind: 'ಗಾಳಿಯ ವೇಗ',
        risk: 'ರೋಗದ ಅಪಾಯ',
        low: 'ಕಡಿಮೆ ಅಪಾಯ',
        medium: 'ಮಧ್ಯಮ ಅಪಾಯ',
        high: 'ಹೆಚ್ಚಿನ ಅಪಾಯ',
        critical: 'ತೀವ್ರ ಅಪಾಯ',
        recommendation: 'ಶಿಫಾರಸು',
        detecting: 'ಸ್ಥಳವನ್ನು ಪತ್ತೆಹಚ್ಚಲಾಗುತ್ತಿದೆ...',
        manualCity: 'ನಗರದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ',
        update: 'ಹವಾಮಾನ ನವೀಕರಿಸಿ'
      }
    }
  },
  ml: {
    translation: {
      nav: {
        dashboard: 'ഡാഷ്ബോർഡ്',
        history: 'ചരിത്രം',
        stats: 'സ്ഥിതിവിവരക്കണക്കുകൾ',
        details: 'വിവരങ്ങൾ',
        translate: 'വിവർത്തനം'
      },
      stats: {
        title: 'രോഗ സ്ഥിതിവിവരക്കണക്ക് ഡാഷ്ബോർഡ്',
        subtitle: 'പരിസ്ഥിതി ആരോഗ്യ വിശകലനം',
        totalScans: 'ആകെ സ്കാനുകൾ',
        diseasesFound: 'കണ്ടെത്തിയ രോഗങ്ങൾ',
        healthyPlants: 'ആരോഗ്യമുള്ള സസ്യങ്ങൾ',
        mostCommonDisease: 'ഏറ്റവും സാധാരണമായ രോഗം',
        mostScannedPlant: 'ഏറ്റവും കൂടുതൽ സ്കാൻ ചെയ്ത സസ്യം',
        avgConfidence: 'ശരാശരി കൃത്യത',
        diseaseDistribution: 'രോഗ വിതരണം',
        affectedPlants: 'ഏറ്റവും കൂടുതൽ ബാധിച്ച സസ്യങ്ങൾ',
        activity: 'പ്രതിദിന സ്കാൻ പ്രവർത്തനം',
        today: 'ഇന്ന്',
        last7Days: 'കഴിഞ്ഞ 7 ദിവസങ്ങൾ',
        last30Days: 'കഴിഞ്ഞ 30 ദിവസങ്ങൾ',
        allTime: 'എല്ലാ കാലവും',
        download: 'സ്ഥിതിവിവരക്കണക്ക് PDF ഡൗൺലോഡ് ചെയ്യുക',
        scans: 'സ്കാനുകൾ',
        severityDistribution: 'തീവ്രത വിതരണം'
      },
      auth: {
        logout: 'സൈൻ ഔട്ട്',
        account: 'അക്കൗണ്ട്',
        history: 'നിർണ്ണയ ചരിത്രം'
      },
      dashboard: {
        title: 'ഇലയുടെ ചിത്രം നൽകുക',
        subtitle: 'AI വിശകലനത്തിനായി ഇലയുടെ വ്യക്തമായ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക.',
        button: 'ഫോട്ടോ എടുക്കുക / തിരഞ്ഞെടുക്കുക',
        camera: 'ക്യാമറ തുറക്കുക',
        analyzing: 'വിശകലനം നടക്കുന്നു...',
        confidence: 'കൃത്യതാ നിരക്ക്',
        pathogen: 'രോഗാണു കണ്ടെത്തി',
        healthy: 'ആരോഗ്യമുള്ളത്',
        description: 'AI വിവരണം',
        plant: 'സസ്യം',
        leaf: 'ഇല',
        disease: 'രോഗം',
        immediate: 'ഉടനടി പരിഹാരം',
        prevention: 'പ്രതിരോധ രീതി',
        maintenance: 'പരിപാലന രീതി',
        analysisTitle: 'രോഗാവസ്ഥ വിശകലനം',
        infection: 'അണുബാധയുടെ അളവ്',
        severity: 'തീവ്രത',
        mild: 'ചെറിയ രോഗബാധ കണ്ടെത്തി',
        moderate: 'രോഗം പതുക്കെ പടരുന്നു',
        severe: 'ഉടനടി ചികിത്സ ആവശ്യമാണ്',
        veryMild: 'വളരെ ചെറിയ പ്രശ്നങ്ങൾ കണ്ടെത്തി',
        critical: 'അതീവ അപകടം - ഉടൻ നടപടി!',
        spreadLevel: 'രോഗം പടരുന്ന തോത്',
        outOf100: '100% ൽ',
        infectionExplanation: 'രോഗം ഇപ്പോൾ ഇലയുടെ {{percentage}}% ഭാഗത്തെ ബാധിച്ചിരിക്കുന്നു.',
        highRisk: 'വലിയ അപകട മുന്നറിയിപ്പ്',
        immediateAction: 'പടരുന്നത് തടയാൻ ഉടനടി നടപടി സ്വീകരിക്കുക.',
        recommendation: 'ശുപാർശ ചെയ്യുന്ന നടപടി',
        mildTooltip: 'ചെറിയ ബാധിത പ്രദേശം.',
        moderateTooltip: 'ചികിത്സിച്ചില്ലെങ്കിൽ രോഗം പടരാനിടയുണ്ട്.',
        severeTooltip: 'സസ്യത്തിന്റെ ആരോഗ്യത്തിന് വലിയ ഭീഷണി.',
        veryMildTooltip: 'കുറഞ്ഞ രോഗസാധ്യത.',
        criticalTooltip: 'സസ്യത്തിന്റെ ജീവന് ഭീഷണി.'
      },
      history: {
        title: 'ചരിത്രം',
        archive: 'രോഗനിർണ്ണയ രേഖകൾ',
        clear: 'എല്ലാം നീക്കം ചെയ്യുക',
        empty: 'മുൻകാല റിപ്പോർട്ടുകൾ ലഭ്യമല്ല',
        emptySub: 'നിങ്ങളുടെ ചരിത്രം നിർമ്മിക്കാൻ ഇലകൾ സ്കാൻ ചെയ്തു തുടങ്ങുക.',
        view: 'വിശദാംശങ്ങൾ കാണുക'
      },
      details: {
        report: 'ബയോളജിക്കൽ ഓഡിറ്റ് റിപ്പോർട്ട്',
        noData: 'വിവരങ്ങൾ ലഭ്യമല്ല',
        noDataSub: 'വിശദാംശങ്ങൾ കാണുന്നതിന് ചിത്രം അപ്‌ലോഡ് ചെയ്തു വിശകലനം ചെയ്യുക.',
        strategy: 'പരിഹാര മാർഗ്ഗങ്ങൾ',
        prevention: 'പ്രതിരോധ നടപടிகள்',
        maintenance: 'പരിപാലന രീതികൾ',
        restricted: 'ഒഴിവാക്കേണ്ട കാര്യങ്ങൾ',
        causes: 'സാധ്യമായ കാരണങ്ങൾ'
      },
      footer: {
        division: 'LeafDoctor AI ബയോളജിക്കల్ ഓഡിറ്റ് വിഭാഗം',
        tagline: '2026 മുതൽ AI വഴി പ്രകൃതിയെ സംരക്ഷിക്കുന്നു'
      },
      messages: {
        success: 'റിപ്പോർട്ട് സേവ് ചെയ്തു',
        error: 'ഒരു പിശക് സംഭവിച്ചു',
        clearSuccess: 'ചരിത്രം നീക്കം ചെയ്തു',
        noData: 'സേവ് ചെയ്യാൻ വിവരങ്ങൾ ലഭ്യമല്ല',
        analyzing: 'വിശകലനം ചെയ്യുന്നു...',
        translating: 'ഭാഷാ പാക്ക് ഉപയോഗിക്കുന്നു...'
      },
      report: {
        title: 'സസ്യ രോഗ റിപ്പോർട്ട്',
        plant: 'സസ്യം',
        leaf: 'ഇല',
        disease: 'രോഗം',
        status: 'നില',
        confidence: 'കൃത്യത',
        summary: 'സംഗ്രഹം',
        date: 'തീയതി',
        footer: 'ലീഫ് ഡോക്ടർ AI നിർമ്മിച്ചത്'
      },
      buttons: {
        start: 'വിശകലനം തുടങ്ങുക',
        reupload: 'വീണ്ടും അപ്‌ലോഡ് ചെയ്യുക',
        rescan: 'വീണ്ടും സ്കാൻ ചെയ്യുക',
        save: 'റിപ്പോർട്ട് സേവ് ചെയ്യുക'
      },
      chatbot: {
        title: 'AI കർഷക സഹായി',
        welcome: 'നമസ്കാരം കർഷകരേ 🌱\nഞാൻ നിങ്ങളുടെ AI കർഷക സഹായിയാണ്.\nസസ്യരോഗങ്ങൾ, വളങ്ങൾ, കീടങ്ങൾ അല്ലെങ്കിൽ വിള സംരക്ഷണം എന്നിവയെക്കുറിച്ച് എന്നോട് എന്തും ചോദിക്കാം.',
        placeholder: 'ഒരു ചോദ്യം ചോദിക്കൂ...',
        typing: 'AI ടൈപ്പ് ചെയ്യുന്നു...',
        suggestions: {
          disease: 'ഇലരോഗങ്ങൾ എങ്ങനെ തടയാം?',
          fertilizer: 'തക്കാളിക്ക് മികച്ച വളം ഏതാണ്?',
          pest: 'ജൈവകീടനിയന്ത്രണം',
          watering: 'നനയ്ക്കാനുള്ള നുറുങ്ങുകൾ',
          soil: 'മണ്ണിന്റെ ആരോഗ്യം'
        }
      },
      weather: {
        title: 'കാലാവസ്ഥാ രോഗസാധ്യത മുന്നറിയിപ്പ്',
        temp: 'താപനില',
        humidity: 'അന്തരീക്ഷ ഈർപ്പം',
        rain: 'മഴസാധ്യത',
        wind: 'കാറ്റിന്റെ വേഗത',
        risk: 'രോഗസാധ്യത',
        low: 'കുറഞ്ഞ സാധ്യത',
        medium: 'മിതമായ സാധ്യത',
        high: 'കൂടിയ സാധ്യത',
        critical: 'അതീവ ഗുരുതരം',
        recommendation: 'ശുപാർശ',
        detecting: 'സ്ഥാനം കണ്ടെത്തുന്നു...',
        manualCity: 'നഗരത്തിന്റെ പേര് നൽകുക',
        update: 'കാലാവസ്ഥ പുതുക്കുക'
      }
    }
  },
  bn: {
    translation: {
      nav: {
        dashboard: 'ড্যাশবোর্ড',
        history: 'ইতিহাস',
        stats: 'পরিসংখ্যান',
        details: 'বিস্তারিত',
        translate: 'অনুবাদ'
      },
      stats: {
        title: 'রোগ পরিসংখ্যান ড্যাশবোর্ড',
        subtitle: 'ইকো-সিস্টেম স্বাস্থ্য বিশ্লেষণ',
        totalScans: 'মোট স্ক্যান',
        diseasesFound: 'পাওয়া গেছে রোগ',
        healthyPlants: 'সুস্থ গাছ',
        mostCommonDisease: 'সবচেয়ে সাধারণ রোগ',
        mostScannedPlant: 'সর্বাধিক স্ক্যান করা গাছ',
        avgConfidence: 'গড় নির্ভরযোগ্যতা',
        diseaseDistribution: 'রোগ বন্টন',
        affectedPlants: 'সর্বাধিক ক্ষতিগ্রস্ত গাছ',
        activity: 'দৈনিক স্ক্যান কার্যকলাপ',
        today: 'আজ',
        last7Days: 'গত ৭ দিন',
        last30Days: 'গত ৩০ দিন',
        allTime: 'সব সময়',
        download: 'পরিসংখ্যান PDF ডাউনলোড করুন',
        scans: 'স্ক্যান',
        severityDistribution: 'তীব্রতা বন্টন'
      },
      auth: {
        logout: 'সাইন আউট',
        account: 'অ্যাকাউন্ট',
        history: 'নিদান ইতিহাস'
      },
      dashboard: {
        title: 'পাতার ছবি আপলোড করুন',
        subtitle: 'এআই (AI) বিশ্লেষণের জন্য পাতার একটি পরিষ্কার ছবি আপলোড করুন।',
        button: 'ছবি তুলুন / বাছুন',
        camera: 'ক্যামেরা খুলুন',
        analyzing: 'গাছের বিশ্লেষণ চলছে...',
        confidence: 'নির্ভরযোগ্যতা স্কোর',
        pathogen: 'রোগজীবাণু পাওয়া গেছে',
        healthy: 'সুস্থ',
        description: 'এআই বিবরণ',
        plant: 'গাছ / উদ্ভিদ',
        leaf: 'পাতা',
        disease: 'রোগ',
        immediate: 'তাত্ক্ষণিক সমাধান',
        prevention: 'প্রতিরোধ কৌশল',
        maintenance: 'রক্ষণাবেক্ষণ রুটিন',
        analysisTitle: 'রোগের অবস্থা বিশ্লেষণ',
        infection: 'সংক্রমণের মাত্রা',
        severity: 'তীব্রতার অবস্থা',
        mild: 'সামান্য রোগ পাওয়া গেছে',
        moderate: 'রোগ ধীরে ধীরে ছড়িয়ে পড়ছে',
        severe: 'অবিলম্বে চিকিৎসা প্রয়োজন',
        veryMild: 'খুবই সামান্য সমস্যা দেখা গেছে',
        critical: 'অত্যন্ত ঝুঁকিপূর্ণ - অবিলম্বে ব্যবস্থা নিন!',
        spreadLevel: 'রোগ ছড়িয়ে পড়ার মাত্রা',
        outOf100: '১০০% এর মধ্যে',
        infectionExplanation: 'রোগটি বর্তমানে পাতার প্রায় {{percentage}}% এলাকাকে প্রভাবিত করছে।',
        highRisk: 'উচ্চ ঝুঁকি সতর্কতা',
        immediateAction: 'ছড়িয়ে পড়া বন্ধ করতে দ্রুত ব্যবস্থা নিন।',
        recommendation: 'প্রস্তাবিত পদক্ষেপ',
        mildTooltip: 'সামান্য আক্রান্ত এলাকা।',
        moderateTooltip: 'চিকিৎসা না করলে রোগ ছড়িয়ে পড়তে পারে।',
        severeTooltip: 'গাছের স্বাস্থ্যের জন্য উচ্চ ঝুঁকি।',
        veryMildTooltip: 'নূন্যতম রোগের উপস্থিতি।',
        criticalTooltip: 'গাছের জীবন উচ্চ ঝুঁকিতে।'
      },
      history: {
        title: 'ইতিহাস',
        archive: 'নিদান আর্কাইভস',
        clear: 'সব মুছুন',
        empty: 'কোনো রিপোর্ট পাওয়া যায়নি',
        emptySub: 'আপনার ইতিহাস তৈরির জন্য পাতার স্ক্যান করা শুরু করুন।',
        view: 'অডিট দেখুন'
      },
      details: {
        report: 'বায়োলজিকাল অডিট রিপোর্ট',
        noData: 'কোনো তথ্য উপলব্ধ নেই',
        noDataSub: 'রিপোর্ট দেখার জন্য আগে ছবি আপলোড করুন।',
        strategy: 'কৌশল এবং প্রতিকার',
        prevention: 'প্রতিরোধমূলক ব্যবস্থা',
        maintenance: 'রক্ষণাবেক্ষণ প্রোটোকল',
        restricted: 'নিষিদ্ধ কাজ',
        causes: 'সম্ভাব্য কারণ'
      },
      footer: {
        division: 'LeafDoctor AI বায়োলজিকাল অডিট বিভাগ',
        tagline: '২০২৬ থেকে এআই এর মাধ্যমে পরিবেশ সুরক্ষা'
      },
      messages: {
        success: 'রিপোর্ট সফলভাবে সংরক্ষিত',
        error: 'একটি ত্রুটি ঘটেছে',
        clearSuccess: 'ইতিহাস মুছে ফেলা হয়েছে',
        noData: 'সংরক্ষণের জন্য কোনো তথ্য নেই',
        analyzing: 'ছবি বিশ্লেষণ করা হচ্ছে...',
        translating: 'ভাষা প্যাক প্রয়োগ করা হচ্ছে...'
      },
      report: {
        title: 'উদ্ভিদ রোগ রিপোর্ট',
        plant: 'উদ্ভিদ',
        leaf: 'পাতা',
        disease: 'রোগ',
        status: 'অবস্থা',
        confidence: 'নির্ভরযোগ্যতা',
        summary: 'সারসংক্ষেপ',
        date: 'তারিখ',
        footer: 'LeafDoctor AI দ্বারা তৈরিকৃত'
      },
      buttons: {
        start: 'বিশ্লেষণ শুরু করুন',
        reupload: 'আবার আপলোড করুন',
        rescan: 'আবার স্ক্যান করুন',
        save: 'রিপোর্ট সংরক্ষণ করুন'
      },
      chatbot: {
        title: 'এআই (AI) কৃষক সহকারী',
        welcome: 'নমস্কার কৃষক ভাই 🌱\nআমি আপনার এআই কৃষক সহকারী।\nগাছের রোগ, সার, পোকা বা ফসলের যত্ন সম্পর্কে আমাকে যেকোনো কিছু জিজ্ঞাসা করুন।',
        placeholder: 'একটি প্রশ্ন জিজ্ঞাসা করুন...',
        typing: 'এআই টাইপ করছে...',
        suggestions: {
          disease: 'পাতার রোগ কীভাবে প্রতিরোধ করবেন?',
          fertilizer: 'টমেটোর জন্য সেরা সার কোনটি?',
          pest: 'জৈব পোকা নিয়ন্ত্রণ',
          watering: 'জল দেওয়ার টিপস',
          soil: 'মাটির স্বাস্থ্য'
        }
      },
      weather: {
        title: 'আবহাওয়া ভিত্তিক রোগ ঝুঁকির সতর্কতা',
        temp: 'তাপমাত্রা',
        humidity: 'আর্দ্রতা',
        rain: 'বৃষ্টির সম্ভাবনা',
        wind: 'বাতাসের গতি',
        risk: 'রোগের ঝুঁকি',
        low: 'কম ঝুঁকি',
        medium: 'মাঝারি ঝুঁকি',
        high: 'উচ্চ ঝুঁকি',
        critical: 'চরম ঝুঁকি',
        recommendation: 'সুপারিশ',
        detecting: 'স্থান শনাক্ত করা হচ্ছে...',
        manualCity: 'শহরের নাম লিখুন',
        update: 'আবহাওয়া পরিবর্তন করুন'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    }
  });

export default i18n;
