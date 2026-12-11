// Aap ki Khabar news data.
// A daily run adds 5 top stories with today's `unlock` date (YYYY-MM-DD, Adelaide time) and ids <date>-a..e.
// Append new stories to the END of `stories`; drop stories older than 30 days.
// Each question: q (en/hi), options (en/hi, same order), answer = index of the correct option (the app shuffles options).

window.AKK_DATA = {
  stories: [
        {
          id: "2026-12-10-a",
          unlock: "2026-12-10",
          category: { en: "National", hi: "देश" },
          icon: "🏛️",
          title: {
            en: "Parliament passes women's quota and seat-expansion bills",
            hi: "संसद ने महिला आरक्षण और सीटें बढ़ाने वाले विधेयक पारित किए"
          },
          body: {
            en: "Parliament has passed three bills to reserve 33% of seats in the Lok Sabha and state assemblies for women. The Lok Sabha passed the main bill, the Constitution (132nd Amendment) Bill, on 1 December by 363 votes to 166. The Rajya Sabha followed on 3 December, by 177 votes to 65.\n\nThe package also allows the Lok Sabha to grow from 543 seats to as many as 850, after a fresh delimitation (redrawing of constituencies). The government aims to have the quota in place for the 2029 general election. Prime Minister Narendra Modi called it a day to remember.\n\nOpposition leaders, including Congress president Mallikarjun Kharge, say they support reservation for women but object to linking it with delimitation. Before the amendment takes effect, at least half of the state assemblies must also approve it.",
            hi: "संसद ने तीन विधेयक पारित किए हैं, जिनसे लोकसभा और राज्य विधानसभाओं में 33% सीटें महिलाओं के लिए आरक्षित होंगी। मुख्य विधेयक, संविधान (132वां संशोधन) विधेयक, लोकसभा में 1 दिसंबर को 363 के मुकाबले 166 वोटों से पास हुआ। राज्यसभा ने 3 दिसंबर को इसे 177 के मुकाबले 65 वोटों से पास किया।\n\nइन विधेयकों के तहत नया परिसीमन (निर्वाचन क्षेत्रों का दोबारा निर्धारण) होगा और लोकसभा की सीटें 543 से बढ़कर अधिकतम 850 तक हो सकेंगी। सरकार का लक्ष्य है कि 2029 के आम चुनाव तक आरक्षण लागू हो जाए। प्रधानमंत्री नरेंद्र मोदी ने इसे यादगार दिन बताया।\n\nकांग्रेस अध्यक्ष मल्लिकार्जुन खड़गे सहित विपक्षी नेताओं का कहना है कि वे महिला आरक्षण के पक्ष में हैं, लेकिन इसे परिसीमन से जोड़ने का विरोध करते हैं। संशोधन लागू होने से पहले कम से कम आधी राज्य विधानसभाओं की मंज़ूरी भी ज़रूरी है।"
          },
          keyPoints: {
            en: ["33% of seats reserved for women", "Lok Sabha could grow from 543 to 850 seats", "Target: 2029 general election", "Half the state assemblies must still approve"],
            hi: ["महिलाओं के लिए 33% सीटें आरक्षित", "लोकसभा 543 से बढ़कर 850 सीटों तक हो सकती है", "लक्ष्य: 2029 का आम चुनाव", "आधी राज्य विधानसभाओं की मंज़ूरी अभी बाकी"]
          },
          source: { name: "Deccan Herald", url: "https://www.deccanherald.com/india/parliament-passes-3-bills-for-implementation-of-33-women-quota-in-lok-sabha-assemblies-4240622" },
          questions: [
            {
              q: { en: "What share of seats will be reserved for women?", hi: "महिलाओं के लिए कितनी सीटें आरक्षित होंगी?" },
              options: { en: ["25%", "33%", "50%"], hi: ["25%", "33%", "50%"] },
              answer: 1
            },
            {
              q: { en: "Up to how many seats could the Lok Sabha grow?", hi: "लोकसभा की सीटें अधिकतम कितनी हो सकती हैं?" },
              options: { en: ["650", "850", "1,000"], hi: ["650", "850", "1,000"] },
              answer: 1
            },
            {
              q: { en: "For which general election does the government want the quota in place?", hi: "सरकार किस आम चुनाव तक आरक्षण लागू करना चाहती है?" },
              options: { en: ["2027", "2029", "2034"], hi: ["2027", "2029", "2034"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-b",
          unlock: "2026-12-10",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "🏦",
          title: {
            en: "RBI raises interest rate to 6%",
            hi: "RBI ने ब्याज दर बढ़ाकर 6% की"
          },
          body: {
            en: "The Reserve Bank of India raised its main interest rate, the repo rate, by half a percentage point to 6% on 4 December. RBI Governor Sanjay Malhotra said prices were rising across many goods.\n\nFive of the six members of the Monetary Policy Committee voted for the rise. One member wanted a smaller increase of a quarter point. This is the second rise in a row: in October the RBI lifted the rate to 5.5%.\n\nA higher repo rate usually makes home and car loans more expensive, and can also push up fixed-deposit rates. The committee meets next on 3 to 5 February 2027.",
            hi: "भारतीय रिज़र्व बैंक ने 4 दिसंबर को अपनी मुख्य ब्याज दर, रेपो रेट, आधा प्रतिशत बढ़ाकर 6% कर दी। RBI गवर्नर संजय मल्होत्रा ने कहा कि कई चीज़ों के दाम बढ़ रहे हैं।\n\nमौद्रिक नीति समिति के छह में से पाँच सदस्यों ने बढ़ोतरी के पक्ष में वोट दिया। एक सदस्य चौथाई प्रतिशत की छोटी बढ़ोतरी चाहते थे। यह लगातार दूसरी बढ़ोतरी है: अक्टूबर में RBI ने दर 5.5% की थी।\n\nरेपो रेट बढ़ने से आमतौर पर घर और कार के कर्ज़ महंगे होते हैं, और फिक्स्ड डिपॉज़िट पर ब्याज भी बढ़ सकता है। समिति की अगली बैठक 3 से 5 फरवरी 2027 को होगी।"
          },
          keyPoints: {
            en: ["Repo rate up from 5.5% to 6%", "Governor: Sanjay Malhotra", "Vote was 5 to 1", "Loans may get costlier"],
            hi: ["रेपो रेट 5.5% से बढ़कर 6%", "गवर्नर: संजय मल्होत्रा", "वोट 5 बनाम 1", "कर्ज़ महंगे हो सकते हैं"]
          },
          source: { name: "Moneylife", url: "https://www.moneylife.in/article/rbi-raises-repo-rate-by-50bps-to-6-percentage-retains-calibrated-tightening-stance/82355.html" },
          questions: [
            {
              q: { en: "What is the new repo rate?", hi: "नया रेपो रेट कितना है?" },
              options: { en: ["5.5%", "6%", "6.5%"], hi: ["5.5%", "6%", "6.5%"] },
              answer: 1
            },
            {
              q: { en: "Who is the RBI Governor?", hi: "RBI के गवर्नर कौन हैं?" },
              options: { en: ["Shaktikanta Das", "Sanjay Malhotra", "Urjit Patel"], hi: ["शक्तिकांत दास", "संजय मल्होत्रा", "उर्जित पटेल"] },
              answer: 1
            },
            {
              q: { en: "How did the committee vote?", hi: "समिति में वोट कैसे पड़े?" },
              options: { en: ["6 to 0", "5 to 1", "4 to 2"], hi: ["6 बनाम 0", "5 बनाम 1", "4 बनाम 2"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-c",
          unlock: "2026-12-10",
          category: { en: "Ambala", hi: "अंबाला" },
          icon: "🚌",
          title: {
            en: "Ambala to get 10 more electric buses",
            hi: "अंबाला को मिलेंगी 10 और इलेक्ट्रिक बसें"
          },
          body: {
            en: "Ambala's city bus service is going greener. The city now runs 25 electric buses and plans to add 10 more, which will take the fleet to 35. Three new charging stations are also planned.\n\nThe service started with just five electric buses on Republic Day, 26 January 2025, and had grown to 25 buses by May 2026.",
            hi: "अंबाला की सिटी बस सेवा और हरित हो रही है। शहर में अभी 25 इलेक्ट्रिक बसें चल रही हैं और 10 और जोड़ने की योजना है, जिससे बेड़ा 35 बसों का हो जाएगा। तीन नए चार्जिंग स्टेशन भी बनाए जाने हैं।\n\nयह सेवा 26 जनवरी 2025, गणतंत्र दिवस पर सिर्फ पाँच इलेक्ट्रिक बसों से शुरू हुई थी और मई 2026 तक 25 बसों तक पहुँच गई।"
          },
          keyPoints: {
            en: ["25 electric buses now", "10 more coming: total 35", "3 new charging stations", "Started with 5 buses on 26 Jan 2025"],
            hi: ["अभी 25 इलेक्ट्रिक बसें", "10 और आएँगी: कुल 35", "3 नए चार्जिंग स्टेशन", "26 जनवरी 2025 को 5 बसों से शुरुआत"]
          },
          source: { name: "Swarajya", url: "https://swarajyamag.com/news-brief/ambala-to-add-10-electric-buses-expand-fleet-to-35-with-three-new-charging-stations" },
          questions: [
            {
              q: { en: "How many electric buses will Ambala have after the new ones arrive?", hi: "नई बसें आने के बाद अंबाला में कितनी इलेक्ट्रिक बसें होंगी?" },
              options: { en: ["25", "35", "50"], hi: ["25", "35", "50"] },
              answer: 1
            },
            {
              q: { en: "How many buses did the service start with?", hi: "सेवा कितनी बसों से शुरू हुई थी?" },
              options: { en: ["2", "5", "10"], hi: ["2", "5", "10"] },
              answer: 1
            },
            {
              q: { en: "How many new charging stations are planned?", hi: "कितने नए चार्जिंग स्टेशन बनने हैं?" },
              options: { en: ["1", "3", "5"], hi: ["1", "3", "5"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-d",
          unlock: "2026-12-10",
          category: { en: "Haryana", hi: "हरियाणा" },
          icon: "🪔",
          title: {
            en: "International Gita Jayanti festival in Kurukshetra",
            hi: "कुरुक्षेत्र में अंतरराष्ट्रीय गीता जयंती महोत्सव"
          },
          body: {
            en: "Haryana is hosting the International Gita Jayanti celebrations in Kurukshetra from 5 to 25 December. Gita Jayanti marks the day Lord Krishna is believed to have given the teaching of the Bhagavad Gita to Arjuna on the battlefield of Kurukshetra.\n\nThe main events are held around Brahma Sarovar. A crafts fair brings together artisans from India and abroad. A procession from Pipli on 4 December opened the festival.",
            hi: "हरियाणा 5 से 25 दिसंबर तक कुरुक्षेत्र में अंतरराष्ट्रीय गीता जयंती महोत्सव मना रहा है। माना जाता है कि इसी दिन भगवान कृष्ण ने कुरुक्षेत्र के युद्धक्षेत्र में अर्जुन को भगवद गीता का उपदेश दिया था।\n\nमुख्य कार्यक्रम ब्रह्म सरोवर के आसपास हो रहे हैं। शिल्प मेले में देश-विदेश के कारीगर आए हैं। 4 दिसंबर को पिपली से निकली शोभा यात्रा के साथ महोत्सव की शुरुआत हुई।"
          },
          keyPoints: {
            en: ["Kurukshetra, 5 to 25 December", "Main events at Brahma Sarovar", "Crafts fair with Indian and foreign artisans", "Opened with a procession from Pipli"],
            hi: ["कुरुक्षेत्र, 5 से 25 दिसंबर", "मुख्य कार्यक्रम ब्रह्म सरोवर पर", "देश-विदेश के कारीगरों का शिल्प मेला", "पिपली से शोभा यात्रा के साथ शुरुआत"]
          },
          source: { name: "Drishti IAS", url: "https://www.drishtiias.com/statepcs/01-11-2026/haryana" },
          questions: [
            {
              q: { en: "Around which lake are the main events held?", hi: "मुख्य कार्यक्रम किस सरोवर के आसपास हो रहे हैं?" },
              options: { en: ["Sannihit Sarovar", "Brahma Sarovar", "Sukhna Lake"], hi: ["सन्निहित सरोवर", "ब्रह्म सरोवर", "सुखना झील"] },
              answer: 1
            },
            {
              q: { en: "Until which date does the festival run?", hi: "महोत्सव किस तारीख तक चलेगा?" },
              options: { en: ["15 December", "25 December", "31 December"], hi: ["15 दिसंबर", "25 दिसंबर", "31 दिसंबर"] },
              answer: 1
            },
            {
              q: { en: "From which town did the opening procession start?", hi: "शुरुआती शोभा यात्रा किस कस्बे से निकली?" },
              options: { en: ["Pehowa", "Pipli", "Thanesar"], hi: ["पेहोवा", "पिपली", "थानेसर"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-e",
          unlock: "2026-12-10",
          category: { en: "Cricket", hi: "क्रिकेट" },
          icon: "🏏",
          title: {
            en: "India to host Sri Lanka for six white-ball matches",
            hi: "भारत में श्रीलंका के साथ छह सफ़ेद गेंद मुकाबले"
          },
          body: {
            en: "India host Sri Lanka for six white-ball matches this month. Three one-day internationals come first: Visakhapatnam (13 December), Bengaluru (16 December) and Ahmedabad (19 December). Three T20 matches follow in Rajkot (22 December), Cuttack (24 December) and Pune (27 December).\n\nShubman Gill leads the ODI side and Shreyas Iyer leads the T20 side. KL Rahul replaces Iyer as ODI vice-captain, and fast bowler Jasprit Bumrah returns to the team.\n\nOne surprise: Sanju Samson has been left out, even though he was named Player of the Tournament at the T20 World Cup in February.",
            hi: "इस महीने भारत में श्रीलंका के साथ छह सफ़ेद गेंद मुकाबले होंगे। पहले तीन वनडे: विशाखापत्तनम (13 दिसंबर), बेंगलुरु (16 दिसंबर) और अहमदाबाद (19 दिसंबर)। फिर तीन T20 मैच राजकोट (22 दिसंबर), कटक (24 दिसंबर) और पुणे (27 दिसंबर) में होंगे।\n\nवनडे टीम के कप्तान शुभमन गिल हैं और T20 टीम के कप्तान श्रेयस अय्यर। वनडे में उप-कप्तान अब अय्यर की जगह केएल राहुल हैं, और तेज़ गेंदबाज़ जसप्रीत बुमराह की टीम में वापसी हुई है।\n\nएक हैरानी की बात: संजू सैमसन को टीम से बाहर रखा गया है, जबकि फरवरी के T20 विश्व कप में वे प्लेयर ऑफ़ द टूर्नामेंट थे।"
          },
          keyPoints: {
            en: ["3 ODIs from 13 Dec, then 3 T20s from 22 Dec", "First ODI in Visakhapatnam", "Gill: ODI captain; Iyer: T20 captain", "KL Rahul ODI vice-captain; Bumrah back"],
            hi: ["13 दिसंबर से 3 वनडे, फिर 22 दिसंबर से 3 T20", "पहला वनडे विशाखापत्तनम में", "गिल: वनडे कप्तान; अय्यर: T20 कप्तान", "केएल राहुल वनडे उप-कप्तान; बुमराह की वापसी"]
          },
          source: { name: "CricTracker", url: "https://www.crictracker.com/cricket-appeal/when-will-india-play-next-upcoming-series-and-match-schedule-5113/" },
          questions: [
            {
              q: { en: "Where is the first ODI against Sri Lanka?", hi: "श्रीलंका के खिलाफ़ पहला वनडे कहाँ है?" },
              options: { en: ["Delhi", "Visakhapatnam", "Mumbai"], hi: ["दिल्ली", "विशाखापत्तनम", "मुंबई"] },
              answer: 1
            },
            {
              q: { en: "Who is the new ODI vice-captain?", hi: "नए वनडे उप-कप्तान कौन हैं?" },
              options: { en: ["Rishabh Pant", "KL Rahul", "Hardik Pandya"], hi: ["ऋषभ पंत", "केएल राहुल", "हार्दिक पंड्या"] },
              answer: 1
            },
            {
              q: { en: "Who leads India's T20 side?", hi: "भारत की T20 टीम के कप्तान कौन हैं?" },
              options: { en: ["Suryakumar Yadav", "Shreyas Iyer", "Shubman Gill"], hi: ["सूर्यकुमार यादव", "श्रेयस अय्यर", "शुभमन गिल"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-10-f",
          unlock: "2026-12-10",
          category: { en: "Sport", hi: "खेल" },
          icon: "♟️",
          title: {
            en: "Gukesh fights to keep his world chess title",
            hi: "गुकेश अपना विश्व शतरंज खिताब बचाने की लड़ाई में"
          },
          body: {
            en: "India's D Gukesh is defending his world chess title against Javokhir Sindarov of Uzbekistan, in a match near Geneva in Switzerland. Both players are 20, which makes it the youngest world championship match ever.\n\nThe first four games were draws. Sindarov then won games 5 and 6, and after 10 games he led by two points. The match runs until 12 December, and the first player to reach 7.5 points wins the title.",
            hi: "भारत के डी गुकेश स्विट्ज़रलैंड में जिनेवा के पास उज़्बेकिस्तान के जावोखिर सिंदारोव के खिलाफ़ अपना विश्व शतरंज खिताब बचा रहे हैं। दोनों खिलाड़ी 20 साल के हैं, इसलिए यह अब तक का सबसे कम उम्र वाला विश्व चैंपियनशिप मुकाबला है।\n\nपहले चार गेम ड्रॉ रहे। फिर सिंदारोव ने गेम 5 और 6 जीते, और 10 गेम के बाद वे दो अंक से आगे थे। मुकाबला 12 दिसंबर तक चलेगा, और जो खिलाड़ी पहले 7.5 अंक बनाएगा, वही विजेता होगा।"
          },
          keyPoints: {
            en: ["Gukesh (India) vs Sindarov (Uzbekistan)", "Both are 20: youngest title match ever", "Sindarov led by 2 after 10 games", "First to 7.5 points wins; ends 12 Dec"],
            hi: ["गुकेश (भारत) बनाम सिंदारोव (उज़्बेकिस्तान)", "दोनों 20 साल के: अब तक का सबसे युवा मुकाबला", "10 गेम के बाद सिंदारोव 2 अंक आगे", "7.5 अंक पहले बनाने वाला जीतेगा; 12 दिसंबर तक"]
          },
          source: { name: "Chess.com", url: "https://chess.com/news/view/2026-fide-world-chess-championship-game-10-1" },
          questions: [
            {
              q: { en: "Which country is Gukesh's opponent from?", hi: "गुकेश के प्रतिद्वंद्वी किस देश के हैं?" },
              options: { en: ["Russia", "Uzbekistan", "Norway"], hi: ["रूस", "उज़्बेकिस्तान", "नॉर्वे"] },
              answer: 1
            },
            {
              q: { en: "How old are both players?", hi: "दोनों खिलाड़ियों की उम्र क्या है?" },
              options: { en: ["18", "20", "25"], hi: ["18", "20", "25"] },
              answer: 1
            },
            {
              q: { en: "How many points are needed to win the match?", hi: "मुकाबला जीतने के लिए कितने अंक चाहिए?" },
              options: { en: ["6.5", "7.5", "10"], hi: ["6.5", "7.5", "10"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-11-a",
          unlock: "2026-12-11",
          category: { en: "National", hi: "देश" },
          icon: "🏛️",
          title: {
            en: "Congress and BJP clash over delimitation bills and allies",
            hi: "परिसीमन विधेयकों और सहयोगी दलों पर कांग्रेस और भाजपा में टकराव"
          },
          body: {
            en: "The Congress Working Committee, the party's top decision-making body, met in Delhi on Thursday, 10 December. It met a week after Parliament passed the bills that link women's reservation with delimitation (the redrawing of constituencies).\n\nIn a resolution, the Congress accused Prime Minister Narendra Modi and Home Minister Amit Shah of 'rigging' the two-thirds majority needed to pass the bills. Rahul Gandhi said the real fight is between the ideas of the BJP-RSS and those of the Congress. Party leaders were unhappy that most MPs of allies NCP (SP) and RJD voted for the bills, but said no decision has been taken on dropping any ally. Party president Mallikarjun Kharge asked members to prepare candidates for all 850 seats for the 2029 election.\n\nThe BJP rejected the charges. Its spokesperson Sudhanshu Trivedi called them baseless and uncivilised. He said the Congress had lost the trust of the people, of its allies and of women.",
            hi: "कांग्रेस की सबसे बड़ी निर्णय लेने वाली संस्था, कांग्रेस कार्य समिति, की बैठक गुरुवार, 10 दिसंबर को दिल्ली में हुई। यह बैठक संसद में उन विधेयकों के पारित होने के एक हफ़्ते बाद हुई, जो महिला आरक्षण को परिसीमन (निर्वाचन क्षेत्रों के दोबारा निर्धारण) से जोड़ते हैं।\n\nएक प्रस्ताव में कांग्रेस ने प्रधानमंत्री नरेंद्र मोदी और गृह मंत्री अमित शाह पर आरोप लगाया कि विधेयक पास कराने के लिए ज़रूरी दो-तिहाई बहुमत में 'धांधली' की गई। राहुल गांधी ने कहा कि असली लड़ाई भाजपा-आरएसएस और कांग्रेस की विचारधारा के बीच है। पार्टी नेता इस बात से नाराज़ थे कि सहयोगी दलों एनसीपी (एसपी) और राजद के ज़्यादातर सांसदों ने विधेयकों के पक्ष में वोट दिया, लेकिन उन्होंने कहा कि किसी सहयोगी को छोड़ने पर अभी कोई फ़ैसला नहीं हुआ है। पार्टी अध्यक्ष मल्लिकार्जुन खड़गे ने 2029 के चुनाव के लिए सभी 850 सीटों पर उम्मीदवार तैयार करने को कहा।\n\nभाजपा ने इन आरोपों को खारिज कर दिया। पार्टी प्रवक्ता सुधांशु त्रिवेदी ने इन्हें बेबुनियाद और असभ्य बताया। उन्होंने कहा कि कांग्रेस ने जनता, अपने सहयोगियों और महिलाओं, तीनों का भरोसा खो दिया है।"
          },
          keyPoints: {
            en: ["Congress top committee met on 10 December", "Congress says the two-thirds majority was 'rigged'", "Kharge: prepare candidates for all 850 seats", "BJP calls the charges baseless"],
            hi: ["कांग्रेस कार्य समिति की बैठक 10 दिसंबर को", "कांग्रेस का आरोप: दो-तिहाई बहुमत में 'धांधली'", "खड़गे: सभी 850 सीटों के लिए उम्मीदवार तैयार करें", "भाजपा ने आरोपों को बेबुनियाद बताया"]
          },
          source: { name: "Punjab Kesari (IANS)", url: "https://english.punjabkesari.com/india/congress-going-through-its-worst-phase-has-lost-faith-of-people-allies-bjp-slams-cwc-resolution" },
          questions: [
            {
              q: { en: "Which Congress body met on 10 December?", hi: "10 दिसंबर को कांग्रेस की कौन-सी संस्था की बैठक हुई?" },
              options: { en: ["Congress Working Committee", "Election Commission", "Rajya Sabha"], hi: ["कांग्रेस कार्य समिति", "चुनाव आयोग", "राज्यसभा"] },
              answer: 0
            },
            {
              q: { en: "For how many Lok Sabha seats did Kharge ask the party to prepare candidates?", hi: "खड़गे ने पार्टी से कितनी लोकसभा सीटों के लिए उम्मीदवार तैयार करने को कहा?" },
              options: { en: ["543", "850", "1,000"], hi: ["543", "850", "1,000"] },
              answer: 1
            },
            {
              q: { en: "Who replied for the BJP?", hi: "भाजपा की ओर से किसने जवाब दिया?" },
              options: { en: ["Kiren Rijiju", "Amit Shah", "Sudhanshu Trivedi"], hi: ["किरेन रिजिजू", "अमित शाह", "सुधांशु त्रिवेदी"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-11-b",
          unlock: "2026-12-11",
          category: { en: "Health", hi: "स्वास्थ्य" },
          icon: "🦠",
          title: {
            en: "Nipah virus toll rises to five in Telangana",
            hi: "तेलंगाना में निपाह वायरस से मरने वालों की संख्या पांच हुई"
          },
          body: {
            en: "Five people have now died of the Nipah virus in Telangana, after one more death late on Wednesday night. It is the state's first Nipah outbreak. Before this, human cases in India had been found only in Kerala and West Bengal.\n\nOfficials think the outbreak began last month at a gathering in Jagtial district, where people drank palm toddy that was probably contaminated. Of 64 people tested, six had the virus: five have died and one is being treated. Nearly 400 people are in home quarantine and about 300 more are isolated in hospitals.\n\nThe central government has sent an expert team and a mobile laboratory to Hyderabad to speed up testing. Neighbouring Karnataka and Andhra Pradesh have stepped up checks, although they have found no cases so far.\n\nNipah passes from animals, mainly fruit bats, to people, and can cause serious illness of the brain. There is no vaccine, so the Telangana government has advised people not to drink raw palm toddy.",
            hi: "तेलंगाना में बुधवार देर रात एक और मौत के बाद निपाह वायरस से मरने वालों की संख्या पांच हो गई है। राज्य में निपाह का यह पहला प्रकोप है। इससे पहले भारत में इंसानों में इसके मामले सिर्फ़ केरल और पश्चिम बंगाल में मिले थे।\n\nअधिकारियों का मानना है कि यह प्रकोप पिछले महीने जगतियाल ज़िले के एक समारोह से शुरू हुआ, जहां लोगों ने ताड़ी पी थी, जो शायद दूषित थी। जिन 64 लोगों की जांच हुई, उनमें से छह में वायरस मिला: पांच की मौत हो चुकी है और एक का इलाज चल रहा है। लगभग 400 लोग घर पर क्वारंटीन में हैं और करीब 300 लोग अस्पतालों में अलग रखे गए हैं।\n\nकेंद्र सरकार ने जांच तेज़ करने के लिए हैदराबाद में विशेषज्ञों की टीम और एक चलती-फिरती प्रयोगशाला भेजी है। पड़ोसी राज्यों कर्नाटक और आंध्र प्रदेश ने भी निगरानी बढ़ा दी है, हालांकि वहां अब तक कोई मामला नहीं मिला है।\n\nनिपाह जानवरों से, खासकर फल खाने वाले चमगादड़ों से, इंसानों में फैलता है और दिमाग की गंभीर बीमारी कर सकता है। इसका कोई टीका नहीं है, इसलिए तेलंगाना सरकार ने लोगों को कच्ची ताड़ी न पीने की सलाह दी है।"
          },
          keyPoints: {
            en: ["5 deaths, all in Telangana", "Linked to palm toddy at a gathering in Jagtial", "Nearly 700 people quarantined or isolated", "Karnataka and Andhra Pradesh step up checks"],
            hi: ["5 मौतें, सभी तेलंगाना में", "जगतियाल के एक समारोह में पी गई ताड़ी से जुड़ा", "लगभग 700 लोग क्वारंटीन या अलग रखे गए", "कर्नाटक और आंध्र प्रदेश ने निगरानी बढ़ाई"]
          },
          source: { name: "Reuters (via Yahoo News)", url: "https://www.yahoo.com/news/articles/nipah-virus-death-toll-southern-035450140.html" },
          questions: [
            {
              q: { en: "In which state have the Nipah deaths happened?", hi: "निपाह से मौतें किस राज्य में हुई हैं?" },
              options: { en: ["Kerala", "Telangana", "West Bengal"], hi: ["केरल", "तेलंगाना", "पश्चिम बंगाल"] },
              answer: 1
            },
            {
              q: { en: "Which drink is thought to have spread the infection?", hi: "माना जा रहा है कि संक्रमण किस पेय से फैला?" },
              options: { en: ["Palm toddy", "Milk", "Sugarcane juice"], hi: ["ताड़ी", "दूध", "गन्ने का रस"] },
              answer: 0
            },
            {
              q: { en: "How many people have died so far?", hi: "अब तक कितने लोगों की मौत हुई है?" },
              options: { en: ["Two", "Ten", "Five"], hi: ["दो", "दस", "पांच"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-11-c",
          unlock: "2026-12-11",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "📉",
          title: {
            en: "Sensex falls 673 points after US raises interest rates",
            hi: "अमेरिका में ब्याज दर बढ़ने के बाद सेंसेक्स 673 अंक गिरा"
          },
          body: {
            en: "Indian share markets fell sharply on Thursday, 10 December. The Sensex lost 673 points, or 0.8%, to close at 83,840. The Nifty fell 244 points to 25,719. This ended four days of small gains.\n\nThe fall came after the US Federal Reserve, America's central bank, raised its interest rate by a quarter of a percentage point, to between 4% and 4.25%. Markets had expected this, but the Fed also said rates may rise by at least half a percentage point more in 2027, because prices in the US are still rising too fast. Higher US rates can pull foreign money away from markets like India.\n\nAll sectors ended lower. IT, metal and media shares fell more than 1%. Reliance Industries dropped about 3.5%, and JSW Steel and HCL Technologies also fell. A few shares rose, including Bharat Electronics and Mahindra & Mahindra. The rupee also weakened against the dollar.",
            hi: "गुरुवार, 10 दिसंबर को भारतीय शेयर बाज़ार में तेज़ गिरावट आई। सेंसेक्स 673 अंक, यानी 0.8%, गिरकर 83,840 पर बंद हुआ। निफ्टी 244 अंक गिरकर 25,719 पर आ गया। इससे चार दिन से चल रही हल्की बढ़त का सिलसिला टूट गया।\n\nयह गिरावट अमेरिका के केंद्रीय बैंक, फेडरल रिज़र्व, के फ़ैसले के बाद आई, जिसने अपनी ब्याज दर चौथाई प्रतिशत अंक बढ़ाकर 4% से 4.25% के बीच कर दी। बाज़ार को इसकी उम्मीद थी, लेकिन फेड ने यह भी कहा कि 2027 में दरें कम से कम आधा प्रतिशत अंक और बढ़ सकती हैं, क्योंकि अमेरिका में महंगाई अब भी बहुत तेज़ी से बढ़ रही है। अमेरिका में ऊंची ब्याज दरें विदेशी पैसे को भारत जैसे बाज़ारों से दूर खींच सकती हैं।\n\nसभी सेक्टर नीचे बंद हुए। आईटी, धातु और मीडिया शेयर 1% से ज़्यादा गिरे। रिलायंस इंडस्ट्रीज़ करीब 3.5% गिरा, और जेएसडब्ल्यू स्टील व एचसीएल टेक्नोलॉजीज़ में भी गिरावट रही। कुछ शेयर बढ़े भी, जैसे भारत इलेक्ट्रॉनिक्स और महिंद्रा एंड महिंद्रा। डॉलर के मुकाबले रुपया भी कमज़ोर हुआ।"
          },
          keyPoints: {
            en: ["Sensex down 673 points to 83,840", "Nifty down 244 points to 25,719", "US Fed raised its rate by 0.25 points", "IT, metal and media shares fell most"],
            hi: ["सेंसेक्स 673 अंक गिरकर 83,840 पर", "निफ्टी 244 अंक गिरकर 25,719 पर", "अमेरिकी फेड ने दर 0.25 अंक बढ़ाई", "आईटी, धातु और मीडिया शेयर सबसे ज़्यादा गिरे"]
          },
          source: { name: "HDFC Sky", url: "https://hdfcsky.com/news/market-close-report-today-december-10-2026-nifty-sensex-slide-as-fed-fear-grips-markets" },
          questions: [
            {
              q: { en: "How many points did the Sensex fall?", hi: "सेंसेक्स कितने अंक गिरा?" },
              options: { en: ["244", "673", "1,000"], hi: ["244", "673", "1,000"] },
              answer: 1
            },
            {
              q: { en: "Which country's central bank raised its interest rate?", hi: "किस देश के केंद्रीय बैंक ने ब्याज दर बढ़ाई?" },
              options: { en: ["Japan", "India", "USA"], hi: ["जापान", "भारत", "अमेरिका"] },
              answer: 2
            },
            {
              q: { en: "Which company's shares fell about 3.5%?", hi: "किस कंपनी के शेयर करीब 3.5% गिरे?" },
              options: { en: ["Reliance Industries", "Titan", "Maruti Suzuki"], hi: ["रिलायंस इंडस्ट्रीज़", "टाइटन", "मारुति सुज़ुकी"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-11-d",
          unlock: "2026-12-11",
          category: { en: "Ambala", hi: "अंबाला" },
          icon: "🚆",
          title: {
            en: "Ambala–Ludhiana passenger trains cancelled for two months",
            hi: "अंबाला-लुधियाना पैसेंजर ट्रेनें दो महीने के लिए रद्द"
          },
          body: {
            en: "The passenger trains between Ambala Cantt and Ludhiana will not run for about two months, from 14 December 2026 to 12 February 2027. Northern Railway announced this on Thursday.\n\nTrain 64523 from Ambala Cantt to Ludhiana Junction, and train 64522 on the return journey, are both cancelled, a total of 61 trips. The reason is the rebuilding of Ludhiana Junction station, where new foot overbridges, a roof over the tracks and an upper concourse are being built. Its platforms will be closed in turns, for 13 to 22 days each.\n\nSeveral other trains that run through Ludhiana are also cancelled for the same period, and some will stop short at nearby stations such as Phillaur.\n\nRailway officials have asked passengers to check the latest status of their train on the NTES app, or by calling the helpline 139, before they travel.",
            hi: "अंबाला कैंट और लुधियाना के बीच चलने वाली पैसेंजर ट्रेनें करीब दो महीने, 14 दिसंबर 2026 से 12 फ़रवरी 2027 तक, नहीं चलेंगी। उत्तर रेलवे ने गुरुवार को यह जानकारी दी।\n\nअंबाला कैंट से लुधियाना जंक्शन जाने वाली ट्रेन 64523 और वापसी की ट्रेन 64522, दोनों रद्द रहेंगी, यानी कुल 61 फेरे। इसकी वजह लुधियाना जंक्शन स्टेशन का पुनर्विकास है, जहां नए फुट ओवरब्रिज, पटरियों के ऊपर छत और ऊपर एक बड़ा हॉल (कॉनकोर्स) बनाया जा रहा है। वहां के प्लेटफ़ॉर्म बारी-बारी से 13 से 22 दिन तक बंद रहेंगे।\n\nलुधियाना से होकर जाने वाली कई और ट्रेनें भी इसी दौरान रद्द रहेंगी, और कुछ ट्रेनें पास के स्टेशनों, जैसे फिल्लौर, पर ही रुक जाएंगी।\n\nरेलवे अधिकारियों ने यात्रियों से कहा है कि यात्रा से पहले NTES ऐप पर या हेल्पलाइन 139 पर फ़ोन करके अपनी ट्रेन की ताज़ा स्थिति ज़रूर देख लें।"
          },
          keyPoints: {
            en: ["No Ambala Cantt–Ludhiana trains from 14 Dec to 12 Feb", "Trains 64523 and 64522: 61 trips cancelled", "Reason: rebuilding of Ludhiana Junction", "Check NTES or call 139 before travelling"],
            hi: ["14 दिसंबर से 12 फ़रवरी तक अंबाला कैंट-लुधियाना ट्रेनें बंद", "ट्रेन 64523 और 64522: 61 फेरे रद्द", "वजह: लुधियाना जंक्शन का पुनर्विकास", "यात्रा से पहले NTES देखें या 139 पर फ़ोन करें"]
          },
          source: { name: "Amar Ujala", url: "https://amarujala.com/haryana/ambala/trains-between-ambala-and-ludhiana-will-remain-cancelled-for-two-months-ambala-news-c-36-1-amb1001-173932-2026-12-11" },
          questions: [
            {
              q: { en: "From which date will these trains stop running?", hi: "ये ट्रेनें किस तारीख से बंद होंगी?" },
              options: { en: ["1 December", "14 December", "25 December"], hi: ["1 दिसंबर", "14 दिसंबर", "25 दिसंबर"] },
              answer: 1
            },
            {
              q: { en: "Why have the trains been cancelled?", hi: "ट्रेनें क्यों रद्द की गई हैं?" },
              options: { en: ["Fog", "A strike", "Rebuilding of Ludhiana station"], hi: ["कोहरा", "हड़ताल", "लुधियाना स्टेशन का पुनर्विकास"] },
              answer: 2
            },
            {
              q: { en: "Which helpline number can passengers call?", hi: "यात्री किस हेल्पलाइन नंबर पर फ़ोन कर सकते हैं?" },
              options: { en: ["139", "100", "108"], hi: ["139", "100", "108"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-11-e",
          unlock: "2026-12-11",
          category: { en: "Sport", hi: "खेल" },
          icon: "♟️",
          title: {
            en: "Sindarov beats Gukesh to become world chess champion",
            hi: "सिंदारोव ने गुकेश को हराकर विश्व शतरंज खिताब जीता"
          },
          body: {
            en: "India's D Gukesh has lost his world chess title. Javokhir Sindarov of Uzbekistan won the World Championship match in Geneva, Switzerland, on Thursday, 10 December, with one game still left to play. The final score was 7.5 to 5.5.\n\nSindarov needed only a draw in game 13, and he got it after a long, tense game. Gukesh, playing with the black pieces, pushed hard for a win and had a chance late in the game, but missed it, and Sindarov held on.\n\nOver the match, Sindarov won games 5, 6 and 12, and Gukesh won game 11. The other nine games were draws. Sindarov, who turned 21 during the match, becomes the 19th undisputed world champion. It was the youngest title match in history.\n\nGukesh, who won the title in 2024, congratulated Sindarov. He said he has always fought till the very end in his career.",
            hi: "भारत के डी गुकेश ने अपना विश्व शतरंज खिताब गंवा दिया है। उज़्बेकिस्तान के जावोखिर सिंदारोव ने गुरुवार, 10 दिसंबर को स्विट्ज़रलैंड के जिनेवा में विश्व चैंपियनशिप मुकाबला एक गेम बाकी रहते ही जीत लिया। अंतिम स्कोर 7.5 और 5.5 रहा।\n\nसिंदारोव को 13वें गेम में सिर्फ़ ड्रॉ चाहिए था, और लंबे, तनाव भरे खेल के बाद उन्हें ड्रॉ मिल गया। काले मोहरों से खेल रहे गुकेश ने जीत के लिए पूरा ज़ोर लगाया और खेल के आखिर में उन्हें एक मौका भी मिला, लेकिन वे उसे चूक गए और सिंदारोव टिके रहे।\n\nपूरे मुकाबले में सिंदारोव ने गेम 5, 6 और 12 जीते, जबकि गुकेश ने गेम 11 जीता। बाकी नौ गेम ड्रॉ रहे। मुकाबले के दौरान 21 साल के हुए सिंदारोव अब 19वें निर्विवाद विश्व चैंपियन हैं। यह इतिहास का सबसे कम उम्र वाला खिताबी मुकाबला था।\n\n2024 में खिताब जीतने वाले गुकेश ने सिंदारोव को बधाई दी। उन्होंने कहा कि अपने करियर में वे हमेशा आखिर तक लड़ते आए हैं।"
          },
          keyPoints: {
            en: ["Sindarov (Uzbekistan) won 7.5–5.5", "Title decided by a draw in game 13", "Sindarov won three games, Gukesh one", "Sindarov is the 19th world champion"],
            hi: ["सिंदारोव (उज़्बेकिस्तान) 7.5–5.5 से जीते", "13वें गेम के ड्रॉ से खिताब तय", "सिंदारोव ने तीन गेम जीते, गुकेश ने एक", "सिंदारोव 19वें विश्व चैंपियन"]
          },
          source: { name: "Asianet Newsable (ANI)", url: "https://newsable.asianetnews.com/sports/javokhir-sindarov-crowned-world-chess-champion-after-defeating-gukesh-articleshow-p078ffm" },
          questions: [
            {
              q: { en: "What was the final score of the match?", hi: "मुकाबले का अंतिम स्कोर क्या रहा?" },
              options: { en: ["6.5–6.5", "8–6", "7.5–5.5"], hi: ["6.5–6.5", "8–6", "7.5–5.5"] },
              answer: 2
            },
            {
              q: { en: "Which country is the new world champion from?", hi: "नए विश्व चैंपियन किस देश के हैं?" },
              options: { en: ["Uzbekistan", "Norway", "China"], hi: ["उज़्बेकिस्तान", "नॉर्वे", "चीन"] },
              answer: 0
            },
            {
              q: { en: "Which game did Gukesh win?", hi: "गुकेश ने कौन-सा गेम जीता?" },
              options: { en: ["Game 5", "Game 11", "Game 13"], hi: ["गेम 5", "गेम 11", "गेम 13"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-12-a",
          unlock: "2026-12-12",
          category: { en: "National", hi: "देश" },
          icon: "🇨🇦",
          title: {
            en: "Modi in Canada; trade deal expected after talks with Carney",
            hi: "मोदी कनाडा में; कार्नी से बातचीत के बाद व्यापार समझौते की उम्मीद"
          },
          body: {
            en: "Prime Minister Narendra Modi reached Toronto on Friday, 11 December, for a two-day visit to Canada. It is his first bilateral visit to the country since 2015. Tens of thousands of people of Indian origin were expected at his rally that evening at the Rogers Centre stadium.\n\nModi meets Canadian Prime Minister Mark Carney in Ottawa on Saturday. The two are expected to announce that talks on a free trade agreement are complete. The countries want trade between them to grow from about 30 billion Canadian dollars in 2025 to 70 billion by 2030.\n\nRelations had broken down in 2023, after Canada linked Indian agents to the killing of Sikh separatist Hardeep Singh Nijjar near Vancouver. India has always denied this, and in 2024 both countries expelled six of each other's diplomats.\n\nCarney chose not to attend the Toronto rally, calling it more of a personal event for Modi. Sikh groups protested outside the stadium. After Canada, Modi goes to the G20 summit in Florida.",
            hi: "प्रधानमंत्री नरेंद्र मोदी शुक्रवार, 11 दिसंबर को दो दिन की कनाडा यात्रा पर टोरंटो पहुंचे। 2015 के बाद यह उनकी पहली द्विपक्षीय कनाडा यात्रा है। उसी शाम रॉजर्स सेंटर स्टेडियम में उनकी सभा में भारतीय मूल के हज़ारों लोगों के आने की उम्मीद थी।\n\nशनिवार को मोदी ओटावा में कनाडा के प्रधानमंत्री मार्क कार्नी से मिलेंगे। उम्मीद है कि दोनों नेता मुक्त व्यापार समझौते की बातचीत पूरी होने की घोषणा करेंगे। दोनों देश चाहते हैं कि आपसी व्यापार 2025 के लगभग 30 अरब कनाडाई डॉलर से बढ़कर 2030 तक 70 अरब हो जाए।\n\n2023 में रिश्ते तब बिगड़ गए थे, जब कनाडा ने वैंकूवर के पास सिख अलगाववादी हरदीप सिंह निज्जर की हत्या से भारतीय एजेंटों को जोड़ा था। भारत ने इससे हमेशा इनकार किया है। 2024 में दोनों देशों ने एक-दूसरे के छह-छह राजनयिकों को निकाल दिया था।\n\nकार्नी टोरंटो की सभा में नहीं गए। उन्होंने इसे मोदी का अपना कार्यक्रम बताया। स्टेडियम के बाहर सिख संगठनों ने विरोध प्रदर्शन किया। कनाडा के बाद मोदी फ्लोरिडा में होने वाले जी20 शिखर सम्मेलन में जाएंगे।"
          },
          keyPoints: {
            en: ["First bilateral visit to Canada since 2015", "Meeting with PM Mark Carney in Ottawa on Saturday", "Trade target: 70 billion Canadian dollars by 2030", "Next stop: G20 summit in Florida"],
            hi: ["2015 के बाद पहली द्विपक्षीय कनाडा यात्रा", "शनिवार को ओटावा में प्रधानमंत्री मार्क कार्नी से मुलाक़ात", "व्यापार लक्ष्य: 2030 तक 70 अरब कनाडाई डॉलर", "अगला पड़ाव: फ्लोरिडा में जी20 सम्मेलन"]
          },
          source: { name: "ABC News (AP)", url: "https://abcnews.com/Business/wireStory/indias-modi-visits-canada-free-trade-deal-sight-138838418" },
          questions: [
            {
              q: { en: "In which city did Modi hold a rally in Canada?", hi: "मोदी ने कनाडा के किस शहर में सभा की?" },
              options: { en: ["Vancouver", "Toronto", "Montreal"], hi: ["वैंकूवर", "टोरंटो", "मॉन्ट्रियल"] },
              answer: 1
            },
            {
              q: { en: "What is Canada's Prime Minister called?", hi: "कनाडा के प्रधानमंत्री का नाम क्या है?" },
              options: { en: ["Mark Carney", "Justin Trudeau", "Pierre Poilievre"], hi: ["मार्क कार्नी", "जस्टिन ट्रूडो", "पियरे पॉलिएव"] },
              answer: 0
            },
            {
              q: { en: "Where does Modi go after Canada?", hi: "कनाडा के बाद मोदी कहां जाएंगे?" },
              options: { en: ["London", "Tokyo", "G20 summit in Florida"], hi: ["लंदन", "टोक्यो", "फ्लोरिडा में जी20 सम्मेलन"] },
              answer: 2
            }
          ]
        },
        {
          id: "2026-12-12-b",
          unlock: "2026-12-12",
          category: { en: "Economy", hi: "अर्थव्यवस्था" },
          icon: "📈",
          title: {
            en: "Sensex bounces back, gaining over 750 points",
            hi: "सेंसेक्स में ज़ोरदार वापसी, 750 से ज़्यादा अंक चढ़ा"
          },
          body: {
            en: "Share prices recovered strongly on Friday, 11 December, a day after a sharp fall caused by higher US interest rates.\n\nThe markets opened lower in the morning. But buying picked up during the day, including by foreign investors. The BSE Sensex closed at 84,605, up more than 750 points, or about 0.9%. The NSE Nifty closed at 25,922, up more than 200 points.\n\nCar makers and banks led the rise. Tata Motors Passenger Vehicles, Axis Bank, IndiGo's parent InterGlobe Aviation, Bajaj Auto and Mahindra & Mahindra were among the biggest gainers. Shares of IT companies and metal companies fell. Infosys, Dr. Reddy's Laboratories and HCL Technologies were among the losers.\n\nA fall in world crude oil prices also helped. Brent crude was about 86 dollars a barrel in the afternoon. Cheaper oil is good news for India, which imports most of its oil.",
            hi: "शुक्रवार, 11 दिसंबर को शेयर बाज़ार ने ज़ोरदार वापसी की। एक दिन पहले अमेरिका में ब्याज दरें बढ़ने से बाज़ार तेज़ी से गिरा था।\n\nसुबह बाज़ार गिरावट के साथ खुला, लेकिन दिन में खरीदारी बढ़ी, जिसमें विदेशी निवेशक भी शामिल थे। बीएसई सेंसेक्स 750 से ज़्यादा अंक, यानी लगभग 0.9%, चढ़कर 84,605 पर बंद हुआ। एनएसई निफ्टी 200 से ज़्यादा अंक बढ़कर 25,922 पर बंद हुआ।\n\nकार कंपनियों और बैंकों के शेयर सबसे आगे रहे। टाटा मोटर्स पैसेंजर व्हीकल्स, एक्सिस बैंक, इंडिगो की मूल कंपनी इंटरग्लोब एविएशन, बजाज ऑटो और महिंद्रा एंड महिंद्रा सबसे ज़्यादा बढ़ने वालों में थे। आईटी और धातु कंपनियों के शेयर गिरे। इंफोसिस, डॉ. रेड्डीज़ लैबोरेटरीज़ और एचसीएल टेक्नोलॉजीज़ गिरने वालों में रहे।\n\nदुनिया में कच्चे तेल के दाम घटने से भी मदद मिली। दोपहर में ब्रेंट कच्चा तेल लगभग 86 डॉलर प्रति बैरल था। सस्ता तेल भारत के लिए अच्छी खबर है, क्योंकि भारत अपना ज़्यादातर तेल बाहर से खरीदता है।"
          },
          keyPoints: {
            en: ["Sensex closed at 84,605, up over 750 points", "Nifty closed at 25,922", "Car makers and banks led the gains", "Cheaper crude oil helped"],
            hi: ["सेंसेक्स 750 से ज़्यादा अंक चढ़कर 84,605 पर बंद", "निफ्टी 25,922 पर बंद", "कार कंपनियां और बैंक सबसे आगे", "सस्ते कच्चे तेल से मदद"]
          },
          source: { name: "Kotak Neo", url: "https://www.kotakneo.com/news/market-news/closing-bell-11-december-2026-benchmarks-recover-from-early-selling-pressure-close-in-positive-territory/" },
          questions: [
            {
              q: { en: "Roughly how many points did the Sensex gain on 11 December?", hi: "11 दिसंबर को सेंसेक्स लगभग कितने अंक चढ़ा?" },
              options: { en: ["About 150", "About 400", "Over 750"], hi: ["लगभग 150", "लगभग 400", "750 से ज़्यादा"] },
              answer: 2
            },
            {
              q: { en: "Which shares led the rise?", hi: "किन शेयरों ने बढ़त की अगुवाई की?" },
              options: { en: ["Car makers and banks", "IT companies", "Metal companies"], hi: ["कार कंपनियां और बैंक", "आईटी कंपनियां", "धातु कंपनियां"] },
              answer: 0
            },
            {
              q: { en: "What else helped the market?", hi: "बाज़ार को और किस बात से मदद मिली?" },
              options: { en: ["A rise in gold prices", "A fall in crude oil prices", "A cut in GST"], hi: ["सोने के दाम बढ़ना", "कच्चे तेल के दाम घटना", "जीएसटी में कटौती"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-12-c",
          unlock: "2026-12-12",
          category: { en: "Haryana", hi: "हरियाणा" },
          icon: "🥔",
          title: {
            en: "Potato buying begins at Mulana mandi in Ambala",
            hi: "अंबाला की मुलाना मंडी में आलू की खरीद शुरू"
          },
          body: {
            en: "Potato buying has started at the Mulana grain market (mandi) in Ambala district. The first day of buying was Friday, 11 December.\n\nUntil now, potato farmers of the area had to take their crop to markets in Babain, Pipli or Shahabad. Selling close to home will save them time and transport costs.\n\nBidding started at 800 rupees a quintal and went up to 1,050 rupees a quintal on the first day. Farmers said this was about 2 rupees a kilo more than the going market rate.\n\nFormer MLA Santosh Sarwan and market committee chairman Jasmer Rana started the buying. The first lot came from Darshan Singh, a farmer from Sardehdi village. He was honoured with a shawl and a reward of 1,100 rupees.\n\nFarmers and commission agents had asked Haryana's Agriculture Minister Shyam Singh Rana for this when he visited the mandi on 24 November. They thanked Chief Minister Nayab Singh Saini and the minister.",
            hi: "अंबाला ज़िले की मुलाना अनाज मंडी में आलू की खरीद शुरू हो गई है। खरीद का पहला दिन शुक्रवार, 11 दिसंबर था।\n\nअब तक इलाके के आलू किसानों को अपनी फ़सल बबैन, पिपली या शाहाबाद की मंडियों में ले जानी पड़ती थी। घर के पास बिक्री होने से उनका समय और ढुलाई का खर्च बचेगा।\n\nपहले दिन बोली 800 रुपये प्रति क्विंटल से शुरू हुई और 1,050 रुपये प्रति क्विंटल तक पहुंची। किसानों ने बताया कि यह बाज़ार भाव से लगभग 2 रुपये प्रति किलो ज़्यादा है।\n\nपूर्व विधायक संतोष सारवान और मार्केट कमेटी के चेयरमैन जसमेर राणा ने खरीद शुरू कराई। पहली ढेरी सरदेहड़ी गांव के किसान दर्शन सिंह की थी। उन्हें शॉल और 1,100 रुपये का इनाम देकर सम्मानित किया गया।\n\nकिसानों और आढ़तियों ने 24 नवंबर को मंडी आए हरियाणा के कृषि मंत्री श्याम सिंह राणा से यह मांग की थी। उन्होंने मुख्यमंत्री नायब सिंह सैनी और कृषि मंत्री का धन्यवाद किया।"
          },
          keyPoints: {
            en: ["Potato buying began at Mulana mandi on 11 December", "Price went up to 1,050 rupees a quintal", "Farmers no longer need to go to Babain, Pipli or Shahabad", "Demand was made to the Agriculture Minister on 24 November"],
            hi: ["11 दिसंबर को मुलाना मंडी में आलू की खरीद शुरू", "भाव 1,050 रुपये प्रति क्विंटल तक पहुंचा", "किसानों को अब बबैन, पिपली या शाहाबाद नहीं जाना पड़ेगा", "24 नवंबर को कृषि मंत्री से की गई थी मांग"]
          },
          source: { name: "Amar Ujala", url: "https://www.amarujala.com/haryana/ambala/potato-procurement-begins-at-mulana-mandi-prices-reach-up-to-rs-1050-per-quintal-on-the-first-day-ambala-news-c-36-1-amb1002-173954-2026-12-12" },
          questions: [
            {
              q: { en: "Which crop is now being bought at Mulana mandi?", hi: "मुलाना मंडी में अब किस फ़सल की खरीद हो रही है?" },
              options: { en: ["Wheat", "Potato", "Sugarcane"], hi: ["गेहूं", "आलू", "गन्ना"] },
              answer: 1
            },
            {
              q: { en: "What was the highest price on the first day?", hi: "पहले दिन सबसे ऊंचा भाव क्या रहा?" },
              options: { en: ["800 rupees a quintal", "1,050 rupees a quintal", "1,500 rupees a quintal"], hi: ["800 रुपये प्रति क्विंटल", "1,050 रुपये प्रति क्विंटल", "1,500 रुपये प्रति क्विंटल"] },
              answer: 1
            },
            {
              q: { en: "How was the farmer with the first lot rewarded?", hi: "पहली ढेरी वाले किसान को क्या इनाम मिला?" },
              options: { en: ["A shawl and 1,100 rupees", "A tractor", "A gold medal"], hi: ["शॉल और 1,100 रुपये", "एक ट्रैक्टर", "एक स्वर्ण पदक"] },
              answer: 0
            }
          ]
        },
        {
          id: "2026-12-12-d",
          unlock: "2026-12-12",
          category: { en: "Sport", hi: "खेल" },
          icon: "🏸",
          title: {
            en: "Lakshya Sen beats world champion to reach World Tour Finals semis",
            hi: "लक्ष्य सेन विश्व चैंपियन को हराकर वर्ल्ड टूर फ़ाइनल्स के सेमीफ़ाइनल में"
          },
          body: {
            en: "India's badminton star Lakshya Sen has reached the semi-finals of the BWF World Tour Finals in Hangzhou, China. This season-ending event brings together only the year's top eight players in each event.\n\nOn Friday, 11 December, Lakshya beat world champion Alex Lanier of France 21-12, 21-13. The match lasted 45 minutes. Lanier led 5-1 early in the first game, but Lakshya came back strongly and did not lose a game after that.\n\nIt was Lakshya's third win in three group matches. Earlier he beat Kunlavut Vitidsarn of Thailand and Anders Antonsen of Denmark, so he finished top of his group.\n\nThis is his first semi-final at the World Tour Finals since 2021, when he lost to Viktor Axelsen. The semi-finals are on Saturday, 12 December, and the final on Sunday.\n\nIn the women's event, PV Sindhu could not reach the semi-finals.",
            hi: "भारत के बैडमिंटन स्टार लक्ष्य सेन चीन के हांगझोउ में चल रहे बीडब्ल्यूएफ़ वर्ल्ड टूर फ़ाइनल्स के सेमीफ़ाइनल में पहुंच गए हैं। साल के अंत में होने वाले इस टूर्नामेंट में हर वर्ग के सिर्फ़ शीर्ष आठ खिलाड़ी खेलते हैं।\n\nशुक्रवार, 11 दिसंबर को लक्ष्य ने फ्रांस के विश्व चैंपियन एलेक्स लानियर को 21-12, 21-13 से हराया। मैच 45 मिनट चला। पहले गेम में लानियर 5-1 से आगे थे, लेकिन लक्ष्य ने ज़ोरदार वापसी की और इसके बाद कोई गेम नहीं हारे।\n\nग्रुप के तीनों मैचों में यह लक्ष्य की तीसरी जीत थी। इससे पहले उन्होंने थाईलैंड के कुनलावुत वितिदसर्न और डेनमार्क के एंडर्स एंटोनसेन को हराया था, इसलिए वे अपने ग्रुप में पहले स्थान पर रहे।\n\n2021 के बाद यह इस टूर्नामेंट में उनका पहला सेमीफ़ाइनल है। तब वे विक्टर एक्सेलसेन से हारे थे। सेमीफ़ाइनल शनिवार, 12 दिसंबर को और फ़ाइनल रविवार को है।\n\nमहिला वर्ग में पीवी सिंधु सेमीफ़ाइनल में नहीं पहुंच सकीं।"
          },
          keyPoints: {
            en: ["Beat world champion Alex Lanier 21-12, 21-13", "Won all three group matches", "First semi-final at this event since 2021", "Event held in Hangzhou, China"],
            hi: ["विश्व चैंपियन एलेक्स लानियर को 21-12, 21-13 से हराया", "ग्रुप के तीनों मैच जीते", "2021 के बाद इस टूर्नामेंट का पहला सेमीफ़ाइनल", "टूर्नामेंट चीन के हांगझोउ में"]
          },
          source: { name: "IANS", url: "https://ianslive.in/lakshya-sen-beats-world-champion-alex-lanier-reaches-semis-at-bwf-world-tour-finals--20261211181137" },
          questions: [
            {
              q: { en: "Which sport does Lakshya Sen play?", hi: "लक्ष्य सेन कौन-सा खेल खेलते हैं?" },
              options: { en: ["Tennis", "Table tennis", "Badminton"], hi: ["टेनिस", "टेबल टेनिस", "बैडमिंटन"] },
              answer: 2
            },
            {
              q: { en: "Whom did Lakshya beat on 11 December?", hi: "11 दिसंबर को लक्ष्य ने किसे हराया?" },
              options: { en: ["World champion Alex Lanier", "Viktor Axelsen", "PV Sindhu"], hi: ["विश्व चैंपियन एलेक्स लानियर", "विक्टर एक्सेलसेन", "पीवी सिंधु"] },
              answer: 0
            },
            {
              q: { en: "In which country is the tournament being held?", hi: "यह टूर्नामेंट किस देश में हो रहा है?" },
              options: { en: ["Japan", "China", "Indonesia"], hi: ["जापान", "चीन", "इंडोनेशिया"] },
              answer: 1
            }
          ]
        },
        {
          id: "2026-12-12-e",
          unlock: "2026-12-12",
          category: { en: "Health & culture", hi: "स्वास्थ्य और संस्कृति" },
          icon: "🌿",
          title: {
            en: "World Ayurveda Congress under way in Bhubaneswar",
            hi: "भुवनेश्वर में विश्व आयुर्वेद कांग्रेस शुरू"
          },
          body: {
            en: "The 11th World Ayurveda Congress is being held in Bhubaneswar, the capital of Odisha, from 10 to 13 December. It is taking place at the Janata Maidan ground.\n\nAbout 10,000 delegates from 45 countries are expected. They include doctors, researchers, medicine makers, government officials and representatives of the World Health Organization. The theme is 'Integrated Ayurveda for Global Health'.\n\nThe meeting is organised by the World Ayurveda Foundation, with the Union Ministry of Ayush and the Odisha government. Around 1,400 research papers will be discussed. Experts will talk about how Ayurveda can work alongside modern medicine, and even how new technology such as AI can help.\n\nAlongside it, the National Arogya Expo has more than 200 stalls of herbal products, Ayurveda hospitals and wellness groups. It is open to the public from 10 am to 8 pm, and visitors can get free health check-ups from Ayush doctors. Over 1.5 lakh visitors are expected over the four days.",
            hi: "11वीं विश्व आयुर्वेद कांग्रेस ओडिशा की राजधानी भुवनेश्वर में 10 से 13 दिसंबर तक हो रही है। इसका आयोजन जनता मैदान में किया गया है।\n\nइसमें 45 देशों से लगभग 10,000 प्रतिनिधियों के आने की उम्मीद है। इनमें डॉक्टर, शोधकर्ता, दवा निर्माता, सरकारी अधिकारी और विश्व स्वास्थ्य संगठन के प्रतिनिधि शामिल हैं। इसका विषय है 'वैश्विक स्वास्थ्य के लिए एकीकृत आयुर्वेद'।\n\nयह सम्मेलन विश्व आयुर्वेद फ़ाउंडेशन, केंद्रीय आयुष मंत्रालय और ओडिशा सरकार मिलकर करा रहे हैं। लगभग 1,400 शोध-पत्रों पर चर्चा होगी। विशेषज्ञ इस पर बात करेंगे कि आयुर्वेद आधुनिक चिकित्सा के साथ कैसे काम कर सकता है, और एआई जैसी नई तकनीक इसमें कैसे मदद कर सकती है।\n\nइसके साथ राष्ट्रीय आरोग्य एक्सपो भी लगा है, जिसमें जड़ी-बूटी उत्पादों, आयुर्वेद अस्पतालों और वेलनेस संस्थाओं के 200 से ज़्यादा स्टॉल हैं। यह आम लोगों के लिए सुबह 10 से रात 8 बजे तक खुला है, और यहां आयुष डॉक्टरों से मुफ़्त स्वास्थ्य जांच कराई जा सकती है। चार दिनों में डेढ़ लाख से ज़्यादा लोगों के आने की उम्मीद है।"
          },
          keyPoints: {
            en: ["11th World Ayurveda Congress, 10–13 December", "About 10,000 delegates from 45 countries", "Theme: Integrated Ayurveda for Global Health", "Free health check-ups at the Arogya Expo"],
            hi: ["11वीं विश्व आयुर्वेद कांग्रेस, 10–13 दिसंबर", "45 देशों से लगभग 10,000 प्रतिनिधि", "विषय: वैश्विक स्वास्थ्य के लिए एकीकृत आयुर्वेद", "आरोग्य एक्सपो में मुफ़्त स्वास्थ्य जांच"]
          },
          source: { name: "OdishaBytes", url: "https://odishabytes.com/world-ayurveda-congress-in-bhubaneswar-from-december-10/" },
          questions: [
            {
              q: { en: "In which city is the World Ayurveda Congress being held?", hi: "विश्व आयुर्वेद कांग्रेस किस शहर में हो रही है?" },
              options: { en: ["Bhubaneswar", "Kochi", "Varanasi"], hi: ["भुवनेश्वर", "कोच्चि", "वाराणसी"] },
              answer: 0
            },
            {
              q: { en: "About how many countries are sending delegates?", hi: "लगभग कितने देशों से प्रतिनिधि आ रहे हैं?" },
              options: { en: ["15", "45", "100"], hi: ["15", "45", "100"] },
              answer: 1
            },
            {
              q: { en: "What can visitors get free at the Arogya Expo?", hi: "आरोग्य एक्सपो में लोगों को मुफ़्त में क्या मिल सकता है?" },
              options: { en: ["Train tickets", "Cooking classes", "Health check-ups"], hi: ["रेल टिकट", "खाना बनाने की कक्षा", "स्वास्थ्य जांच"] },
              answer: 2
            }
          ]
        }
  ],

  // Bonus general-knowledge quiz about India (doesn't change)
  gk: [
    { q: { en: "In which year was the Indian National Congress founded?", hi: "भारतीय राष्ट्रीय कांग्रेस की स्थापना किस वर्ष हुई?" }, options: { en: ["1857", "1885", "1905"], hi: ["1857", "1885", "1905"] }, answer: 1 },
    { q: { en: "Who was India's first Prime Minister?", hi: "भारत के पहले प्रधानमंत्री कौन थे?" }, options: { en: ["Sardar Patel", "Jawaharlal Nehru", "Lal Bahadur Shastri"], hi: ["सरदार पटेल", "जवाहरलाल नेहरू", "लाल बहादुर शास्त्री"] }, answer: 1 },
    { q: { en: "When did India's Constitution come into force?", hi: "भारत का संविधान कब लागू हुआ?" }, options: { en: ["15 August 1947", "26 January 1950", "26 November 1949"], hi: ["15 अगस्त 1947", "26 जनवरी 1950", "26 नवंबर 1949"] }, answer: 1 },
    { q: { en: "In which year was the BJP founded?", hi: "भाजपा की स्थापना किस वर्ष हुई?" }, options: { en: ["1977", "1980", "1984"], hi: ["1977", "1980", "1984"] }, answer: 1 },
    { q: { en: "Who was India's first woman Prime Minister?", hi: "भारत की पहली महिला प्रधानमंत्री कौन थीं?" }, options: { en: ["Pratibha Patil", "Indira Gandhi", "Sushma Swaraj"], hi: ["प्रतिभा पाटिल", "इंदिरा गांधी", "सुषमा स्वराज"] }, answer: 1 },
    { q: { en: "Who was Prime Minister when the 1991 economic reforms began?", hi: "1991 के आर्थिक सुधारों के समय प्रधानमंत्री कौन थे?" }, options: { en: ["Rajiv Gandhi", "P. V. Narasimha Rao", "Chandra Shekhar"], hi: ["राजीव गांधी", "पी. वी. नरसिम्हा राव", "चंद्रशेखर"] }, answer: 1 },
    { q: { en: "Who was Prime Minister during the 1998 Pokhran nuclear tests?", hi: "1998 के पोखरण परमाणु परीक्षणों के समय प्रधानमंत्री कौन थे?" }, options: { en: ["H. D. Deve Gowda", "Atal Bihari Vajpayee", "I. K. Gujral"], hi: ["एच. डी. देवेगौड़ा", "अटल बिहारी वाजपेयी", "आई. के. गुजराल"] }, answer: 1 },
    { q: { en: "Who was India's first President?", hi: "भारत के पहले राष्ट्रपति कौन थे?" }, options: { en: ["Sarvepalli Radhakrishnan", "Rajendra Prasad", "Zakir Husain"], hi: ["सर्वपल्ली राधाकृष्णन", "राजेंद्र प्रसाद", "ज़ाकिर हुसैन"] }, answer: 1 },
    { q: { en: "Who chaired the Drafting Committee of India's Constitution?", hi: "भारतीय संविधान की प्रारूप समिति के अध्यक्ष कौन थे?" }, options: { en: ["Jawaharlal Nehru", "B. R. Ambedkar", "Rajendra Prasad"], hi: ["जवाहरलाल नेहरू", "बी. आर. आंबेडकर", "राजेंद्र प्रसाद"] }, answer: 1 },
    { q: { en: "How many elected seats does the Lok Sabha have today?", hi: "आज लोकसभा में कितनी निर्वाचित सीटें हैं?" }, options: { en: ["500", "543", "552"], hi: ["500", "543", "552"] }, answer: 1 },
    { q: { en: "Who chairs the Rajya Sabha?", hi: "राज्यसभा के सभापति कौन होते हैं?" }, options: { en: ["The Prime Minister", "The Vice-President", "The Speaker"], hi: ["प्रधानमंत्री", "उपराष्ट्रपति", "लोकसभा अध्यक्ष"] }, answer: 1 },
    { q: { en: "Who is known as the 'Iron Man of India'?", hi: "'भारत का लौह पुरुष' किसे कहा जाता है?" }, options: { en: ["Subhas Chandra Bose", "Sardar Vallabhbhai Patel", "Bal Gangadhar Tilak"], hi: ["सुभाष चंद्र बोस", "सरदार वल्लभभाई पटेल", "बाल गंगाधर तिलक"] }, answer: 1 }
  ]
};
