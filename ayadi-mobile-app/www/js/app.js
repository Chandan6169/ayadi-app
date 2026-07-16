// ================================================================
// 1. TRANSLATIONS – all 6 languages (full, including Varga names)
// ================================================================
const translations = {
  en: {
    appName: 'Ayadi Pro',
    tabCalculator: 'Calculator',
    tabResults: 'Results',
    tabTools: 'Tools',
    adLabel: 'Ad Banner',
    plotDimensions: 'Plot Dimensions',
    length: 'Length',
    breadth: 'Breadth',
    area: 'Area',
    perimeter: 'Perimeter',
    aspect: 'Aspect',
    sqft: 'sq.ft',
    ft: 'ft',
    in: 'in',
    ratio: 'ratio',
    calculate: 'Calculate Ayadi',
    quickStatus: 'Quick Status',
    reset: 'Reset',
    resultsTitle: 'Ayadi Varga Results',
    refresh: 'Refresh',
    toolsTitle: 'Vastu & Ayadi Tools',
    tip: 'Aaya Varga odd numbers (1,3,5,7) are considered most auspicious.',
    print: 'Print Report',
    printShared: 'Report ready to share',
    printCopied: 'Report copied to clipboard',
    printNoData: 'Please calculate first',
    enterDimensions: 'Please enter length and breadth',
    minDimension: 'Minimum 1 ft required for length and breadth',
    invalidInches: 'Inches must be between 0 and 11',
    noResultsYet: 'Enter plot dimensions and calculate to see results',
    about: 'About',
    vargaMeanings: 'Varga Meanings',
    plotShapes: 'Plot Shapes',
    compass: 'Compass',
    converter: 'Unit Converter',
    bestSize: 'Best Size Finder',
    bestSizeDesc: 'Enter target area (sq.ft). We\'ll find the nearest integer area yielding an Auspicious Aaya (odd).',
    find: 'Find',
    aayaFormula: 'Aaya = (Area × 9) mod 8  |  Odd = Auspicious',
    feet: 'Feet',
    meters: 'Meters',
    enterFeet: 'e.g. 10',
    enterMeters: 'e.g. 3.048',
    conversionNote: '1 ft = 0.3048 m · 1 m = 3.28084 ft',
    placeholderArea: 'e.g. 1000',
    noBestSize: 'No auspicious size found nearby. Try a different target.',
    enterValidNumber: 'Please enter a valid positive number.',
    bestMatch: 'Best Match',
    alternative: 'Alternative',
    resetToast: '↺ Reset to default',
    calcComplete: '✅ Calculation complete!',
    backToCalc: '📐 Back to Calculator',
    status: 'Status',
    value: 'Value',
    dhanaMeaning: 'Wealth – if Dhana < Runa it is unfavorable (Red).',
    runaMeaning: 'Debt – should be less than Dhana.',
    aayaMeaning: 'Gain – odd numbers (1,3,5,7) are auspicious.',
    vaaraMeaning: 'Day – Tuesdays & Saturdays are generally avoided.',
    grahaMeaning: 'Planet – 1,3,7+ are challenging.',
    tatwaMeaning: 'Element – Earth & Water (1,2) balanced; Fire (3) moderate.',
    aayuMeaning: 'Lifespan – score ≤49 is unstable (Red).',
    nakshatraMeaning: 'Star – astrological compatibility.',
    varga_dhana: 'Dhana',
    varga_runa: 'Runa',
    varga_vaara: 'Vaara',
    varga_tithi: 'Tithi',
    varga_tatwa: 'Tatwa',
    varga_lagna: 'Lagna',
    varga_yoga: 'Yoga',
    varga_graha: 'Graha',
    varga_kula: 'Kula',
    varga_kala: 'Kala',
    varga_nakshatra: 'Nakshatra',
    varga_aaya: 'Aaya',
    varga_aayu: 'Aayu',
    varga_amsha: 'Amsha',
    varga_dikpati: 'Dikpati',
    varga_karana: 'Karana',
    statusDhanaLess: 'Dhana < Runa',
    statusDhanaGreater: 'Dhana ≥ Runa',
    statusRunaGreater: 'Runa > Dhana',
    statusRunaLess: 'Runa ≤ Dhana',
    statusAayaOdd: 'Odd (Auspicious)',
    statusAayaEven: 'Even (Inauspicious)',
    statusVaaraAvoid: 'Avoid Tue/Sat',
    statusVaaraFavorable: 'Favorable',
    statusGrahaChallenging: 'Challenging',
    statusGrahaFavorable: 'Favorable',
    statusTatwaBalanced: 'Balanced',
    statusTatwaModerate: 'Moderate',
    statusAayuLow: 'Low (≤49)',
    statusAayuGood: 'Good (>49)',
    statusNakshatraEven: 'Even (Good)',
    statusNakshatraOdd: 'Odd (Caution)',
    statusDefault: 'Auspicious',
  },
  kn: {
    appName: 'ಆಯಾಡಿ ಪ್ರೋ',
    tabCalculator: 'ಲೆಕ್ಕಾಚಾರ',
    tabResults: 'ಫಲಿತಾಂಶಗಳು',
    tabTools: 'ಸಾಧನಗಳು',
    adLabel: 'ಜಾಹೀರಾತು ಬ್ಯಾನರ್',
    plotDimensions: 'ಪ್ಲಾಟ್ ಆಯಾಮಗಳು',
    length: 'ಉದ್ದ',
    breadth: 'ಅಗಲ',
    area: 'ವಿಸ್ತೀರ್ಣ',
    perimeter: 'ಸುತ್ತಳತೆ',
    aspect: 'ಅನುಪಾತ',
    sqft: 'ಚದರ ಅಡಿ',
    ft: 'ಅಡಿ',
    in: 'ಇಂಚು',
    ratio: 'ಅನುಪಾತ',
    calculate: 'ಆಯಾಡಿ ಲೆಕ್ಕಾಚಾರ',
    quickStatus: 'ತ್ವರಿತ ಸ್ಥಿತಿ',
    reset: 'ಮರುಹೊಂದಿಸಿ',
    resultsTitle: 'ಆಯಾಡಿ ವರ್ಗ ಫಲಿತಾಂಶಗಳು',
    refresh: 'ರಿಫ್ರೆಶ್',
    toolsTitle: 'ವಾಸ್ತು & ಆಯಾಡಿ ಸಾಧನಗಳು',
    tip: 'ಆಯಾ ವರ್ಗದ ಬೆಸ ಸಂಖ್ಯೆಗಳು (1,3,5,7) ಅತ್ಯಂತ ಶುಭವೆಂದು ಪರಿಗಣಿಸಲಾಗಿದೆ.',
    print: 'ವರದಿ ಮುದ್ರಿಸಿ',
    printShared: 'ವರದಿ ಹಂಚಲು ಸಿದ್ಧ',
    printCopied: 'ವರದಿ ಕ್ಲಿಪ್‌ಬೋರ್ಡ್‌ಗೆ ನಕಲಿಸಲಾಗಿದೆ',
    printNoData: 'ದಯವಿಟ್ಟು ಮೊದಲು ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ',
    enterDimensions: 'ದಯವಿಟ್ಟು ಉದ್ದ ಮತ್ತು ಅಗಲ ನಮೂದಿಸಿ',
    minDimension: 'ಉದ್ದ ಮತ್ತು ಅಗಲಕ್ಕೆ ಕನಿಷ್ಠ 1 ಅಡಿ ಅಗತ್ಯ',
    invalidInches: 'ಇಂಚು 0 ರಿಂದ 11 ರ ನಡುವೆ ಇರಬೇಕು',
    noResultsYet: 'ಫಲಿತಾಂಶಗಳನ್ನು ನೋಡಲು ಆಯಾಮಗಳನ್ನು ನಮೂದಿಸಿ ಮತ್ತು ಲೆಕ್ಕಾಚಾರ ಮಾಡಿ',
    about: 'ಕುರಿತು',
    vargaMeanings: 'ವರ್ಗ ಅರ್ಥಗಳು',
    plotShapes: 'ಪ್ಲಾಟ್ ಆಕಾರಗಳು',
    compass: 'ದಿಕ್ಸೂಚಿ',
    converter: 'ಘಟಕ ಪರಿವರ್ತಕ',
    bestSize: 'ಉತ್ತಮ ಗಾತ್ರ ಹುಡುಕಿ',
    bestSizeDesc: 'ಗುರಿ ವಿಸ್ತೀರ್ಣ (ಚದರ ಅಡಿ) ನಮೂದಿಸಿ. ಶುಭ ಆಯಾ ಪಡೆಯಲು ಹತ್ತಿರದ ಪೂರ್ಣಾಂಕ ವಿಸ್ತೀರ್ಣವನ್ನು ಹುಡುಕುತ್ತೇವೆ.',
    find: 'ಹುಡುಕು',
    aayaFormula: 'ಆಯಾ = (ವಿಸ್ತೀರ್ಣ × 9) mod 8  |  ಬೆಸ = ಶುಭ',
    feet: 'ಅಡಿ',
    meters: 'ಮೀಟರ್',
    enterFeet: 'ಉದಾ. 10',
    enterMeters: 'ಉದಾ. 3.048',
    conversionNote: '1 ಅಡಿ = 0.3048 ಮೀ · 1 ಮೀ = 3.28084 ಅಡಿ',
    placeholderArea: 'ಉದಾ. 1000',
    noBestSize: 'ಹತ್ತಿರದಲ್ಲಿ ಶುಭ ಗಾತ್ರ ಕಂಡುಬಂದಿಲ್ಲ. ಬೇರೆ ಗುರಿ ಪ್ರಯತ್ನಿಸಿ.',
    enterValidNumber: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಧನಾತ್ಮಕ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    bestMatch: '⭐ ಅತ್ಯುತ್ತಮ ಹೊಂದಾಣಿಕೆ',
    alternative: 'ಪರ್ಯಾಯ',
    resetToast: '↺ ಮರುಹೊಂದಿಸಿ',
    calcComplete: '✅ ಲೆಕ್ಕಾಚಾರ ಪೂರ್ಣಗೊಂಡಿದೆ!',
    backToCalc: '📐 ಲೆಕ್ಕಾಚಾರಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    status: 'ಸ್ಥಿತಿ',
    value: 'ಮೌಲ್ಯ',
    dhanaMeaning: 'ಸಂಪತ್ತು – ಧನ < ಋಣ ಆದರೆ ಪ್ರತಿಕೂಲ (ಕೆಂಪು).',
    runaMeaning: 'ಸಾಲ – ಧನಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.',
    aayaMeaning: 'ಲಾಭ – ಬೆಸ ಸಂಖ್ಯೆಗಳು (1,3,5,7) ಶುಭ.',
    vaaraMeaning: 'ದಿನ – ಮಂಗಳ ಮತ್ತು ಶನಿ ಸಾಮಾನ್ಯವಾಗಿ ತಪ್ಪಿಸಲಾಗುತ್ತದೆ.',
    grahaMeaning: 'ಗ್ರಹ – 1,3,7+ ಪ್ರತಿಕೂಲ.',
    tatwaMeaning: 'ಧಾತು – ಭೂಮಿ & ನೀರು (1,2) ಸಮತೋಲಿತ; ಅಗ್ನಿ (3) ಮಧ್ಯಮ.',
    aayuMeaning: 'ಆಯುಷ್ಯ – ≤49 ಅಸ್ಥಿರ (ಕೆಂಪು).',
    nakshatraMeaning: 'ನಕ್ಷತ್ರ – ಜ್ಯೋತಿಷ್ಯ ಹೊಂದಾಣಿಕೆ.',
    varga_dhana: 'ಧನ',
    varga_runa: 'ಋಣ',
    varga_vaara: 'ವಾರ',
    varga_tithi: 'ತಿಥಿ',
    varga_tatwa: 'ತತ್ವ',
    varga_lagna: 'ಲಗ್ನ',
    varga_yoga: 'ಯೋಗ',
    varga_graha: 'ಗ್ರಹ',
    varga_kula: 'ಕುಲ',
    varga_kala: 'ಕಾಲ',
    varga_nakshatra: 'ನಕ್ಷತ್ರ',
    varga_aaya: 'ಆಯ',
    varga_aayu: 'ಆಯು',
    varga_amsha: 'ಅಂಶ',
    varga_dikpati: 'ದಿಕ್ಪತಿ',
    varga_karana: 'ಕರಣ',
    statusDhanaLess: 'ಧನ < ಋಣ',
    statusDhanaGreater: 'ಧನ ≥ ಋಣ',
    statusRunaGreater: 'ಋಣ > ಧನ',
    statusRunaLess: 'ಋಣ ≤ ಧನ',
    statusAayaOdd: 'ಬೆಸ (ಶುಭ)',
    statusAayaEven: 'ಸಮ (ಅಶುಭ)',
    statusVaaraAvoid: 'ಮಂಗಳ/ಶನಿ ತಪ್ಪಿಸಿ',
    statusVaaraFavorable: 'ಶುಭ',
    statusGrahaChallenging: 'ಸವಾಲಿನ',
    statusGrahaFavorable: 'ಶುಭ',
    statusTatwaBalanced: 'ಸಮತೋಲಿತ',
    statusTatwaModerate: 'ಮಧ್ಯಮ',
    statusAayuLow: 'ಕಡಿಮೆ (≤49)',
    statusAayuGood: 'ಉತ್ತಮ (>49)',
    statusNakshatraEven: 'ಸಮ (ಶುಭ)',
    statusNakshatraOdd: 'ಬೆಸ (ಎಚ್ಚರಿಕೆ)',
    statusDefault: 'ಶುಭ',
  },
  te: {
    appName: 'ఆయాడి ప్రో',
    tabCalculator: 'కాలిక్యులేటర్',
    tabResults: 'ఫలితాలు',
    tabTools: 'సాధనాలు',
    adLabel: 'ప్రకటన బ్యానర్',
    plotDimensions: 'ప్లాట్ కొలతలు',
    length: 'పొడవు',
    breadth: 'వెడల్పు',
    area: 'విస్తీర్ణం',
    perimeter: 'చుట్టుకొలత',
    aspect: 'నిష్పత్తి',
    sqft: 'చ.అడుగులు',
    ft: 'అడుగులు',
    in: 'అంగుళాలు',
    ratio: 'నిష్పత్తి',
    calculate: 'ఆయాడి లెక్కించు',
    quickStatus: 'త్వరిత స్థితి',
    reset: 'రీసెట్',
    resultsTitle: 'ఆయాడి వర్గ ఫలితాలు',
    refresh: 'రిఫ్రెష్',
    toolsTitle: 'వాస్తు & ఆయాడి సాధనాలు',
    tip: 'ఆయా వర్గ బేసి సంఖ్యలు (1,3,5,7) అత్యంత శుభమని భావిస్తారు.',
    print: 'నివేదిక ముద్రించు',
    printShared: 'నివేదిక షేర్ చేయడానికి సిద్ధం',
    printCopied: 'నివేదిక క్లిప్‌బోర్డ్‌కు కాపీ చేయబడింది',
    printNoData: 'దయచేసి ముందు లెక్కించండి',
    enterDimensions: 'దయచేసి పొడవు మరియు వెడల్పు నమోదు చేయండి',
    minDimension: 'పొడవు మరియు వెడల్పుకు కనీసం 1 అడుగు అవసరం',
    invalidInches: 'అంగుళాలు 0 నుండి 11 మధ్య ఉండాలి',
    noResultsYet: 'ఫలితాల కోసం కొలతలు నమోదు చేసి లెక్కించండి',
    about: 'గురించి',
    vargaMeanings: 'వర్గ అర్థాలు',
    plotShapes: 'ప్లాట్ ఆకారాలు',
    compass: 'దిక్సూచి',
    converter: 'యూనిట్ మార్పిడి',
    bestSize: 'ఉత్తమ పరిమాణం కనుగొను',
    bestSizeDesc: 'లక్ష్య విస్తీర్ణం (చ.అ.) నమోదు చేయండి. శుభ ఆయా కోసం సమీప పూర్ణాంక విస్తీర్ణాన్ని కనుగొంటాము.',
    find: 'కనుగొను',
    aayaFormula: 'ఆయా = (విస్తీర్ణం × 9) mod 8  |  బేసి = శుభం',
    feet: 'అడుగులు',
    meters: 'మీటర్లు',
    enterFeet: 'ఉదా. 10',
    enterMeters: 'ఉదా. 3.048',
    conversionNote: '1 అడుగు = 0.3048 మీ · 1 మీ = 3.28084 అడుగులు',
    placeholderArea: 'ఉదా. 1000',
    noBestSize: 'సమీపంలో శుభ పరిమాణం కనుగొనబడలేదు. వేరే లక్ష్యం ప్రయత్నించండి.',
    enterValidNumber: 'దయచేసి సరైన ధనాత్మక సంఖ్యను నమోదు చేయండి.',
    bestMatch: '⭐ ఉత్తమ మ్యాచ్',
    alternative: 'ప్రత్యామ్నాయం',
    resetToast: '↺ రీసెట్',
    calcComplete: '✅ గణన పూర్తి!',
    backToCalc: '📐 కాలిక్యులేటర్‌కు తిరిగి వెళ్ళు',
    status: 'స్థితి',
    value: 'విలువ',
    dhanaMeaning: 'సంపద – ధన < ఋణ అయితే ప్రతికూలం (ఎరుపు).',
    runaMeaning: 'అప్పు – ధన కంటే తక్కువ ఉండాలి.',
    aayaMeaning: 'లాభం – బేసి సంఖ్యలు (1,3,5,7) శుభం.',
    vaaraMeaning: 'రోజు – మంగళ & శని సాధారణంగా నివారించబడతాయి.',
    grahaMeaning: 'గ్రహం – 1,3,7+ ప్రతికూలం.',
    tatwaMeaning: 'మూలకం – భూమి & నీరు (1,2) సమతుల్యం; అగ్ని (3) మధ్యస్థం.',
    aayuMeaning: 'జీవితకాలం – ≤49 అస్థిరం (ఎరుపు).',
    nakshatraMeaning: 'నక్షత్రం – జ్యోతిష్య అనుకూలత.',
    varga_dhana: 'ధన',
    varga_runa: 'ఋణ',
    varga_vaara: 'వార',
    varga_tithi: 'తిథి',
    varga_tatwa: 'తత్వ',
    varga_lagna: 'లగ్న',
    varga_yoga: 'యోగ',
    varga_graha: 'గ్రహ',
    varga_kula: 'కుల',
    varga_kala: 'కాల',
    varga_nakshatra: 'నక్షత్ర',
    varga_aaya: 'ఆయ',
    varga_aayu: 'ఆయు',
    varga_amsha: 'అంశ',
    varga_dikpati: 'దిక్పతి',
    varga_karana: 'కరణ',
    statusDhanaLess: 'ధన < ఋణ',
    statusDhanaGreater: 'ధన ≥ ఋణ',
    statusRunaGreater: 'ఋణ > ధన',
    statusRunaLess: 'ఋణ ≤ ధన',
    statusAayaOdd: 'బేసి (శుభం)',
    statusAayaEven: 'సరి (అశుభం)',
    statusVaaraAvoid: 'మంగళ/శని మానుకోండి',
    statusVaaraFavorable: 'శుభం',
    statusGrahaChallenging: 'సవాల్',
    statusGrahaFavorable: 'శుభం',
    statusTatwaBalanced: 'సమతుల్యం',
    statusTatwaModerate: 'మధ్యస్థం',
    statusAayuLow: 'తక్కువ (≤49)',
    statusAayuGood: 'మంచిది (>49)',
    statusNakshatraEven: 'సరి (శుభం)',
    statusNakshatraOdd: 'బేసి (హెచ్చరిక)',
    statusDefault: 'శుభం',
  },
  ta: {
    appName: 'ஆயடி ப்ரோ',
    tabCalculator: 'கால்குலேட்டர்',
    tabResults: 'முடிவுகள்',
    tabTools: 'கருவிகள்',
    adLabel: 'விளம்பர பேனர்',
    plotDimensions: 'மனை பரிமாணங்கள்',
    length: 'நீளம்',
    breadth: 'அகலம்',
    area: 'பரப்பளவு',
    perimeter: 'சுற்றளவு',
    aspect: 'விகிதம்',
    sqft: 'சதுர அடி',
    ft: 'அடி',
    in: 'அங்குலம்',
    ratio: 'விகிதம்',
    calculate: 'ஆயடி கணக்கிடு',
    quickStatus: 'விரைவு நிலை',
    reset: 'மீட்டமை',
    resultsTitle: 'ஆயடி வர்க்க முடிவுகள்',
    refresh: 'புதுப்பி',
    toolsTitle: 'வாஸ்து & ஆயடி கருவிகள்',
    tip: 'ஆயா வர்க்க ஒற்றைப்படை எண்கள் (1,3,5,7) மிகவும் நற்சகுனமானவை.',
    print: 'அறிக்கை அச்சிடு',
    printShared: 'பகிர அறிக்கை தயார்',
    printCopied: 'அறிக்கை கிளிப்போர்டில் நகலெடுக்கப்பட்டது',
    printNoData: 'முதலில் கணக்கிடவும்',
    enterDimensions: 'நீளம் மற்றும் அகலத்தை உள்ளிடவும்',
    minDimension: 'நீளம் மற்றும் அகலத்திற்கு குறைந்தது 1 அடி தேவை',
    invalidInches: 'அங்குலம் 0 முதல் 11 வரை இருக்க வேண்டும்',
    noResultsYet: 'முடிவுகளுக்கு பரிமாணங்களை உள்ளிட்டு கணக்கிடவும்',
    about: 'பற்றி',
    vargaMeanings: 'வர்க்க பொருள்கள்',
    plotShapes: 'மனை வடிவங்கள்',
    compass: 'திசைகாட்டி',
    converter: 'அலகு மாற்றி',
    bestSize: 'சிறந்த அளவு கண்டறி',
    bestSizeDesc: 'இலக்கு பரப்பளவை (ச.அடி) உள்ளிடவும். நற்சகுன ஆயாவிற்கான அருகிலுள்ள முழு எண் பரப்பளவைக் கண்டறிவோம்.',
    find: 'கண்டறி',
    aayaFormula: 'ஆயா = (பரப்பளவு × 9) mod 8  |  ஒற்றை = நற்சகுனம்',
    feet: 'அடி',
    meters: 'மீட்டர்',
    enterFeet: 'எ.கா. 10',
    enterMeters: 'எ.கா. 3.048',
    conversionNote: '1 அடி = 0.3048 மீ · 1 மீ = 3.28084 அடி',
    placeholderArea: 'எ.கா. 1000',
    noBestSize: 'அருகில் நற்சகுன அளவு கிடைக்கவில்லை. வேறு இலக்கை முயற்சிக்கவும்.',
    enterValidNumber: 'சரியான நேர்மறை எண்ணை உள்ளிடவும்.',
    bestMatch: '⭐ சிறந்த பொருத்தம்',
    alternative: 'மாற்று',
    resetToast: '↺ மீட்டமை',
    calcComplete: '✅ கணக்கீடு முடிந்தது!',
    backToCalc: '📐 கால்குலேட்டருக்கு திரும்பு',
    status: 'நிலை',
    value: 'மதிப்பு',
    dhanaMeaning: 'செல்வம் – தன < ருண எனில் பாதகம் (சிவப்பு).',
    runaMeaning: 'கடன் – தனத்தை விட குறைவாக இருக்க வேண்டும்.',
    aayaMeaning: 'லாபம் – ஒற்றை எண்கள் (1,3,5,7) நற்சகுனம்.',
    vaaraMeaning: 'நாள் – செவ்வாய் & சனி பொதுவாக தவிர்க்கப்படுகின்றன.',
    grahaMeaning: 'கிரகம் – 1,3,7+ சவாலானவை.',
    tatwaMeaning: 'உறுப்பு – பூமி & நீர் (1,2) சமநிலை; நெருப்பு (3) மிதமானது.',
    aayuMeaning: 'ஆயுள் – ≤49 நிலையற்றது (சிவப்பு).',
    nakshatraMeaning: 'நட்சத்திரம் – ஜோதிட பொருத்தம்.',
    varga_dhana: 'தன',
    varga_runa: 'ருண',
    varga_vaara: 'வார',
    varga_tithi: 'திதி',
    varga_tatwa: 'தத்வ',
    varga_lagna: 'லக்ன',
    varga_yoga: 'யோக',
    varga_graha: 'கிரக',
    varga_kula: 'குல',
    varga_kala: 'கால',
    varga_nakshatra: 'நட்சத்திர',
    varga_aaya: 'ஆய',
    varga_aayu: 'ஆயு',
    varga_amsha: 'அம்ச',
    varga_dikpati: 'திக்பதி',
    varga_karana: 'கரண',
    statusDhanaLess: 'தன < ருண',
    statusDhanaGreater: 'தன ≥ ருண',
    statusRunaGreater: 'ருண > தன',
    statusRunaLess: 'ருண ≤ தன',
    statusAayaOdd: 'ஒற்றை (நற்சகுனம்)',
    statusAayaEven: 'இரட்டை (அசகுனம்)',
    statusVaaraAvoid: 'செவ்வாய்/சனி தவிர்க்கவும்',
    statusVaaraFavorable: 'நற்சகுனம்',
    statusGrahaChallenging: 'சவாலான',
    statusGrahaFavorable: 'நற்சகுனம்',
    statusTatwaBalanced: 'சமநிலை',
    statusTatwaModerate: 'மிதமான',
    statusAayuLow: 'குறைவு (≤49)',
    statusAayuGood: 'நல்லது (>49)',
    statusNakshatraEven: 'இரட்டை (நற்சகுனம்)',
    statusNakshatraOdd: 'ஒற்றை (எச்சரிக்கை)',
    statusDefault: 'நற்சகுனம்',
  },
  ml: {
    appName: 'ആയാഡി പ്രോ',
    tabCalculator: 'കാൽക്കുലേറ്റർ',
    tabResults: 'ഫലങ്ങൾ',
    tabTools: 'ഉപകരണങ്ങൾ',
    adLabel: 'പരസ്യ ബാനർ',
    plotDimensions: 'പ്ലോട്ട് അളവുകൾ',
    length: 'നീളം',
    breadth: 'വീതി',
    area: 'വിസ്തീർണ്ണം',
    perimeter: 'ചുറ്റളവ്',
    aspect: 'അനുപാതം',
    sqft: 'ചതുരശ്ര അടി',
    ft: 'അടി',
    in: 'ഇഞ്ച്',
    ratio: 'അനുപാതം',
    calculate: 'ആയാഡി കണക്കാക്കുക',
    quickStatus: 'ദ്രുത സ്റ്റാറ്റസ്',
    reset: 'പുനഃസജ്ജമാക്കുക',
    resultsTitle: 'ആയാഡി വർഗ്ഗ ഫലങ്ങൾ',
    refresh: 'പുതുക്കുക',
    toolsTitle: 'വാസ്തു & ആയാഡി ഉപകരണങ്ങൾ',
    tip: 'ആയാ വർഗ്ഗത്തിലെ ഒറ്റ സംഖ്യകൾ (1,3,5,7) ഏറ്റവും ശുഭമായി കണക്കാക്കുന്നു.',
    print: 'റിപ്പോർട്ട് പ്രിന്റ് ചെയ്യുക',
    printShared: 'പങ്കിടാൻ റിപ്പോർട്ട് തയ്യാർ',
    printCopied: 'റിപ്പോർട്ട് ക്ലിപ്പ്ബോർഡിലേക്ക് പകർത്തി',
    printNoData: 'ആദ്യം കണക്കാക്കുക',
    enterDimensions: 'നീളവും വീതിയും നൽകുക',
    minDimension: 'നീളത്തിനും വീതിക്കും കുറഞ്ഞത് 1 അടി വേണം',
    invalidInches: 'ഇഞ്ച് 0-11 ന് ഇടയിൽ ആയിരിക്കണം',
    noResultsYet: 'ഫലങ്ങൾ കാണാൻ അളവുകൾ നൽകി കണക്കാക്കുക',
    about: 'കുറിച്ച്',
    vargaMeanings: 'വർഗ്ഗ അർത്ഥങ്ങൾ',
    plotShapes: 'പ്ലോട്ട് ആകൃതികൾ',
    compass: 'ദിശാസൂചി',
    converter: 'യൂണിറ്റ് കൺവെർട്ടർ',
    bestSize: 'മികച്ച വലുപ്പം കണ്ടെത്തുക',
    bestSizeDesc: 'ലക്ഷ്യ വിസ്തീർണ്ണം (ച.അ.) നൽകുക. ശുഭ ആയാ ലഭിക്കുന്നതിനുള്ള ഏറ്റവും അടുത്ത പൂർണ്ണ സംഖ്യ വിസ്തീർണ്ണം കണ്ടെത്തും.',
    find: 'കണ്ടെത്തുക',
    aayaFormula: 'ആയാ = (വിസ്തീർണ്ണം × 9) mod 8  |  ഒറ്റ = ശുഭം',
    feet: 'അടി',
    meters: 'മീറ്റർ',
    enterFeet: 'ഉദാ. 10',
    enterMeters: 'ഉദാ. 3.048',
    conversionNote: '1 അടി = 0.3048 മീ · 1 മീ = 3.28084 അടി',
    placeholderArea: 'ഉദാ. 1000',
    noBestSize: 'സമീപത്ത് ശുഭ വലുപ്പം കണ്ടെത്തിയില്ല. വേറെ ലക്ഷ്യം പരീക്ഷിക്കുക.',
    enterValidNumber: 'ദയവായി ശരിയായ പോസിറ്റീവ് നമ്പർ നൽകുക.',
    bestMatch: '⭐ മികച്ച പൊരുത്തം',
    alternative: 'ബദൽ',
    resetToast: '↺ പുനഃസജ്ജമാക്കി',
    calcComplete: '✅ കണക്കുകൂട്ടൽ പൂർത്തിയായി!',
    backToCalc: '📐 കാൽക്കുലേറ്ററിലേക്ക് മടങ്ങുക',
    status: 'സ്റ്റാറ്റസ്',
    value: 'മൂല്യം',
    dhanaMeaning: 'സമ്പത്ത് – ധന < രുണ ആണെങ്കിൽ പ്രതികൂലം (ചുവപ്പ്).',
    runaMeaning: 'കടം – ധനയേക്കാൾ കുറവായിരിക്കണം.',
    aayaMeaning: 'നേട്ടം – ഒറ്റ സംഖ്യകൾ (1,3,5,7) ശുഭം.',
    vaaraMeaning: 'ദിനം – ചൊവ്വ & ശനി സാധാരണയായി ഒഴിവാക്കുന്നു.',
    grahaMeaning: 'ഗ്രഹം – 1,3,7+ പ്രതികൂലം.',
    tatwaMeaning: 'മൂലകം – ഭൂമി & ജലം (1,2) സമതുലിതം; അഗ്നി (3) മിതമായത്.',
    aayuMeaning: 'ആയുസ്സ് – ≤49 അസ്ഥിരം (ചുവപ്പ്).',
    nakshatraMeaning: 'നക്ഷത്രം – ജ്യോതിഷ അനുയോജ്യത.',
    varga_dhana: 'ധന',
    varga_runa: 'രുണ',
    varga_vaara: 'വാര',
    varga_tithi: 'തിഥി',
    varga_tatwa: 'തത്വ',
    varga_lagna: 'ലഗ്ന',
    varga_yoga: 'യോഗ',
    varga_graha: 'ഗ്രഹ',
    varga_kula: 'കുല',
    varga_kala: 'കാല',
    varga_nakshatra: 'നക്ഷത്ര',
    varga_aaya: 'ആയ',
    varga_aayu: 'ആയു',
    varga_amsha: 'അംശ',
    varga_dikpati: 'ദിക്പതി',
    varga_karana: 'കരണ',
    statusDhanaLess: 'ധന < രുണ',
    statusDhanaGreater: 'ധന ≥ രുണ',
    statusRunaGreater: 'രുണ > ധന',
    statusRunaLess: 'രുണ ≤ ധന',
    statusAayaOdd: 'ഒറ്റ (ശുഭം)',
    statusAayaEven: 'ഇരട്ട (അശുഭം)',
    statusVaaraAvoid: 'ചൊവ്വ/ശനി ഒഴിവാക്കുക',
    statusVaaraFavorable: 'ശുഭം',
    statusGrahaChallenging: 'വെല്ലുവിളി',
    statusGrahaFavorable: 'ശുഭം',
    statusTatwaBalanced: 'സമതുലിതം',
    statusTatwaModerate: 'മിതം',
    statusAayuLow: 'കുറവ് (≤49)',
    statusAayuGood: 'നല്ലത് (>49)',
    statusNakshatraEven: 'ഇരട്ട (ശുഭം)',
    statusNakshatraOdd: 'ഒറ്റ (ജാഗ്രത)',
    statusDefault: 'ശുഭം',
  },
  hi: {
    appName: 'आयादी प्रो',
    tabCalculator: 'कैलकुलेटर',
    tabResults: 'परिणाम',
    tabTools: 'उपकरण',
    adLabel: 'विज्ञापन बैनर',
    plotDimensions: 'प्लॉट आयाम',
    length: 'लंबाई',
    breadth: 'चौड़ाई',
    area: 'क्षेत्रफल',
    perimeter: 'परिधि',
    aspect: 'अनुपात',
    sqft: 'वर्ग फुट',
    ft: 'फुट',
    in: 'इंच',
    ratio: 'अनुपात',
    calculate: 'आयादी गणना करें',
    quickStatus: 'त्वरित स्थिति',
    reset: 'रीसेट',
    resultsTitle: 'आयादी वर्ग परिणाम',
    refresh: 'रिफ्रेश',
    toolsTitle: 'वास्तु & आयादी उपकरण',
    tip: 'आया वर्ग की विषम संख्याएँ (1,3,5,7) सबसे शुभ मानी जाती हैं।',
    print: 'रिपोर्ट प्रिंट करें',
    printShared: 'रिपोर्ट साझा करने के लिए तैयार',
    printCopied: 'रिपोर्ट क्लिपबोर्ड पर कॉपी की गई',
    printNoData: 'पहले गणना करें',
    enterDimensions: 'लंबाई और चौड़ाई दर्ज करें',
    minDimension: 'लंबाई और चौड़ाई के लिए न्यूनतम 1 फुट आवश्यक',
    invalidInches: 'इंच 0 से 11 के बीच होना चाहिए',
    noResultsYet: 'परिणाम देखने के लिए आयाम दर्ज करें और गणना करें',
    about: 'के बारे में',
    vargaMeanings: 'वर्ग अर्थ',
    plotShapes: 'प्लॉट आकार',
    compass: 'कम्पास',
    converter: 'यूनिट कनवर्टर',
    bestSize: 'सर्वोत्तम आकार खोजें',
    bestSizeDesc: 'लक्ष्य क्षेत्रफल (वर्ग फुट) दर्ज करें। हम शुभ आया प्राप्त करने के लिए निकटतम पूर्णांक क्षेत्रफल खोजेंगे।',
    find: 'खोजें',
    aayaFormula: 'आया = (क्षेत्रफल × 9) mod 8  |  विषम = शुभ',
    feet: 'फुट',
    meters: 'मीटर',
    enterFeet: 'जैसे 10',
    enterMeters: 'जैसे 3.048',
    conversionNote: '1 फुट = 0.3048 मी · 1 मी = 3.28084 फुट',
    placeholderArea: 'जैसे 1000',
    noBestSize: 'पास में कोई शुभ आकार नहीं मिला। दूसरा लक्ष्य आज़माएँ।',
    enterValidNumber: 'कृपया एक मान्य धनात्मक संख्या दर्ज करें।',
    bestMatch: '⭐ सर्वोत्तम मिलान',
    alternative: 'वैकल्पिक',
    resetToast: '↺ रीसेट करें',
    calcComplete: '✅ गणना पूर्ण!',
    backToCalc: '📐 कैलकुलेटर पर वापस जाएँ',
    status: 'स्थिति',
    value: 'मान',
    dhanaMeaning: 'धन – यदि धन < ऋण तो प्रतिकूल (लाल).',
    runaMeaning: 'ऋण – धन से कम होना चाहिए.',
    aayaMeaning: 'लाभ – विषम संख्याएँ (1,3,5,7) शुभ.',
    vaaraMeaning: 'दिन – मंगल और शनि आमतौर पर वर्जित हैं।',
    grahaMeaning: 'ग्रह – 1,3,7+ प्रतिकूल।',
    tatwaMeaning: 'तत्व – पृथ्वी और जल (1,2) संतुलित; अग्नि (3) मध्यम।',
    aayuMeaning: 'आयु – ≤49 अस्थिर (लाल).',
    nakshatraMeaning: 'नक्षत्र – ज्योतिषीय अनुकूलता।',
    varga_dhana: 'धन',
    varga_runa: 'ऋण',
    varga_vaara: 'वार',
    varga_tithi: 'तिथि',
    varga_tatwa: 'तत्व',
    varga_lagna: 'लग्न',
    varga_yoga: 'योग',
    varga_graha: 'ग्रह',
    varga_kula: 'कुल',
    varga_kala: 'काल',
    varga_nakshatra: 'नक्षत्र',
    varga_aaya: 'आय',
    varga_aayu: 'आयु',
    varga_amsha: 'अंश',
    varga_dikpati: 'दिक्पति',
    varga_karana: 'करण',
    statusDhanaLess: 'धन < ऋण',
    statusDhanaGreater: 'धन ≥ ऋण',
    statusRunaGreater: 'ऋण > धन',
    statusRunaLess: 'ऋण ≤ धन',
    statusAayaOdd: 'विषम (शुभ)',
    statusAayaEven: 'सम (अशुभ)',
    statusVaaraAvoid: 'मंगल/शनि से बचें',
    statusVaaraFavorable: 'शुभ',
    statusGrahaChallenging: 'चुनौतीपूर्ण',
    statusGrahaFavorable: 'शुभ',
    statusTatwaBalanced: 'संतुलित',
    statusTatwaModerate: 'मध्यम',
    statusAayuLow: 'कम (≤49)',
    statusAayuGood: 'अच्छा (>49)',
    statusNakshatraEven: 'सम (शुभ)',
    statusNakshatraOdd: 'विषम (सावधान)',
    statusDefault: 'शुभ',
  }
};

let currentLang = 'en';
let cachedReport = null;
const MIN_DIMENSION_FT = 1;

function t(key) {
  return translations[currentLang][key] || translations['en'][key] || key;
}

function getVargaName(id) {
  const key = 'varga_' + id.toLowerCase();
  return t(key) || id;
}

// ================================================================
// 2. ADMOB – Safe Initialization (won't break the app)
// ================================================================
// Test Banner ID


// Google test banner (Will display a real test ad wrapper safely)
// const BANNER_AD_UNIT = "ca-app-pub-3940256099942544/6300978111"; //test
const BANNER_AD_UNIT = 'ca-app-pub-9486682411927734/8982271399'; // prod

let interstitialLoaded = false;

// ----- Banner -----
async function initAdMob() {
    try {
        if (!window.Capacitor || !window.Capacitor.isNativePlatform()) {
            console.warn('Not in Capacitor – skipping AdMob');
            return;
        }
        const { AdMob } = window.Capacitor.Plugins;

        await AdMob.initialize();
        console.log('✅ AdMob initialized');

        await showBannerAd();
    } catch (error) {
        console.error('❌ AdMob init error:', error);
    }
}

async function showBannerAd() {
    try {
        const { AdMob } = window.Capacitor.Plugins;
        await AdMob.showBanner({
            position: 'bottom-center',
            adSize: 'BANNER',
            adUnitId: BANNER_AD_UNIT,
            margin: 100,
            isTesting: true
        });
        console.log('✅ Banner ad shown');
    } catch (error) {
        console.error('❌ Banner ad error:', error);
    }
}

// ================================================================
// INTERSTITIAL AD – show after calculation
// ================================================================

// ----- Interstitial -----

// const INTERSTITIAL_AD_UNIT = 'ca-app-pub-3940256099942544/1033173712'; //test
const INTERSTITIAL_AD_UNIT = 'ca-app-pub-9486682411927734/5718647951'; //production

async function prepareInterstitialAd() {
    try {
        if (!window.Capacitor || !window.Capacitor.isNativePlatform()) return;
        const { AdMob } = window.Capacitor.Plugins;
        await AdMob.prepareInterstitial({
            adUnitId: INTERSTITIAL_AD_UNIT
        });
        interstitialLoaded = true;
        console.log('✅ Interstitial ad prepared');
    } catch (error) {
        console.warn('❌ Interstitial prepare error:', error);
        interstitialLoaded = false;
    }
}

async function showInterstitialAd() {
    try {
        if (!interstitialLoaded) {
            await prepareInterstitialAd();
        }
        if (interstitialLoaded) {
            const { AdMob } = window.Capacitor.Plugins;
            await AdMob.showInterstitial();
            console.log('✅ Interstitial ad shown');
            interstitialLoaded = false;
            // Preload next ad after 5 seconds
            setTimeout(prepareInterstitialAd, 5000);
        } else {
            console.warn('⚠️ Interstitial not ready');
        }
    } catch (error) {
        console.error('❌ Show interstitial error:', error);
    }
}



// ================================================================
// 3. REST OF YOUR LOGIC (unchanged)
// ================================================================

function getPlotDimensions() {
  const lFtEl = document.getElementById('in_l_ft');
  const lInEl = document.getElementById('in_l_in');
  const bFtEl = document.getElementById('in_b_ft');
  const bInEl = document.getElementById('in_b_in');
  if (!lFtEl || !lInEl || !bFtEl || !bInEl) return null;

  const lFtRaw = lFtEl.value.trim();
  const lInRaw = lInEl.value.trim();
  const bFtRaw = bFtEl.value.trim();
  const bInRaw = bInEl.value.trim();
  const hasAnyInput = lFtRaw !== '' || lInRaw !== '' || bFtRaw !== '' || bInRaw !== '';

  const lFt = lFtRaw === '' ? 0 : parseFloat(lFtRaw);
  const lIn = lInRaw === '' ? 0 : parseFloat(lInRaw);
  const bFt = bFtRaw === '' ? 0 : parseFloat(bFtRaw);
  const bIn = bInRaw === '' ? 0 : parseFloat(bInRaw);

  if ([lFt, lIn, bFt, bIn].some(v => isNaN(v) || v < 0)) {
    return { valid: false, error: t('enterValidNumber'), hasAnyInput };
  }
  if ((lInRaw !== '' && (lIn < 0 || lIn >= 12)) || (bInRaw !== '' && (bIn < 0 || bIn >= 12))) {
    return { valid: false, error: t('invalidInches'), hasAnyInput };
  }

  const L = lFt + lIn / 12;
  const B = bFt + bIn / 12;

  if (!hasAnyInput || L <= 0 || B <= 0) {
    return { valid: false, error: t('enterDimensions'), hasAnyInput, lFt, lIn, bFt, bIn, L, B };
  }
  if (L < MIN_DIMENSION_FT || B < MIN_DIMENSION_FT) {
    return { valid: false, error: t('minDimension'), hasAnyInput, lFt, lIn, bFt, bIn, L, B };
  }

  return { valid: true, lFt, lIn, bFt, bIn, L, B };
}

function hasValidCalculation() {
  return cachedReport !== null && parseFloat(cachedReport.area) > 0;
}

function clearResults() {
  cachedReport = null;
  const vargaBody = document.getElementById('varga_tbody');
  if (vargaBody) {
    vargaBody.innerHTML = `<tr><td colspan="3" class="text-center text-muted" style="padding:30px 0;"><i class="fas fa-calculator" style="font-size:1.4rem;display:block;margin-bottom:6px;opacity:0.3;"></i>${t('noResultsYet')}</td></tr>`;
  }
  const resultsSummary = document.getElementById('resultsSummary');
  if (resultsSummary) resultsSummary.innerHTML = '';
  const qsBody = document.getElementById('quickStatusBody');
  if (qsBody) {
    qsBody.innerHTML = `<div class="text-center text-muted text-sm" style="padding:8px 0;"><i class="fas fa-arrow-right"></i> ${t('noResultsYet')}</div>`;
  }
  const resultBadge = document.getElementById('resultBadge');
  if (resultBadge) resultBadge.style.display = 'none';
}

function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  document.getElementById('themeToggle').className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

function changeLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.getElementById('tabCalculator').textContent = t('tabCalculator');
  document.getElementById('tabResults').textContent = t('tabResults');
  document.getElementById('tabTools').textContent = t('tabTools');
  document.getElementById('adLabel').textContent = t('adLabel');
  reloadPages();
  document.getElementById('languageSelect').value = lang;
}

function reloadPages() {
  ['calculator', 'results', 'tools'].forEach(id => loadPage(id));
  runCalculations();
}

const data = {
  vaara: {1:"Sunday",2:"Monday",3:"Tuesday",4:"Wednesday",5:"Thursday",6:"Friday",7:"Saturday"},
  tithi: {1:"Padyami",2:"Vidiya",3:"Tadige",4:"Chavithi",5:"Panchami",6:"Shashti",7:"Saptami",8:"Ashtami",9:"Navami",10:"Dashami",11:"Ekadashi",12:"Dwadashi",13:"Trayodashi",14:"Chaturdashi",15:"Purnima",16:"Prathama",17:"Dvitiya",18:"Tadige",19:"Chavithi",20:"Panchami",21:"Shashti",22:"Saptami",23:"Ashtami",24:"Navami",25:"Dashami",26:"Ekadashi",27:"Dwadashi",28:"Trayodashi",29:"Chaturdashi",30:"Amavasya"},
  tatwa: {1:"Prithvi (Earth)",2:"Jala (Water)",3:"Agni (Fire)",4:"Vayu (Air)",5:"Akasha (Space)"},
  lagna: {1:"Mesha",2:"Vrishabha",3:"Mithuna",4:"Karka",5:"Simha",6:"Kanya",7:"Tula",8:"Vrishchika",9:"Dhanassu",10:"Makara",11:"Kumbha",12:"Meena"},
  graha: {1:"Surya",2:"Chandra",3:"Kuja",4:"Budha",5:"Guru",6:"Shukra",7:"Shani",8:"Raahu",9:"Ketu"},
  kula: {1:"Brahmana",2:"Kshatriya",3:"Vaishya",4:"Shudra"},
  nakshatra: {1:"Ashwini",2:"Bharani",3:"Krittika",4:"Rohini",5:"Mrigashira",6:"Ardra",7:"Punarvasu",8:"Pushya",9:"Ashlesha",10:"Magha",11:"Purva Phalguni",12:"Uttara Phalguni",13:"Hasta",14:"Chitra",15:"Swati",16:"Vishakha",17:"Anuradha",18:"Jyeshtha",19:"Mula",20:"Purva Ashadha",21:"Uttara Ashadha",22:"Shravana",23:"Dhanishta",24:"Shatabhisha",25:"Purva Bhadrapada",26:"Uttara Bhadrapada",27:"Revati"},
  yoga: {1:"Vishkambha",2:"Priti",3:"Ayushman",4:"Saubhagya",5:"Shobhana",6:"Atiganda",7:"Sukarma",8:"Dhriti",9:"Shula",10:"Ganda",11:"Vriddhi",12:"Dhruva",13:"Vyaghata",14:"Harshana",15:"Vajra",16:"Siddhi",17:"Vyatipata",18:"Variyaan",19:"Parigha",20:"Shiva",21:"Siddha",22:"Sadhya",23:"Shubha",24:"Shukla",25:"Brahma",26:"Indra",27:"Vaidhriti"},
  karana: {1:"Bava",2:"Balava",3:"Kaulava",4:"Taitila",5:"Gara",6:"Vanija",7:"Vishti",8:"Shakuni",9:"Chatushpada",10:"Naga",11:"Kimstughna"},
  aaya: {1:"Dhwaja (Flag)",2:"Dhumra (Cat)",3:"Simha (Lion)",4:"Shwana (Dog)",5:"Vrishabha (Bull)",6:"Khara (Donkey)",7:"Gaja (Elephant)",8:"Kaka (Crow)"}
};

function vMod(value, divisor) {
  let rem = Math.round(value) % divisor;
  return rem === 0 ? divisor : rem;
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2200);
}

function runCalculations() {
  const dims = getPlotDimensions();
  const vargaBody = document.getElementById('varga_tbody');
  if (!dims || !vargaBody) return;

  if (!dims.valid) {
    clearResults();
    if (document.getElementById('val_area')) {
      document.getElementById('val_area').innerText = '0.0000';
      document.getElementById('val_peri').innerText = '0.00';
      document.getElementById('val_ratio').innerText = '1:0.00';
    }
    return;
  }

  const { lFt, lIn, bFt, bIn, L, B } = dims;
  const exactArea = L * B;
  const peri = 2 * (L + B);
  const ratio = L > B ? L / B : B / L;
  const baseArea = Math.ceil(exactArea);

  if (document.getElementById('val_area')) {
    document.getElementById('val_area').innerText = exactArea.toFixed(4);
    document.getElementById('val_peri').innerText = peri.toFixed(2);
    document.getElementById('val_ratio').innerText = '1:' + ratio.toFixed(2);
  }

  const lText = lIn > 0 ? `${lFt}' - ${lIn}"` : `${lFt}' - 0"`;
  const bText = bIn > 0 ? `${bFt}' - ${bIn}"` : `${bFt}' - 0"`;
  const cDim = (lIn > 0 || bIn > 0) ? `${lFt}'${lIn}" × ${bFt}'${bIn}"` : `${lFt}' × ${bFt}'`;

  if (document.getElementById('sk_top')) {
    document.getElementById('sk_top').innerText = lText;
    document.getElementById('sk_bottom').innerText = lText;
    document.getElementById('sk_left').innerText = bText;
    document.getElementById('sk_right').innerText = bText;
    document.getElementById('sk_center_dim').innerText = cDim;
    document.getElementById('sk_center_area').innerText = exactArea.toFixed(4) + ' ' + t('sqft');
  }

  const sketch = document.querySelector('.plot-sketch');
  if (sketch) {
    const aspect = L / B;
    const clamped = Math.min(Math.max(aspect, 0.3), 3.0);
    sketch.style.aspectRatio = clamped.toString();
    sketch.style.minHeight = '60px';
    sketch.style.maxHeight = '130px';
  }

  updateResultsSummary(lFt, lIn, bFt, bIn, exactArea, peri, ratio);

  const dhana = vMod(baseArea * 8, 12);
  const runa = vMod(baseArea * 3, 8);
  const aayu = vMod(baseArea * 9, 120);
  const aaya = vMod(baseArea * 9, 8);

  const vList = [
    { id: "Dhana", val: dhana, res: "" },
    { id: "Runa", val: runa, res: "" },
    { id: "Vaara", val: vMod(baseArea * 9, 7), res: `(${data.vaara[vMod(baseArea * 9, 7)]})` },
    { id: "Tithi", val: vMod(baseArea * 6, 30), res: `(${data.tithi[vMod(baseArea * 6, 30)]})` },
    { id: "Tatwa", val: vMod(baseArea * 3, 5), res: `(${data.tatwa[vMod(baseArea * 3, 5)]})` },
    { id: "Lagna", val: vMod(baseArea * 9, 12), res: `(${data.lagna[vMod(baseArea * 9, 12)]})` },
    { id: "Yoga", val: vMod(baseArea * 4, 27), res: `(${data.yoga[vMod(baseArea * 4, 27)]})` },
    { id: "Graha", val: vMod(baseArea * 5, 9), res: `(${data.graha[vMod(baseArea * 5, 9)]})` },
    { id: "Kula", val: vMod(baseArea * 9, 4), res: `(${data.kula[vMod(baseArea * 9, 4)]})` },
    { id: "Kala", val: vMod(baseArea * 9, 15), res: "" },
    { id: "Nakshatra", val: vMod(baseArea * 8, 27), res: `(${data.nakshatra[vMod(baseArea * 8, 27)]})` },
    { id: "Aaya", val: aaya, res: `(${data.aaya[aaya]})` },
    { id: "Aayu", val: aayu, res: "" },
    { id: "Amsha", val: vMod(baseArea * 6, 9), res: "" },
    { id: "Dikpati", val: vMod(baseArea * 9, 8), res: "" },
    { id: "Karana", val: vMod(baseArea * 5, 11), res: `(${data.karana[vMod(baseArea * 5, 11)]})` }
  ];

  let tbody = '';
  let quickStatus = [];

  vList.forEach(item => {
    let statusColor = 'green';
    let statusText = t('statusDefault');

    if (item.id === "Dhana") {
      statusColor = (dhana < runa) ? 'red' : 'green';
      statusText = (dhana < runa) ? t('statusDhanaLess') : t('statusDhanaGreater');
    } else if (item.id === "Runa") {
      statusColor = (runa > dhana) ? 'red' : 'green';
      statusText = (runa > dhana) ? t('statusRunaGreater') : t('statusRunaLess');
    } else if (item.id === "Aaya") {
      statusColor = (item.val % 2 !== 0) ? 'green' : 'red';
      statusText = (item.val % 2 !== 0) ? t('statusAayaOdd') : t('statusAayaEven');
    } else if (item.id === "Vaara") {
      statusColor = (item.val === 3 || item.val === 7) ? 'red' : 'green';
      statusText = (item.val === 3 || item.val === 7) ? t('statusVaaraAvoid') : t('statusVaaraFavorable');
    } else if (item.id === "Graha") {
      statusColor = (item.val === 1 || item.val === 3 || item.val >= 7) ? 'red' : 'green';
      statusText = (item.val === 1 || item.val === 3 || item.val >= 7) ? t('statusGrahaChallenging') : t('statusGrahaFavorable');
    } else if (item.id === "Tatwa") {
      statusColor = (item.val === 1 || item.val === 2) ? 'green' : 'yellow';
      statusText = (item.val === 1 || item.val === 2) ? t('statusTatwaBalanced') : t('statusTatwaModerate');
    } else if (item.id === "Aayu") {
      statusColor = (item.val <= 49) ? 'red' : 'green';
      statusText = (item.val <= 49) ? t('statusAayuLow') : t('statusAayuGood');
    } else if (item.id === "Nakshatra") {
      statusColor = (item.val % 2 === 0) ? 'green' : 'red';
      statusText = (item.val % 2 === 0) ? t('statusNakshatraEven') : t('statusNakshatraOdd');
    } else {
      statusText = '✓';
    }
    const dotClass = statusColor === 'red' ? 'dot-red' : (statusColor === 'yellow' ? 'dot-yellow' : 'dot-green');
    const textClass = statusColor === 'red' ? 'text-red' : (statusColor === 'yellow' ? '' : 'text-green');
    const vargaName = getVargaName(item.id);
    tbody += `<tr><td class="${textClass}">${vargaName}</td><td class="${textClass}">${item.val} ${item.res}</td><td><div class="status-cell"><span class="status-dot ${dotClass}"></span><span style="font-size:0.6rem;color:var(--text-secondary);">${statusText}</span></div></td></tr>`;
    if (["Dhana","Runa","Aaya","Aayu"].includes(item.id)) {
      quickStatus.push({ id: vargaName, color: statusColor, text: statusText, val: item.val });
    }
  });

  vargaBody.innerHTML = tbody;
  updateCachedReport(vList, dhana, runa, exactArea, peri, ratio, lFt, lIn, bFt, bIn);
  renderQuickStatus(quickStatus);

  const resultBadge = document.getElementById('resultBadge');
  if (resultBadge) resultBadge.style.display = 'inline';
}

function updateResultsSummary(lFt, lIn, bFt, bIn, exactArea, peri, ratio) {
  const el = document.getElementById('resultsSummary');
  if (!el) return;
  el.innerHTML = `
    <div class="summary-grid results-summary-grid">
      <div class="summary-box"><div class="label">${t('length')}</div><div class="value" style="font-size:0.85rem;">${lFt}' ${lIn}"</div></div>
      <div class="summary-box"><div class="label">${t('breadth')}</div><div class="value" style="font-size:0.85rem;">${bFt}' ${bIn}"</div></div>
      <div class="summary-box"><div class="label">${t('area')}</div><div class="value">${exactArea.toFixed(4)}</div><div class="label">${t('sqft')}</div></div>
      <div class="summary-box"><div class="label">${t('perimeter')}</div><div class="value" style="font-size:0.85rem;">${peri.toFixed(2)}</div><div class="label">${t('ft')}</div></div>
      <div class="summary-box"><div class="label">${t('aspect')}</div><div class="value" style="font-size:0.85rem;">1:${ratio.toFixed(2)}</div><div class="label">${t('ratio')}</div></div>
    </div>`;
}

function updateCachedReport(vList, dhana, runa, exactArea, peri, ratio, lFt, lIn, bFt, bIn) {
  cachedReport = {
    lFt, lIn, bFt, bIn,
    area: exactArea.toFixed(4),
    peri: peri.toFixed(2),
    ratio: "1:" + ratio.toFixed(2),
    rows: vList.map(item => {
      let statusText = t('statusDefault');
      if (item.id === "Dhana") statusText = (dhana < runa) ? t('statusDhanaLess') : t('statusDhanaGreater');
      else if (item.id === "Runa") statusText = (runa > dhana) ? t('statusRunaGreater') : t('statusRunaLess');
      else if (item.id === "Aaya") statusText = (item.val % 2 !== 0) ? t('statusAayaOdd') : t('statusAayaEven');
      else if (item.id === "Vaara") statusText = (item.val === 3 || item.val === 7) ? t('statusVaaraAvoid') : t('statusVaaraFavorable');
      else if (item.id === "Graha") statusText = (item.val === 1 || item.val === 3 || item.val >= 7) ? t('statusGrahaChallenging') : t('statusGrahaFavorable');
      else if (item.id === "Tatwa") statusText = (item.val === 1 || item.val === 2) ? t('statusTatwaBalanced') : t('statusTatwaModerate');
      else if (item.id === "Aayu") statusText = (item.val <= 49) ? t('statusAayuLow') : t('statusAayuGood');
      else if (item.id === "Nakshatra") statusText = (item.val % 2 === 0) ? t('statusNakshatraEven') : t('statusNakshatraOdd');
      return { id: getVargaName(item.id), value: `${item.val} ${item.res}`.trim(), status: statusText };
    })
  };
}

function renderQuickStatus(quickStatus) {
  const qsBody = document.getElementById('quickStatusBody');
  if (!qsBody) return;
  if (!quickStatus.length) {
    qsBody.innerHTML = `<div class="text-center text-muted text-sm" style="padding:8px 0;"><i class="fas fa-arrow-right"></i> ${t('noResultsYet')}</div>`;
    return;
  }
  let qsHTML = '<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:6px;">';
  const labels = { Dhana:'💰', Runa:'💳', Aaya:'📈', Aayu:'⏳' };
  quickStatus.forEach(s => {
    const dot = s.color==='red'?'dot-red':(s.color==='yellow'?'dot-yellow':'dot-green');
    const cls = s.color==='red'?'text-red':(s.color==='yellow'?'':'text-green');
    qsHTML += `<div style="background:var(--input-bg);border-radius:8px;padding:6px 2px;text-align:center;border:1px solid var(--input-border);"><div style="font-size:0.6rem;font-weight:600;color:var(--text-secondary);">${labels[s.id]||s.id}</div><div style="font-size:0.95rem;font-weight:700;${cls}">${s.val}</div><div style="display:flex;align-items:center;justify-content:center;gap:3px;margin-top:1px;"><span class="status-dot ${dot}" style="width:6px;height:6px;"></span><span style="font-size:0.5rem;color:var(--text-secondary);">${s.text}</span></div></div>`;
  });
  qsHTML += '</div>';
  qsBody.innerHTML = qsHTML;
}

function calculateAndRedirect() {
  const dims = getPlotDimensions();
  if (!dims || !dims.valid) {
    showToast(dims?.error || t('enterDimensions'));
    return;
  }
  runCalculations();
  if (!hasValidCalculation()) {
    showToast(t('enterDimensions'));
    return;
  }
  showToast(t('calcComplete'));
  switchToPage('results');

  // ✅ Show interstitial ad after results load
    setTimeout(() => {
        showInterstitialAd();
    }, 600);

}

function switchToPage(page) {
  const tab = document.querySelector(`.tab-item[data-page="${page}"]`);
  if (!tab) return;
  document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  document.querySelectorAll('.page-container').forEach(c => c.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
    document.getElementById('mainContent').scrollTop = 0;
  }
}

function resetInputs() {
  document.getElementById('in_l_ft').value = '';
  document.getElementById('in_l_in').value = '';
  document.getElementById('in_b_ft').value = '';
  document.getElementById('in_b_in').value = '';
  clearResults();
  runCalculations();
  showToast(t('resetToast'));
}

document.querySelectorAll('.tab-item').forEach(tab => {
  tab.addEventListener('click', function() {
    const page = this.dataset.page;
    if (page === 'results' && !hasValidCalculation()) {
      const dims = getPlotDimensions();
      showToast(dims?.error || t('noResultsYet'));
      return;
    }
    switchToPage(page);
  });
});

function scrollToTop() {
  document.getElementById('mainContent').scrollTop = 0;
  switchToPage('calculator');
  showToast(t('backToCalc'));
}

const toolContent = {
  'varga-meanings': `<ul class="info-list"><li><span class="info-title"><i class="fas fa-coins text-green"></i> Dhana (Wealth)</span> ${t('dhanaMeaning')}</li><li><span class="info-title"><i class="fas fa-credit-card text-red"></i> Runa (Debt)</span> ${t('runaMeaning')}</li><li><span class="info-title"><i class="fas fa-chart-line text-green"></i> Aaya (Gain)</span> ${t('aayaMeaning')}</li><li><span class="info-title"><i class="fas fa-calendar-day"></i> Vaara (Day)</span> ${t('vaaraMeaning')}</li><li><span class="info-title"><i class="fas fa-heartbeat text-green"></i> Aayu (Lifespan)</span> ${t('aayuMeaning')}</li><li><span class="info-title"><i class="fas fa-star"></i> Nakshatra (Star)</span> ${t('nakshatraMeaning')}</li><li><span class="info-title"><i class="fas fa-fire"></i> Tatwa (Element)</span> ${t('tatwaMeaning')}</li></ul>`,
  'plot-shapes': `<ul class="info-list"><li><span class="info-title"><i class="far fa-square"></i> Square Plot</span> Highly auspicious for all purposes.</li><li><span class="info-title"><i class="far fa-object-group"></i> Rectangular</span> Auspicious if breadth:length ~1:1.5 or 1:2.</li><li><span class="info-title" style="color:var(--accent-green);"><i class="fas fa-cow"></i> Gaumukhi (Cow Face)</span> Narrow front, wide back. Excellent for residential.</li><li><span class="info-title" style="color:var(--accent-gold);"><i class="fas fa-paw"></i> Shermukhi (Lion Face)</span> Wide front, narrow back. Excellent for commercial.</li></ul>`,
  'compass': `<div style="text-align:center;padding:16px 0 8px;"><i class="far fa-compass fa-5x" style="color:var(--primary);margin-bottom:16px;display:block;"></i><p style="font-weight:600;font-size:0.95rem;color:var(--text-primary);">Place your device flat on the floor.</p><p style="font-size:0.8rem;color:var(--text-secondary);margin-top:6px;">Point the top of your phone toward North.</p><div style="margin-top:16px;background:var(--input-bg);border-radius:8px;padding:10px;font-size:0.75rem;color:var(--text-secondary);"><i class="fas fa-mobile-alt"></i> Use your device's built-in compass app.</div></div>`,
  'about': `<ul class="info-list">
  <li><span class="info-title"><i class="fas fa-crown" style="color:var(--accent-gold);"></i> Ayadi Calculator Pro</span> Version 2.0 · Mobile-first Vastu tool.</li>
  <li><span class="info-title"><i class="fas fa-calculator"></i> Core Logic</span> Ayadi Varga calculations based on plot area.</li>
  <li><span class="info-title"><i class="fas fa-mobile-alt"></i> Mobile Optimized</span> Designed for Android & iOS with safe-area support.</li>
  <li><span class="info-title"><i class="fas fa-shield-alt"></i> Privacy</span> All calculations done locally. No data sent.</li>
  <li><span class="info-title"><i class="fas fa-file-alt"></i> Privacy Policy</span> <a href="https://YOUR_PUBLISHED_URL_HERE" target="_blank">Read our Privacy Policy</a></li>
</ul>`,
  'converter': `<div class="conv-row"><label>${t('feet')}</label><input type="number" id="conv_ft" oninput="doConvert('ft')" placeholder="${t('enterFeet')}" step="any" inputmode="decimal"></div><div class="conv-row"><label>${t('meters')}</label><input type="number" id="conv_m" oninput="doConvert('m')" placeholder="${t('enterMeters')}" step="any" inputmode="decimal"></div><div style="font-size:0.7rem;color:var(--text-secondary);text-align:center;margin-top:4px;">${t('conversionNote')}</div>`,
  'best-size': `<div style="margin-bottom:12px;font-size:0.85rem;color:var(--text-secondary);">${t('bestSizeDesc')}</div><div class="bs-input-row"><input type="number" id="bs_area" placeholder="${t('placeholderArea')}" step="any" inputmode="decimal"><button onclick="findBestSize()"><i class="fas fa-search"></i> ${t('find')}</button></div><div id="bs_results"></div><div style="margin-top:8px;font-size:0.7rem;color:var(--text-secondary);text-align:center;"><i class="fas fa-info-circle"></i> ${t('aayaFormula')}</div>`
};

function openTool(toolId) {
  const modal = document.getElementById('toolModal');
  const titleMap = { 'varga-meanings': t('vargaMeanings'), 'plot-shapes': t('plotShapes'), 'compass': t('compass'), 'about': t('about'), 'converter': t('converter'), 'best-size': t('bestSize') };
  document.getElementById('modalTitle').innerHTML = titleMap[toolId] || 'Tool';
  document.getElementById('modalBody').innerHTML = toolContent[toolId] || '<p>Content not found.</p>';
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
  if (toolId === 'converter') { setTimeout(() => { const inp = document.getElementById('conv_ft'); if(inp) inp.focus(); }, 300); }
  if (toolId === 'best-size') { setTimeout(() => { const inp = document.getElementById('bs_area'); if(inp) inp.focus(); }, 300); }
}

function closeModal() {
  document.getElementById('toolModal').classList.remove('show');
  document.body.style.overflow = '';
}
document.getElementById('toolModal').addEventListener('click', function(e){ if(e.target===this) closeModal(); });
document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeModal(); });

window.findBestSize = function() {
  const input = document.getElementById('bs_area');
  const target = parseFloat(input.value);
  const resultsDiv = document.getElementById('bs_results');
  if (isNaN(target) || target < 1) {
    resultsDiv.innerHTML = `<div style="color:var(--accent-red);font-size:0.8rem;">${t('enterValidNumber')}</div>`;
    return;
  }
  let found = [];
  const candidates = [];
  for (let offset = 0; offset <= 30; offset++) {
    candidates.push(Math.ceil(target + offset));
    if (offset > 0) candidates.push(Math.ceil(target - offset));
  }
  const unique = [...new Set(candidates)].sort((a,b) => Math.abs(a-target) - Math.abs(b-target));
  for (const area of unique) {
    if (area < 1) continue;
    const aaya = vMod(area * 9, 8);
    if (aaya % 2 !== 0) {
      found.push({ area, aaya });
      if (found.length >= 5) break;
    }
  }
  if (found.length === 0) {
    resultsDiv.innerHTML = `<div style="color:var(--text-secondary);font-size:0.8rem;">${t('noBestSize')}</div>`;
    return;
  }
  let html = '';
  found.forEach((f, idx) => {
    const style = idx === 0 ? 'border-color:var(--accent-green);background:rgba(46,125,50,0.12);' : '';
    html += `<div class="bs-result-item" style="${style}"><strong>${f.area} sq.ft</strong><span class="sub">→ Aaya Varga: ${f.aaya} (${data.aaya[f.aaya] || ''}) — ${idx === 0 ? '⭐ ' + t('bestMatch') : t('alternative')}</span></div>`;
  });
  resultsDiv.innerHTML = html;
};

window.doConvert = function(source) {
  const ftBox = document.getElementById('conv_ft');
  const mBox = document.getElementById('conv_m');
  if (source === 'ft') {
    const ft = parseFloat(ftBox.value);
    if (!isNaN(ft)) mBox.value = (ft * 0.3048).toFixed(4);
    else mBox.value = '';
  } else {
    const m = parseFloat(mBox.value);
    if (!isNaN(m)) ftBox.value = (m / 0.3048).toFixed(4);
    else ftBox.value = '';
  }
};

function isMobileApp() {
  return window.Capacitor?.isNativePlatform?.() || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

function buildReportText() {
  if (!cachedReport) return '';
  const r = cachedReport;
  let lines = [
    `${t('appName')} - ${t('resultsTitle')}`,
    '─'.repeat(36),
    `${t('length')}: ${r.lFt}' ${r.lIn}"`,
    `${t('breadth')}: ${r.bFt}' ${r.bIn}"`,
    `${t('area')}: ${r.area} ${t('sqft')}`,
    `${t('perimeter')}: ${r.peri} ${t('ft')}`,
    `${t('aspect')}: ${r.ratio}`,
    '',
    `${t('vargaMeanings')}\t${t('value')}\t${t('status')}`
  ];
  r.rows.forEach(row => {
    lines.push(`${row.id}\t${row.value}\t${row.status}`);
  });
  return lines.join('\n');
}

function buildPrintHtml() {
  if (!cachedReport) return '';
  const r = cachedReport;
  const rows = r.rows.map(row =>
    `<tr><td>${row.id}</td><td>${row.value}</td><td>${row.status}</td></tr>`
  ).join('');

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${t('appName')} - ${t('resultsTitle')}</title>
    <style>body{font-family:sans-serif;padding:20px;color:#111}h1{font-size:18px}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #ccc;padding:8px;font-size:12px;text-align:left}th{background:#f0f0f0}</style>
    </head><body><h1>${t('appName')} - ${t('resultsTitle')}</h1>
    <p><strong>${t('length')}:</strong> ${r.lFt}' ${r.lIn}"<br>
    <strong>${t('breadth')}:</strong> ${r.bFt}' ${r.bIn}"<br>
    <strong>${t('area')}:</strong> ${r.area} ${t('sqft')}</p>
    <table><thead><tr><th>${t('vargaMeanings')}</th><th>${t('value')}</th><th>${t('status')}</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
}

function printViaIframe(html) {
  const iframe = document.createElement('iframe');
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  document.body.appendChild(iframe);
  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(html);
  doc.close();
  iframe.contentWindow.focus();
  iframe.contentWindow.print();
  setTimeout(() => document.body.removeChild(iframe), 2000);
}

window.printReport = async function() {
  if (!hasValidCalculation()) {
    const dims = getPlotDimensions();
    if (!dims?.valid) {
      showToast(dims?.error || t('printNoData'));
      return;
    }
    runCalculations();
  }

  if (!hasValidCalculation()) {
    showToast(t('printNoData'));
    return;
  }

  const reportText = buildReportText();

  if (isMobileApp() && navigator.share) {
    try {
      await navigator.share({
        title: `${t('appName')} - ${t('resultsTitle')}`,
        text: reportText
      });
      showToast(t('printShared'));
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(reportText);
      showToast(t('printCopied'));
      return;
    } catch (err) { /* fall through */ }
  }

  const resultsTab = document.querySelector('.tab-item[data-page="results"]');
  if (resultsTab && !document.getElementById('page-results')?.classList.contains('active')) {
    resultsTab.click();
    await new Promise(resolve => setTimeout(resolve, 150));
  }
  printViaIframe(buildPrintHtml());
};

function updateSafeInsets() {
  const root = document.documentElement;
  if (!document.body.classList.contains('native-app')) return;
  root.style.setProperty('--safe-bottom', '48px');
}

// ================================================================
// LOAD PAGES – THIS IS WHAT RENDERS THE CONTENT
// ================================================================
function loadPage(pageId) {
  const container = document.getElementById('page-' + pageId);
  if (!container) {
    console.warn('Container not found:', pageId);
    return;
  }
  console.log('Loading page:', pageId);
  const pages = {
    calculator: `
      <div class="card">
        <div class="card-header"><h3><i class="fas fa-ruler-combined"></i> ${t('plotDimensions')}</h3><span class="header-action" onclick="resetInputs()"><i class="fas fa-undo-alt"></i> ${t('reset')}</span></div>
        <div class="card-body">
          <div class="input-group"><label>${t('length')}</label><div class="input-row"><div class="input-field"><input type="number" id="in_l_ft" value="" min="0" step="any" inputmode="decimal" placeholder="1"><span class="unit">${t('ft')}</span></div><div class="input-field"><input type="number" id="in_l_in" value="" min="0" max="11" step="any" inputmode="decimal" placeholder="0"><span class="unit">${t('in')}</span></div></div></div>
          <div class="input-group"><label>${t('breadth')}</label><div class="input-row"><div class="input-field"><input type="number" id="in_b_ft" value="" min="0" step="any" inputmode="decimal" placeholder="1"><span class="unit">${t('ft')}</span></div><div class="input-field"><input type="number" id="in_b_in" value="" min="0" max="11" step="any" inputmode="decimal" placeholder="0"><span class="unit">${t('in')}</span></div></div></div>
          <div class="summary-grid"><div class="summary-box"><div class="label">${t('area')}</div><div class="value" id="val_area">0.0000</div><div class="label">${t('sqft')}</div></div><div class="summary-box"><div class="label">${t('perimeter')}</div><div class="value" id="val_peri">0.00</div><div class="label">${t('ft')}</div></div><div class="summary-box"><div class="label">${t('aspect')}</div><div class="value" id="val_ratio">1:0.00</div><div class="label">${t('ratio')}</div></div></div>
          <button class="btn-primary" onclick="calculateAndRedirect()"><i class="fas fa-calculator"></i> ${t('calculate')}</button>
          <div class="sketch-container"><div class="plot-sketch"><div class="sketch-dim-top" id="sk_top">0' - 0"</div><div class="sketch-dim-left" id="sk_left">0' - 0"</div><div class="sketch-dim-right" id="sk_right">0' - 0"</div><div class="sketch-dim-bottom" id="sk_bottom">0' - 0"</div><div class="sketch-center"><div id="sk_center_dim">0' × 0'</div><div class="sub" id="sk_center_area">0.0000 sq.ft</div></div></div></div>
        </div>
      </div>
      <div class="card" id="quickStatusCard"><div class="card-header" style="background:var(--accent-green);"><h3><i class="fas fa-check-circle"></i> ${t('quickStatus')}</h3></div><div class="card-body" id="quickStatusBody"><div class="text-center text-muted text-sm" style="padding:8px 0;"><i class="fas fa-arrow-right"></i> ${t('noResultsYet')}</div></div></div>
    `,
    results: `
      <div class="card">
        <div class="card-header"><h3><i class="fas fa-table"></i> ${t('resultsTitle')}</h3><span class="header-action" onclick="calculateAndRedirect()"><i class="fas fa-sync-alt"></i> ${t('refresh')}</span></div>
        <div class="card-body" style="padding:14px 14px 4px;">
          <div id="resultsSummary"></div>
          <div class="table-wrap"><table><thead><tr><th>${t('vargaMeanings')}</th><th>${t('value')}</th><th>${t('status')}</th></tr></thead><tbody id="varga_tbody"><tr><td colspan="3" class="text-center text-muted" style="padding:30px 0;"><i class="fas fa-calculator" style="font-size:1.4rem;display:block;margin-bottom:6px;opacity:0.3;"></i>${t('noResultsYet')}</td></tr></tbody></table></div>
        </div>
      </div>
    `,
    tools: `
      <div class="card"><div class="card-header"><h3><i class="fas fa-tools"></i> ${t('toolsTitle')}</h3></div><div class="card-body"><div class="tools-grid">
        <div class="tool-item" onclick="scrollToTop()"><i class="fas fa-calculator"></i><span>${t('tabCalculator')}</span></div>
        <div class="tool-item" onclick="openTool('best-size')"><i class="fas fa-ruler"></i><span>${t('bestSize')}</span></div>
        <div class="tool-item" onclick="openTool('plot-shapes')"><i class="far fa-object-group"></i><span>${t('plotShapes')}</span></div>
        <div class="tool-item" onclick="openTool('compass')"><i class="far fa-compass"></i><span>${t('compass')}</span></div>
        <div class="tool-item" onclick="openTool('converter')"><i class="fas fa-exchange-alt"></i><span>${t('converter')}</span></div>
        <div class="tool-item" onclick="openTool('varga-meanings')"><i class="fas fa-book-open"></i><span>${t('vargaMeanings')}</span></div>
        <div class="tool-item" onclick="printReport()"><i class="far fa-file-pdf" style="color:var(--accent-red);"></i><span>${t('print')}</span></div>
        <div class="tool-item" onclick="openTool('about')"><i class="fas fa-info-circle"></i><span>${t('about')}</span></div>
      </div></div></div>
      <div class="card tip-card"><div class="card-body" style="padding:10px 14px;"><div style="display:flex;align-items:center;gap:8px;"><i class="fas fa-lightbulb" style="color:var(--accent-gold);font-size:1rem;"></i><span class="tip-text" style="font-size:0.7rem;font-weight:500;color:#7d6608;">${t('tip')}</span></div></div></div>
    `
  };
  container.innerHTML = pages[pageId] || '<p>Page not found</p>';
  // Re-attach listeners after page load
  setTimeout(() => {
    attachInputListeners();
    runCalculations();
  }, 50);
}

function attachInputListeners() {
  document.querySelectorAll('#in_l_ft, #in_l_in, #in_b_ft, #in_b_in').forEach(el => {
    el.addEventListener('input', runCalculations);
    el.addEventListener('change', runCalculations);
  });
}

// ================================================================
// INIT
// ================================================================
function initApp() {
  console.log('🚀 Initializing app...');

  if (window.Capacitor?.isNativePlatform?.() || /Android/i.test(navigator.userAgent)) {
    document.body.classList.add('native-app');
  }

  updateSafeInsets();

  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('themeToggle').className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';

  const savedLang = localStorage.getItem('lang') || 'en';
  currentLang = savedLang;
  document.getElementById('languageSelect').value = savedLang;

  // Load all pages
  ['calculator', 'results', 'tools'].forEach(id => loadPage(id));

  // Attach input listeners
  attachInputListeners();

  // Run initial calculation
  clearResults();
  runCalculations();

  // Initialize AdMob (safe – won't break the app)
  setTimeout(() => {
    initAdMob();
    prepareInterstitialAd();
  }, 2000);

  console.log('✅ App initialized successfully');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}