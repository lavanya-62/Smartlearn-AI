export type Language = 'English' | 'Tamil' | 'Hindi' | 'Malayalam' | 'Telugu' | 'Kannada';

export const translations: Record<Language, any> = {
  English: {
    navbar: {
      enterClassroom: "Enter Classroom",
      logo: "SMARTLEARN AI"
    },
    landing: {
      hero: {
        badge: "AI-Powered Education",
        title1: "PERSONALIZED",
        title2: "LEARNING",
        title3: "POWERED BY AI",
        desc: "AI-powered learning assistant for students. Understand any subject easily in your preferred language.",
        ctaStart: "Start Learning Now",
        ctaExplore: "Explore Features"
      },
      features: {
        title: "Key Features",
        notes: { title: "AI Notes Generation", desc: "Instantly create comprehensive study materials from any topic using advanced AI." },
        quiz: { title: "Smart Quiz", desc: "Test your knowledge with AI-generated quizzes tailored to your learning progress." },
        analytics: { title: "Performance Analytics", desc: "Track your growth with detailed insights and visual progress reports." }
      }
    },
    sidebar: {
      dashboard: "Dashboard",
      progress: "Progress",
      teacher: "AI Teacher (Lavanya)",
      logout: "Logout"
    },
    dashboard: {
      welcome: "Welcome back",
      subtitle: "AI Teacher Lavanya is here to guide you.",
      inputLabel: "Enter topic or drop a file",
      placeholder: "e.g. Quantum Physics, or drop any file here...",
      generateBtn: "GENERATE NOTES",
      listenBtn: "LISTEN",
      quizBtn: "TAKE QUIZ",
      notesTitle: "AI Study Notes",
      quizTitle: "SMART QUIZ",
      submitQuiz: "SUBMIT QUIZ",
      score: "SCORE",
      backToNotes: "Back to Notes"
    },
    offline: {
      saveOffline: "Save Offline",
      lowDataMode: "Low Data Mode",
      savedNotes: "Saved Notes",
      noSavedNotes: "No saved notes yet.",
      saveSuccess: "Notes saved successfully!",
      downloadTxt: "Download (.txt)",
      lowDataActive: "Low Data Mode Active (Images Disabled)",
      saveChat: "Save Chat",
      scanBook: "Scan Book/Page",
      examMode: "Exam Preparation Mode",
      upsc: "UPSC",
      neet: "NEET",
      tnpsc: "TNPSC",
      modeActive: "Mode Active"
    },
    progress: {
      title: "Learning Progress",
      topicsLearned: "Topics Learned",
      avgScore: "Avg Quiz Score",
      studyHours: "Study Hours",
      weakAreas: "Weak Areas",
      weeklyPerformance: "Weekly Performance",
      subjectMastery: "Subject Mastery",
      areasForImprovement: "Areas for Improvement",
      noWeakAreas: "No weak areas identified yet.",
      recommendations: "Complete quizzes to get personalized recommendations.",
      score: "Score",
    },
    teacher: {
      title: "AI Teacher (Lavanya) Analytics",
      exportBtn: "EXPORT REPORT",
      totalStudents: "Total Students",
      avgProgress: "Avg. Class Progress",
      activeQuizzes: "Active Quizzes",
      liveAnalytics: "Live Analytics Active.",
      clickToView: "Click \"Export Report\" to view detailed student performance metrics.",
      reportTitle: "Student Performance Report",
      studentName: "Student Name",
      topic: "Topic",
      mark: "Mark",
      grade: "Grade",
      close: "CLOSE",
      downloadPdf: "DOWNLOAD PDF",
    }
  },
  Tamil: {
    navbar: {
      enterClassroom: "வகுப்பறைக்குள் நுழைய",
      logo: "ஸ்மார்ட்லேர்ன் AI"
    },
    landing: {
      hero: {
        badge: "AI-ஆல் இயங்கும் கல்வி",
        title1: "தனிப்பயனாக்கப்பட்ட",
        title2: "கற்றல்",
        title3: "AI மூலம் இயங்குகிறது",
        desc: "மாணவர்களுக்கான AI-ஆல் இயங்கும் கற்றல் உதவியாளர். எந்தவொரு பாடத்தையும் உங்கள் விருப்பமான மொழியில் எளிதாகப் புரிந்து கொள்ளுங்கள்.",
        ctaStart: "இப்போதே கற்கத் தொடங்குங்கள்",
        ctaExplore: "அம்சங்களை ஆராயுங்கள்"
      },
      features: {
        title: "முக்கிய அம்சங்கள்",
        notes: { title: "AI குறிப்புகள் உருவாக்கம்", desc: "மேம்பட்ட AI-ஐப் பயன்படுத்தி எந்தவொரு தலைப்பிலிருந்தும் விரிவான ஆய்வுப் பொருட்களை உடனடியாக உருவாக்குங்கள்." },
        quiz: { title: "ஸ்மார்ட் வினாடி வினா", desc: "உங்கள் கற்றல் முன்னேற்றத்திற்கு ஏற்ப AI-ஆல் உருவாக்கப்பட்ட வினாடி வினாக்கள் மூலம் உங்கள் அறிவைச் சோதிக்கவும்." },
        analytics: { title: "செயல்திறன் பகுப்பாய்வு", desc: "விரிவான நுண்ணறிவு மற்றும் காட்சி முன்னேற்ற அறிக்கைகளுடன் உங்கள் வளர்ச்சியைத் கண்காணிக்கவும்." }
      }
    },
    sidebar: {
      dashboard: "டாஷ்போர்டு",
      progress: "முன்னேற்றம்",
      teacher: "AI ஆசிரியர் (லாவண்யா)",
      logout: "வெளியேறு"
    },
    dashboard: {
      welcome: "மீண்டும் வருக",
      subtitle: "AI ஆசிரியர் லாவண்யா உங்களுக்கு வழிகாட்ட இங்கே இருக்கிறார்.",
      inputLabel: "தலைப்பை உள்ளிடவும் அல்லது கோப்பை விடவும்",
      placeholder: "எ.கா. குவாண்டம் இயற்பியல், அல்லது இங்கே எந்த கோப்பையும் விடவும்...",
      generateBtn: "குறிப்புகளை உருவாக்கு",
      listenBtn: "கேளுங்கள்",
      quizBtn: "வினாடி வினா எடு",
      notesTitle: "AI ஆய்வு குறிப்புகள்",
      quizTitle: "ஸ்மார்ட் வினாடி வினா",
      submitQuiz: "வினாடி வினாவை சமர்ப்பிக்கவும்",
      score: "மதிப்பெண்",
      backToNotes: "குறிப்புகளுக்குத் திரும்பு"
    },
    offline: {
      saveOffline: "ஆஃப்லைனில் சேமி",
      lowDataMode: "குறைந்த தரவு முறை",
      savedNotes: "சேமிக்கப்பட்ட குறிப்புகள்",
      noSavedNotes: "இன்னும் குறிப்புகள் சேமிக்கப்படவில்லை.",
      saveSuccess: "குறிப்புகள் வெற்றிகரமாக சேமிக்கப்பட்டன!",
      downloadTxt: "பதிவிறக்கம் (.txt)",
      lowDataActive: "குறைந்த தரவு முறை செயலில் உள்ளது",
      saveChat: "அரட்டையைச் சேமி",
      scanBook: "புத்தகம்/பக்கத்தை ஸ்கேன் செய்",
      examMode: "தேர்வு தயாரிப்பு முறை",
      upsc: "UPSC",
      neet: "NEET",
      tnpsc: "TNPSC",
      modeActive: "முறை செயலில் உள்ளது"
    },
    progress: {
      title: "கற்றல் முன்னேற்றம்",
      topicsLearned: "கற்ற பாடங்கள்",
      avgScore: "சராசரி வினாடி வினா மதிப்பெண்",
      studyHours: "படிப்பு நேரம்",
      weakAreas: "பலவீனமான பகுதிகள்",
      weeklyPerformance: "வாராந்திர செயல்திறன்",
      subjectMastery: "பாடத் தேர்ச்சி",
      areasForImprovement: "மேம்படுத்த வேண்டிய பகுதிகள்",
      noWeakAreas: "இன்னும் பலவீனமான பகுதிகள் கண்டறியப்படவில்லை.",
      recommendations: "தனிப்பயனாக்கப்பட்ட பரிந்துரைகளைப் பெற வினாடி வினாக்களை முடிக்கவும்.",
      score: "மதிப்பெண்",
    },
    teacher: {
      title: "AI ஆசிரியர் (லாவண்யா) பகுப்பாய்வு",
      exportBtn: "அறிக்கையை ஏற்றுமதி செய்",
      totalStudents: "மொத்த மாணவர்கள்",
      avgProgress: "சరాசரி வகுப்பு முன்னேற்றம்",
      activeQuizzes: "செயலில் உள்ள வினாடி வினாக்கள்",
      liveAnalytics: "நேரடி பகுப்பாய்வு செயல்பாட்டில் உள்ளது.",
      clickToView: "விரிவான மாணவர் செயல்திறன் அளவீடுகளைக் காண \"அறிக்கையை ஏற்றுமதி செய்\" என்பதைக் கிளிக் செய்யவும்.",
      reportTitle: "மாணவர் செயல்திறன் அறிக்கை",
      studentName: "மாணவர் பெயர்",
      topic: "தலைப்பு",
      mark: "மதிப்பெண்",
      grade: "தரம்",
      close: "மூடு",
      downloadPdf: "PDF பதிவிறக்கம்",
    }
  },
  Hindi: {
    navbar: {
      enterClassroom: "कक्षा में प्रवेश करें",
      logo: "स्मार्टलर्न AI"
    },
    landing: {
      hero: {
        badge: "AI-संचालित शिक्षा",
        title1: "व्यक्तिगत",
        title2: "सीखना",
        title3: "AI द्वारा संचालित",
        desc: "छात्रों के लिए AI-संचालित शिक्षण सहायक। अपनी पसंदीदा भाषा में किसी भी विषय को आसानी से समझें।",
        ctaStart: "अभी सीखना शुरू करें",
        ctaExplore: "विशेषताओं का पता लगाएं"
      },
      features: {
        title: "प्रमुख विशेषताएं",
        notes: { title: "AI नोट्स निर्माण", desc: "उन्नत AI का उपयोग करके किसी भी विषय से तुरंत व्यापक अध्ययन सामग्री बनाएं।" },
        quiz: { title: "स्मार्ट क्विज़", desc: "अपनी सीखने की प्रगति के अनुरूप AI-जनित क्विज़ के साथ अपने ज्ञान का परीक्षण करें।" },
        analytics: { title: "प्रदर्शन विश्लेषण", desc: "विस्तृत अंतर्दृष्टि और दृश्य प्रगति रिपोर्ट के साथ अपनी वृद्धि को ट्रैक करें।" }
      }
    },
    sidebar: {
      dashboard: "डैशबोर्ड",
      progress: "प्रगति",
      teacher: "AI शिक्षक (लावण्या)",
      logout: "लॉगआउट"
    },
    dashboard: {
      welcome: "वापस स्वागत है",
      subtitle: "AI शिक्षक लावण्या आपका मार्गदर्शन करने के लिए यहाँ हैं।",
      inputLabel: "विषय दर्ज करें या फ़ाइल छोड़ें",
      placeholder: "जैसे क्वांटम भौतिकी, या यहाँ कोई भी फ़ाइल छोड़ें...",
      generateBtn: "नोट्स बनाएं",
      listenBtn: "सुनें",
      quizBtn: "क्विज़ लें",
      notesTitle: "AI अध्ययन नोट्स",
      quizTitle: "स्मार्ट क्विज़",
      submitQuiz: "क्विज़ सबमिट करें",
      score: "स्कोर",
      backToNotes: "नोट्स पर वापस जाएं"
    },
    offline: {
      saveOffline: "ऑफ़लाइन सहेजें",
      lowDataMode: "लो डेटा मोड",
      savedNotes: "सहेजे गए नोट्स",
      noSavedNotes: "अभी तक कोई सहेजा गया नोट नहीं है।",
      saveSuccess: "नोट्स सफलतापूर्वक सहेजे गए!",
      downloadTxt: "डाउनलोड (.txt)",
      lowDataActive: "लो डेटा मोड सक्रिय है",
      saveChat: "चैट सहेजें",
      scanBook: "किताब/पेज स्कैन करें",
      examMode: "परीक्षा तैयारी मोड",
      upsc: "UPSC",
      neet: "NEET",
      tnpsc: "TNPSC",
      modeActive: "मोड सक्रिय है"
    },
    progress: {
      title: "सीखने की प्रगति",
      topicsLearned: "सीखे गए विषय",
      avgScore: "औसत प्रश्नोत्तरी स्कोर",
      studyHours: "अध्ययन के घंटे",
      weakAreas: "कमजोर क्षेत्र",
      weeklyPerformance: "साप्ताहिक प्रदर्शन",
      subjectMastery: "विषय दक्षता",
      areasForImprovement: "सुधार के क्षेत्र",
      noWeakAreas: "अभी तक कोई कमजोर क्षेत्र नहीं पहचाना गया है।",
      recommendations: "व्यक्तिगत सिफारिशें प्राप्त करने के लिए प्रश्नोत्तरी पूरी करें।",
      score: "स्कोर",
    },
    teacher: {
      title: "AI शिक्षक (लावण्या) विश्लेषण",
      exportBtn: "रिपोर्ट निर्यात करें",
      totalStudents: "कुल छात्र",
      avgProgress: "औसत कक्षा प्रगति",
      activeQuizzes: "सक्रिय क्विज़",
      liveAnalytics: "लाइव विश्लेषण सक्रिय है।",
      clickToView: "विस्तृत छात्र प्रदर्शन मेट्रिक्स देखने के लिए \"रिपोर्ट निर्यात करें\" पर क्लिक करें।",
      reportTitle: "छात्र प्रदर्शन रिपोर्ट",
      studentName: "छात्र का नाम",
      topic: "विषय",
      mark: "अंक",
      grade: "ग्रेड",
      close: "बंद करें",
      downloadPdf: "PDF डाउनलोड करें",
    }
  },
  Malayalam: {
    navbar: {
      enterClassroom: "ക്ലാസ്റൂമിൽ പ്രവേശിക്കുക",
      logo: "സ്മാർട്ട്‌ലേൺ AI"
    },
    landing: {
      hero: {
        badge: "AI-അധിഷ്ഠിത വിദ്യാഭ്യാസം",
        title1: "വ്യക്തിഗതമാക്കിയ",
        title2: "പഠനം",
        title3: "AI ഉപയോഗിച്ച്",
        desc: "വിദ്യാർത്ഥികൾക്കായി AI-അധിഷ്ഠിത പഠന സഹായി. നിങ്ങളുടെ ഇഷ്ടപ്പെട്ട ഭാഷയിൽ ഏത് വിഷയവും എളുപ്പത്തിൽ മനസ്സിലാക്കുക.",
        ctaStart: "ഇപ്പോൾ പഠനം ആരംഭിക്കുക",
        ctaExplore: "സവിശേഷതകൾ പര്യവേക്ഷണം ചെയ്യുക"
      },
      features: {
        title: "പ്രധാന സവിശേഷതകൾ",
        notes: { title: "AI നോട്ട്സ് നിർമ്മാണം", desc: "ഏതൊരു വിഷയത്തിൽ നിന്നും സമഗ്രമായ പഠന സാമഗ്രികൾ AI ഉപയോഗിച്ച് തൽക്ഷണം സൃഷ്ടിക്കുക." },
        quiz: { title: "സ്മാർട്ട് ക്വിസ്", desc: "നിങ്ങളുടെ പഠന പുരോഗതിക്ക് അനുസൃതമായി AI നിർമ്മിച്ച ക്വിസുകൾ ഉപയോഗിച്ച് നിങ്ങളുടെ അറിവ് പരിശോധിക്കുക." },
        analytics: { title: "പെർഫോമൻസ് അനലിറ്റിക്സ്", desc: "വിശദമായ ഉൾക്കാഴ്ചകളോടെ നിങ്ങളുടെ വളർച്ച ട്രാക്ക് ചെയ്യുക." }
      }
    },
    sidebar: {
      dashboard: "ഡാഷ്‌ബോർഡ്",
      progress: "പുരോഗതി",
      teacher: "AI ടീച്ചർ (ലാവണ്യ)",
      logout: "ലോഗൗട്ട്"
    },
    dashboard: {
      welcome: "വീണ്ടും സ്വാഗതം",
      subtitle: "നിങ്ങളെ സഹായിക്കാൻ AI ടീച്ചർ ലാവണ്യ ഇവിടെയുണ്ട്.",
      inputLabel: "വിഷയം നൽകുക അല്ലെങ്കിൽ ഫയൽ ഇടുക",
      placeholder: "ഉദാ: ക്വാണ്ടം ഫിസിക്സ്, അല്ലെങ്കിൽ ഏതെങ്കിലും ഫയൽ ഇവിടെ ഇടുക...",
      generateBtn: "നോട്ട്സ് നിർമ്മിക്കുക",
      listenBtn: "കേൾക്കുക",
      quizBtn: "ക്വിസ് എടുക്കുക",
      notesTitle: "AI പഠന കുറിപ്പുകൾ",
      quizTitle: "സ്മാർട്ട് ക്വിസ്",
      submitQuiz: "ക്വിസ് സമർപ്പിക്കുക",
      score: "സ്കോർ",
      backToNotes: "നോട്ടുകളിലേക്ക് മടങ്ങുക"
    },
    offline: {
      saveOffline: "ഓഫ്‌ലൈനായി സേവ് ചെയ്യുക",
      lowDataMode: "ലോ ഡാറ്റ മോഡ്",
      savedNotes: "സേവ് ചെയ്ത നോട്ടുകൾ",
      noSavedNotes: "സേവ് ചെയ്ത നോട്ടുകളൊന്നുമില്ല.",
      saveSuccess: "നോട്ടുകൾ വിജയകരമായി സേവ് ചെയ്തു!",
      downloadTxt: "ഡൗൺലോഡ് (.txt)",
      lowDataActive: "ലോ ഡാറ്റ മോഡ് സജീവമാണ്",
      saveChat: "ചാറ്റ് സേവ് ചെയ്യുക"
    },
    progress: {
      title: "പഠന പുരോഗതി",
      topicsLearned: "പഠിച്ച विषयोंങ്ങൾ",
      avgScore: "ശരാശരി ക്വിസ് സ്കോർ",
      studyHours: "പഠന സമയം",
      weakAreas: "ദുർബലമായ മേഖലകൾ",
      weeklyPerformance: "പ്രതിവാര പ്രകടനം",
      subjectMastery: "വിഷയ പ്രാവീണ്യം",
      areasForImprovement: "മെച്ചപ്പെടുത്തേണ്ട മേഖലകൾ",
      noWeakAreas: "ദുർബലമായ മേഖലകളൊന്നും ഇതുവരെ കണ്ടെത്തിയിട്ടില്ല.",
      recommendations: "വ്യക്തിഗത ശുപാർശകൾ ലഭിക്കുന്നതിന് ക്വിസുകൾ പൂർത്തിയാക്കുക.",
      score: "സ്കോർ",
    },
    teacher: {
      title: "AI ടീച്ചർ (ലാവണ്യ) അനലിറ്റിക്സ്",
      exportBtn: "റിപ്പോർട്ട് എക്സ്പോർട്ട് ചെയ്യുക",
      totalStudents: "ആകെ വിദ്യാർത്ഥികൾ",
      avgProgress: "ശരാശരി ക്ലാസ് പുരോഗതി",
      activeQuizzes: "സജീവമായ ക്വിസുകൾ",
      liveAnalytics: "തത്സമയ അനലിറ്റിക്സ് സജീവമാണ്.",
      clickToView: "വിശദമായ വിദ്യാർത്ഥി പ്രകടന മെട്രിക്സുകൾ കാണുന്നതിന് \"റിപ്പോർട്ട് എക്സ്പോർട്ട് ചെയ്യുക\" ക്ലിക്ക് ചെയ്യുക.",
      reportTitle: "വിദ്യാര്ത്ഥി പ്രകടന റിപ്പോര്ട്ട്",
      studentName: "വിദ്യാര്ത്ഥിയുടെ പേര്",
      topic: "വിഷയം",
      mark: "മാർക്ക്",
      grade: "ഗ്രേഡ്",
      close: "അടയ്ക്കുക",
      downloadPdf: "PDF ഡൗൺലോഡ് ചെയ്യുക",
    }
  },
  Telugu: {
    navbar: {
      enterClassroom: "తరగతి గదిలోకి ప్రవేశించండి",
      logo: "స్మార్ట్‌లెర్న్ AI"
    },
    landing: {
      hero: {
        badge: "AI-ఆధారిత విద్య",
        title1: "వ్యక్తిగతీకరించిన",
        title2: "అభ్యాసం",
        title3: "AI ద్వారా",
        desc: "విద్యార్థుల కోసం AI-ఆధారిత లెర్నింగ్ అసిస్టెంట్. మీకు నచ్చిన భాషలో ఏదైనా విషయాన్ని సులభంగా అర్థం చేసుకోండి.",
        ctaStart: "ఇప్పుడే నేర్చుకోవడం ప్రారంభించండి",
        ctaExplore: "ఫీచర్లను అన్వేషించండి"
      },
      features: {
        title: "ముఖ్య ఫీచర్లు",
        notes: { title: "AI నోట్స్ జనరేషన్", desc: "అధునాతన AIని ఉపయోగించి ఏదైనా అంశం నుండి సమగ్ర అధ్యయన సామగ్రిని తక్షణమే సృష్టించండి." },
        quiz: { title: "స్మార్ట్ క్విజ్", desc: "మీ అభ్యాస పురోగతికి అనుగుணంగా AI- రూపొందించిన క్విజ్‌లతో మీ జ్ఞానాన్ని పరీక్షించుకోండి." },
        analytics: { title: "పెర్ఫార్మెన్స్ అనలిటిక్స్", desc: "వివరమైన అంతర్దృష్టులతో మీ వృద్ధిని ట్రాక్ చేయండి." }
      }
    },
    sidebar: {
      dashboard: "డ్యాష్‌బోర్డ్",
      progress: "ప్రగతి",
      teacher: "AI టీచర్ (లావణ్య)",
      logout: "లాగ్ అవుట్"
    },
    dashboard: {
      welcome: "తిరిగి స్వాగతం",
      subtitle: "మీకు మార్గనిర్దేశం చేయడానికి AI టీచర్ లావణ్య ఇక్కడ ఉన్నారు.",
      inputLabel: "అంశాన్ని నమోదు చేయండి లేదా ఫైల్‌ను వదలండి",
      placeholder: "ఉదా: క్వాంటం ఫిజిక్స్, లేదా ఏదైనా ఫైల్‌ను ఇక్కడ వదలండి...",
      generateBtn: "నోట్స్ రూపొందించండి",
      listenBtn: "వినండి",
      quizBtn: "క్విజ్ తీసుకోండి",
      notesTitle: "AI స్టడీ నోట్స్",
      quizTitle: "స్మార్ట్ క్విజ్",
      submitQuiz: "క్విజ్ సమర్పించండి",
      score: "స్కోరు",
      backToNotes: "నోట్స్‌కు తిరిగి వెళ్లండి"
    },
    offline: {
      saveOffline: "ఆఫ్‌లైన్‌లో సేవ్ చేయండి",
      lowDataMode: "తక్కువ డేటా మోడ్",
      savedNotes: "సేవ్ చేసిన నోట్స్",
      noSavedNotes: "ఇంకా నోట్స్ సేవ్ చేయబడలేదు.",
      saveSuccess: "నోట్స్ విజయవంతంగా సేవ్ చేయబడ్డాయి!",
      downloadTxt: "డౌన్‌లోడ్ (.txt)",
      lowDataActive: "తక్కువ డేటా మోడ్ యాక్టివ్‌గా ఉంది",
      saveChat: "చాట్‌ను సేవ్ చేయండి",
      scanBook: "పుస్తకం/పేజీని స్కాన్ చేయండి",
      examMode: "పరీక్ష తయారీ మోడ్",
      upsc: "UPSC",
      neet: "NEET",
      tnpsc: "TNPSC",
      modeActive: "మోడ్ యాక్టివ్‌గా ఉంది"
    },
    progress: {
      title: "నేర్చుకునే పురోగతి",
      topicsLearned: "నేర్చుకున్న అంశాలు",
      avgScore: "సగటు క్విజ్ స్కోరు",
      studyHours: "అధ్యయన గంటలు",
      weakAreas: "బలహీనమైన ప్రాంతాలు",
      weeklyPerformance: "వారపు పనితీరు",
      subjectMastery: "సబ్జెక్ట్ ప్రావీణ్యం",
      areasForImprovement: "మెరుగుపరచవలసిన ప్రాంతాలు",
      noWeakAreas: "ఇంకా బలహీనమైన ప్రాంతాలు గుర్తించబడలేదు.",
      recommendations: "వ్యక్తిగతీకరించిన సిఫార్సులను పొందడానికి క్విజ్‌లను పూర్తి చేయండి.",
      score: "స్కోరు",
    },
    teacher: {
      title: "AI టీచర్ (లావణ్య) అనలిటిక్స్",
      exportBtn: "నివేదికను ఎగుమతి చేయండి",
      totalStudents: "మొత్తం విద్యార్థులు",
      avgProgress: "సగటు తరగతి పురోగతి",
      activeQuizzes: "క్రియాశీల క్విజ్‌లు",
      liveAnalytics: "లైవ్ అనలిటిక్స్ యాక్టివ్‌గా ఉంది.",
      clickToView: "వివరణాత్మక విద్యార్థి పనితీరు మెట్రిక్‌లను చూడటానికి \"నివేదికను ఎగుమతి చేయండి\" క్లిక్ చేయండి.",
      reportTitle: "విద్యార్థి పనితీరు నివేదిక",
      studentName: "విద్యార్థి పేరు",
      topic: "అంశం",
      mark: "మార్కులు",
      grade: "గ్రేడ్",
      close: "మూసివేయి",
      downloadPdf: "PDF డౌన్‌లోడ్ చేయండి",
    }
  },
  Kannada: {
    navbar: {
      enterClassroom: "ತರಗತಿಗೆ ಪ್ರವೇಶಿಸಿ",
      logo: "ಸ್ಮಾರ್ಟ್‌ಲರ್ನ್ AI"
    },
    landing: {
      hero: {
        badge: "AI-ಚಾಲಿತ ಶಿಕ್ಷಣ",
        title1: "ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ",
        title2: "ಕಲಿಕೆ",
        title3: "AI ಮೂಲಕ",
        desc: "ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ AI-ಚಾಲಿತ ಕಲಿಕಾ ಸಹಾಯಕ. ಯಾವುದೇ ವಿಷಯವನ್ನು ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯಲ್ಲಿ ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",
        ctaStart: "ಈಗಲೇ ಕಲಿಯಲು ಪ್ರಾರಂಭಿಸಿ",
        ctaExplore: "ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ"
      },
      features: {
        title: "ಪ್ರಮುಖ ವೈಶಿಷ್ಟ್ಯಗಳು",
        notes: { title: "AI ಟಿಪ್ಪಣಿಗಳ ರಚನೆ", desc: "ಸುಧಾರಿತ AI ಬಳಸಿ ಯಾವುದೇ ವಿಷಯದಿಂದ ಸಮಗ್ರ ಅಧ್ಯಯನ ಸಾಮಗ್ರಿಗಳನ್ನು ತಕ್ಷಣವೇ ರಚಿಸಿ." },
        quiz: { title: "ಸ್ಮಾರ್ಟ್ ರಸಪ್ರಶ್ನೆ", desc: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಗತಿಗೆ ಅನುಗುಣವಾಗಿ AI-ರಚಿಸಿದ ರಸಪ್ರಶ್ನೆಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಜ್ಞಾನವನ್ನು ಪರೀಕ್ಷಿಸಿ." },
        analytics: { title: "ಕಾರ್ಯಕ್ಷಮತೆಯ ವಿಶ್ಲೇಷಣೆ", desc: "ವಿವರವಾದ ಒಳನೋಟಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಬೆಳವಣಿಗೆಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ." }
      }
    },
    sidebar: {
      dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      progress: "ಪ್ರಗತಿ",
      teacher: "AI ಶಿಕ್ಷಕಿ (ಲಾವಣ್ಯ)",
      logout: "ಲಾಗ್ ಔಟ್"
    },
    dashboard: {
      welcome: "ಮರಳಿ ಸ್ವಾಗತ",
      subtitle: "ನಿಮಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡಲು AI ಶಿಕ್ಷಕಿ ಲಾವಣ್ಯ ಇಲ್ಲಿದ್ದಾರೆ.",
      inputLabel: "ವಿಷಯವನ್ನು ನಮೂದಿಸಿ ಅಥವಾ ಫೈಲ್ ಅನ್ನು ಇಲ್ಲಿ ಬಿಡಿ",
      placeholder: "ಉದಾ: ಕ್ವಾಂಟಮ್ ಫಿಸಿಕ್ಸ್, ಅಥವಾ ಯಾವುದೇ ಫೈಲ್ ಅನ್ನು ಇಲ್ಲಿ ಬಿಡಿ...",
      generateBtn: "ಟಿಪ್ಪಣಿಗಳನ್ನು ರಚಿಸಿ",
      listenBtn: "ಕೇಳಿ",
      quizBtn: "ರಸಪ್ರಶ್ನೆ ತೆಗೆದುಕೊಳ್ಳಿ",
      notesTitle: "AI ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು",
      quizTitle: "ಸ್ಮಾರ್ಟ್ ರಸಪ್ರಶ್ನೆ",
      submitQuiz: "ರಸಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ",
      score: "ಅಂಕಗಳು",
      backToNotes: "ಟಿಪ್ಪಣಿಗಳಿಗೆ ಹಿಂತಿರುಗಿ"
    },
    offline: {
      saveOffline: "ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಸಿ",
      lowDataMode: "ಕಡಿಮೆ ಡೇಟಾ ಮೋಡ್",
      savedNotes: "ಉಳಿಸಿದ ಟಿಪ್ಪಣಿಗಳು",
      noSavedNotes: "ಇನ್ನೂ ಯಾವುದೇ ಟಿಪ್ಪಣಿಗಳನ್ನು ಉಳಿಸಲಾಗಿಲ್ಲ.",
      saveSuccess: "ಟಿಪ್ಪಣಿಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ!",
      downloadTxt: "ಡೌನ್‌ಲೋಡ್ (.txt)",
      lowDataActive: "ಕಡಿಮೆ ಡೇಟಾ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ",
      saveChat: "ಚಾಟ್ ಉಳಿಸಿ",
      scanBook: "ಪುಸ್ತಕ/ಪುಟ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
      examMode: "ಪರೀಕ್ಷಾ ತಯಾರಿ ಮೋಡ್",
      upsc: "UPSC",
      neet: "NEET",
      tnpsc: "TNPSC",
      modeActive: "ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ"
    },
    progress: {
      title: "ಕಲಿಕೆಯ ಪ್ರಗತಿ",
      topicsLearned: "ಕಲಿತ ವಿಷಯಗಳು",
      avgScore: "ಸರಾಸರಿ ರಸಪ್ರಶ್ನೆ ಸ್ಕೋರ್",
      studyHours: "ಅಧ್ಯಯನ ಸಮಯ",
      weakAreas: "ದುರ್ಬಲ ಪ್ರದೇಶಗಳು",
      weeklyPerformance: "ವಾರದ ಪ್ರದರ್ಶನ",
      subjectMastery: "ವಿಷಯದ ಪ್ರಾವೀಣ್ಯತೆ",
      areasForImprovement: "ಸುಧಾರಣೆಯ ಪ್ರದೇಶಗಳು",
      noWeakAreas: "ಇನ್ನೂ ಯಾವುದೇ ದುರ್ಬಲ ಪ್ರದೇಶಗಳನ್ನು ಗುರುತಿಸಲಾಗಿಲ್ಲ.",
      recommendations: "ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಲು ರಸಪ್ರಶ್ನೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.",
      score: "ಸ್ಕೋರ್",
    },
    teacher: {
      title: "AI ಶಿಕ್ಷಕಿ (ಲಾವಣ್ಯ) ವಿಶ್ಲೇಷಣೆ",
      exportBtn: "ವರದಿಯನ್ನು ರಫ್ತು ಮಾಡಿ",
      totalStudents: "ಒಟ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳು",
      avgProgress: "ಸರಾಸರಿ ತರಗತಿ ಪ್ರಗತಿ",
      activeQuizzes: "ಸಕ್ರಿಯ ರಸಪ್ರಶ್ನೆಗಳು",
      liveAnalytics: "ಲೈವ್ ವಿಶ್ಲೇಷಣೆ ಸಕ್ರಿಯವಾಗಿದೆ.",
      clickToView: "ವಿವರವಾದ ವಿದ್ಯಾರ್ಥಿ ಕಾರ್ಯಕ್ಷಮತೆಯ ಮೆಟ್ರಿಕ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಲು \"ವರದಿಯನ್ನು ರಫ್ತು ಮಾಡಿ\" ಕ್ಲಿಕ್ ಮಾಡಿ.",
      reportTitle: "ವಿದ್ಯಾರ್ಥಿ ಕಾರ್ಯಕ್ಷಮತೆಯ ವರದಿ",
      studentName: "ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು",
      topic: "ವಿಷಯ",
      mark: "ಅಂಕಗಳು",
      grade: "ಗ್ರೇಡ್",
      close: "ಮುಚ್ಚಿ",
      downloadPdf: "PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    }
  }
};
