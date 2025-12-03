package Prassath.example.flavorverse;

import org.springframework.stereotype.Component;
import java.util.*;

/**
 * Comprehensive Knowledge Base about Karur City
 * Contains information about hotels, colleges, temples, hospitals, shopping, and local attractions
 */
@Component
public class KarurKnowledgeBase {

    /**
     * Get complete Karur context for AI chatbot
     * @param language "english" or "kovai"
     * @return formatted knowledge base string
     */
    public String getKarurContext(String language) {
        if ("english".equalsIgnoreCase(language)) {
            return getEnglishKarurContext();
        } else {
            return getKovaiKarurContext();
        }
    }

    private String getEnglishKarurContext() {
        return """
            
            🏙️ KARUR CITY COMPLETE KNOWLEDGE BASE (Tamil Nadu, India)
            ════════════════════════════════════════════════════════════════════════════
            
            📍 GENERAL INFORMATION:
            • District: Karur District, Tamil Nadu
            • Known As: "Textile Capital of Tamil Nadu", "Manchester of South India"
            • Famous For: Handloom textiles, home furnishings, bus body building
            • Population: ~3 lakh (Approx.)
            • Languages: Tamil (primary), English
            • Pin Code Range: 639001-639118
            • Distance from Major Cities:
              - Chennai: 380 km (6 hours)
              - Coimbatore: 150 km (3 hours)
              - Madurai: 150 km (3 hours)
              - Trichy: 75 km (1.5 hours)
              - Erode: 90 km (2 hours)
            
            🏨 FAMOUS HOTELS & RESTAURANTS IN KARUR:
            
            ★ VEGETARIAN RESTAURANTS:
            1. Hotel Gowri Krishna (★★★★)
               - Location: Bus Stand Road, Karur
               - Famous: South Indian meals, dosas, uttapam
               - Specialty: Karur special thali
               - Price: ₹80-150 per person
            
            2. Saravana Bhavan
               - Location: Thanthoni Road
               - Famous: Filter coffee, idli, vada, variety dosas
               - Timings: 6 AM - 10 PM
            
            3. Adyar Ananda Bhavan (A2B)
               - Location: Kovai Road
               - Famous: Sweets, snacks, North & South Indian
               - Specialty: Mysore pak, mixture
            
            4. Hotel Jayaram
               - Location: Near Bus Stand
               - Famous: Unlimited meals, traditional taste
               - Popular: Lunch crowd
            
            5. Aryaas Restaurant
               - Location: Kovai Road
               - Famous: Breakfast items, coffee, tiffin varieties
            
            ★ NON-VEGETARIAN RESTAURANTS:
            1. Anjappar Chettinad Restaurant
               - Location: Kovai Road
               - Famous: Chettinad chicken, mutton biryani
               - Specialty: Pepper chicken, brain fry
               - Price: ₹150-300 per person
            
            2. Hotel Selvam
               - Location: Near Railway Station
               - Famous: Chicken biryani, grill items
               - Popular dish: Karur style chicken 65
            
            3. SS Hyderabad Biryani
               - Location: Thanthoni Road
               - Famous: Hyderabadi dum biryani
               - Specialty: Mutton biryani
            
            4. KFC (Kentucky Fried Chicken)
               - Location: Kovai Road (near Big Bazaar)
               - International fast food chain
            
            5. Hotel Tamilnadu (TTDC)
               - Location: Kovai Road
               - Government-run hotel
               - Famous: Clean, affordable meals
            
            ★ BAKERIES & CAFES:
            1. Just Bake
               - Famous: Birthday cakes, pastries, cookies
            
            2. Hot Breads
               - Bakery chain
               - Location: Multiple outlets
            
            3. CCD (Cafe Coffee Day)
               - Location: Kovai Road
               - Famous: Coffee, snacks, hangout spot
            
            🎓 COLLEGES & EDUCATIONAL INSTITUTIONS:
            
            ★ ENGINEERING COLLEGES:
            1. M.Kumarasamy College of Engineering (MKCE) ⭐⭐⭐⭐⭐
               - Location: Thalavapalayam, Karur - 639113, Tamil Nadu
               - Type: Private Autonomous Engineering College
               - Established: 1984 (40+ years of excellence)
               - Affiliation: Anna University, Chennai
               - Approval: AICTE (All India Council for Technical Education)
               - Accreditation: 
                 * NAAC 'A+' Grade (Cycle III)
                 * NBA Accreditation for multiple programs
               - Campus Size: 75+ acres of lush green campus
               
               📚 DEPARTMENTS & COURSES OFFERED:
               
               UNDERGRADUATE (B.E. / B.Tech):
               1. Computer Science and Engineering (CSE)
               2. Electronics and Communication Engineering (ECE)
               3. Electrical and Electronics Engineering (EEE)
               4. Mechanical Engineering (MECH)
               5. Civil Engineering (CIVIL)
               6. Information Technology (IT)
               7. Artificial Intelligence and Data Science (AI & DS)
               8. Computer Science and Business Systems (CSBS)
               9. Electronics and Instrumentation Engineering (EIE)
               
               POSTGRADUATE (M.E. / M.Tech):
               1. M.E. Computer Science and Engineering
               2. M.E. Applied Electronics
               3. M.E. Power Systems Engineering
               4. M.E. Structural Engineering
               5. M.E. Engineering Design
               6. M.Tech. Computer Science and Engineering
               
               MBA PROGRAMS:
               - Master of Business Administration (MBA)
               - Specializations in Marketing, Finance, HR, Operations
               
               MCA PROGRAM:
               - Master of Computer Applications (MCA)
               
               🏆 KEY HIGHLIGHTS:
               - Autonomous Status: Self-governed curriculum and examinations
               - Strong Industry Connections: TCS, Infosys, Wipro, Cognizant, HCL
               - Placement Record: 90%+ placement rate annually
               - Research Focus: Multiple research centers and labs
               - International Collaborations: MoUs with foreign universities
               - Innovation Hub: Incubation center for startups
               - Sports Facilities: Cricket ground, basketball, volleyball courts
               - Modern Infrastructure: AC classrooms, labs, library with 1 lakh+ books
               
               🎯 SPECIAL FEATURES:
               - Smart Classrooms: 100% digitally equipped
               - Central Library: Digital library with e-resources
               - Hostel Facilities: Separate hostels for boys and girls
               - Transportation: College buses covering entire Karur district
               - Cafeteria: Hygienic food with multiple options
               - Medical Facilities: In-campus health center
               - Gymnasium: Modern fitness center
               - Auditorium: 1000+ seating capacity
               
               👨‍🏫 FACULTY:
               - Highly qualified faculty with Ph.D. holders
               - Industry-experienced professors
               - Regular faculty development programs
               
               🌟 ACHIEVEMENTS:
               - Ranked among top engineering colleges in Tamil Nadu
               - Multiple patents and research publications
               - National and international conference participations
               - Winner of various technical symposiums
               - Active NSS, NCC, Rotaract clubs
               
               📞 CONTACT INFORMATION:
               - Phone: +91-4324-272637, 272638
               - Email: info@mkce.ac.in
               - Website: www.mkce.ac.in
               - Address: Thalavapalayam Post, Karur - 639113
               
               🚌 HOW TO REACH:
               - From Karur Bus Stand: 8 km (20 minutes)
               - From Karur Railway Station: 10 km (25 minutes)
               - College buses available from all major points in Karur
               
               💡 CAMPUS CULTURE:
               - Annual Technical Fest: "INVENTE" - Major tech fest
               - Cultural Fest: "SANGAMAM" - Cultural celebrations
               - Sports Meet: Annual athletic events
               - Club Activities: Coding clubs, robotics, cultural clubs
               - Entrepreneurship Cell: Supports student startups
               
               🎓 NOTABLE ALUMNI:
               - Working in top MNCs: Google, Amazon, Microsoft, TCS, Infosys
               - Successful entrepreneurs across India
               - Higher studies in IITs, NITs, IIMs, and foreign universities
            
            2. Bannari Amman Institute of Technology (BIT) ⭐⭐⭐⭐⭐
               - Location: Sathyamangalam (near Karur)
               - Type: Private Engineering College
               - Courses: B.E., B.Tech, M.E., M.Tech, MBA, MCA
               - Affiliation: Anna University
               - Famous: Placement record, infrastructure
               - Website: www.bitsathy.ac.in
            
            3. Kongu Engineering College (KEC)
               - Location: Perundurai (40 km from Karur)
               - Top-ranked private college
               - Known for: Mechanical, CSE, ECE departments
            
            4. Paavai Engineering College
               - Location: Pachal, Namakkal (near Karur)
               - Autonomous institution
            
            5. Nandha Engineering College
               - Location: Erode (nearby)
               - Courses: Engineering, Polytechnic
            
            ★ ARTS & SCIENCE COLLEGES:
            1. Bharathidasan University Constituent College
               - Location: Karur
               - Courses: B.Sc., M.Sc., B.Com, M.Com, BCA, MCA
            
            2. Jamal Mohamed College
               - Location: Trichy (accessible from Karur)
               - Famous autonomous college
            
            3. Vivekananda College
               - Location: Karur
               - Co-education, Arts & Science
            
            ★ POLYTECHNIC COLLEGES:
            1. Government Polytechnic College, Karur
               - Location: Karur
               - Courses: Diploma in Engineering (Civil, Mech, ECE, EEE)
            
            2. Sri Ramakrishna Polytechnic College
               - Private polytechnic
            
            ★ SCHOOLS (CBSE/State Board):
            1. Kendriya Vidyalaya (KV), Karur
            2. CSI Bain Matriculation School
            3. St. Joseph's Matriculation School
            4. Vidyaa Vikas Matriculation School
            5. Karur Corporation Schools (Tamil Medium)
            
            🛕 FAMOUS TEMPLES IN KARUR:
            
            ★ ANCIENT TEMPLES:
            1. Kalyana Pasupatheeswarar Temple ⭐⭐⭐⭐⭐
               - Location: Karur Town
               - Deity: Lord Shiva (Pasupatheeswarar)
               - Age: Over 1,500 years old
               - Architecture: Chola period construction
               - Famous: One of the oldest temples in Karur
               - Festivals: Maha Shivaratri, Arudra Darshanam
               - Significance: Marriage deity (Kalyana = Marriage)
            
            2. Mayanur Vedapureeswarar Temple
               - Location: Mayanur (15 km from Karur)
               - Deity: Lord Shiva
               - Famous: Panchabhoota Sthalams (Earth element)
               - Architecture: Pallava & Chola periods
               - Significance: One of the 275 Paadal Petra Sthalams
            
            3. Amaravathi Mariamman Temple
               - Location: Karur
               - Deity: Goddess Mariamman
               - Famous: Village deity, protector
               - Festivals: Aadi Pooram, Chithirai festival
            
            4. Kalyana Venkataramana Swamy Temple (Vishnu Temple)
               - Location: Karur
               - Deity: Lord Vishnu
               - Famous: Vaishnava temple, architectural beauty
            
            5. Nerur Sadasiva Brahmendra Mutt
               - Location: Nerur village (near Karur)
               - Significance: Ashram of Saint Sadasiva Brahmendra
               - Famous: Spiritual retreat, meditation center
            
            6. Pasupathieswarar Temple, Karur
               - Ancient Shiva temple
               - Known for: Intricate carvings
            
            ★ OTHER TEMPLES:
            - Ayyappan Temple (Karur)
            - Vinayagar Temple (Multiple locations)
            - Murugan Temple (Kovai Road)
            - Angala Parameswari Temple (Kovai Road)
            
            🏥 HOSPITALS & HEALTHCARE:
            
            ★ MAJOR HOSPITALS:
            1. Karur Government Hospital
               - Location: Karur Town
               - Type: Government multi-specialty
               - Services: Emergency, OP, IP, surgeries
            
            2. KG Hospital (Kovai)
               - Location: Coimbatore (nearest major hospital)
               - Famous: Multi-specialty, advanced care
            
            3. Senthil Multispeciality Hospital
               - Location: Karur
               - Services: General medicine, surgery
            
            4. Vijaya Hospital
               - Location: Karur
               - Private hospital
            
            5. Primary Health Centers (PHCs)
               - Multiple locations across Karur district
            
            🏬 SHOPPING & MARKETS:
            
            ★ TEXTILE SHOWROOMS (Karur Famous!):
            1. Karur Textile Showrooms
               - Location: Throughout Karur
               - Famous: Bedsheets, curtains, towels, home textiles
               - Export quality products
            
            2. CKS Textile Park
               - Famous: Wholesale & retail textiles
            
            3. Shri Textiles
               - Home furnishing specialists
            
            ★ SHOPPING MALLS & COMPLEXES:
            1. Big Bazaar (Kovai Road)
               - Hypermarket
               - Groceries, clothes, electronics
            
            2. Reliance Trends
               - Apparel & fashion
            
            3. Karur Main Market
               - Local shops, street vendors
               - Vegetables, fruits, groceries
            
            4. Kovai Road Shopping Area
               - Electronics, mobiles, fashion stores
            
            🚌 TRANSPORTATION:
            
            ★ BUS STAND:
            - Karur New Bus Stand (TNSTC)
            - Location: Bus Stand Road
            - Connectivity: Chennai, Bangalore, Coimbatore, Madurai, Trichy
            
            ★ RAILWAY STATION:
            - Karur Junction Railway Station
            - Trains to: Chennai, Bangalore, Karaikudi, Trichy
            
            ★ AIRPORT:
            - Nearest: Trichy International Airport (75 km)
            - Coimbatore International Airport (150 km)
            
            🏭 INDUSTRIES & BUSINESS:
            
            1. Textile Industry
               - Handloom weaving (world-famous)
               - Home textiles export hub
               - Major brands: CKS, Shri Textiles, etc.
            
            2. Bus Body Building
               - Karur famous for bus & truck body fabrication
               - Major workshops in industrial areas
            
            3. Agriculture
               - Crops: Cotton, sugarcane, banana, coconut
               - River Amaravathi & Kaveri irrigation
            
            🌊 TOURIST PLACES NEAR KARUR:
            
            1. Amaravathi River
               - Scenic river, dam, picnic spot
            
            2. Pasupathieswarar Temple Complex
               - Heritage site
            
            3. Mayanur (15 km)
               - Ancient Vedapureeswarar Temple
            
            4. Nerur (Near Karur)
               - Sadasiva Brahmendra Mutt
            
            5. Kulithalai (25 km)
               - Historical town, temples
            
            6. Trichy (75 km)
               - Rock Fort, Srirangam Temple, Jambukeswarar Temple
            
            🎉 FESTIVALS & CULTURE:
            
            - Pongal (January): Harvest festival
            - Maha Shivaratri: Celebrated at Pasupatheeswarar Temple
            - Aadi Pooram: Mariamman Temple festival
            - Diwali: Lights & fireworks
            - Chithirai Festival: Traditional celebrations
            
            🚗 LOCAL TRANSPORT:
            
            - Auto Rickshaws (widely available)
            - City Buses (Karur Municipal Corporation)
            - Taxis & Cabs (Ola, Uber availability limited)
            
            💡 FUN FACTS ABOUT KARUR:
            
            ✓ Karur textiles are exported to 90+ countries
            ✓ Known as "Textile Capital" for home furnishings
            ✓ Ancient Chera Dynasty capital city
            ✓ Amaravathi River flows through Karur
            ✓ Bus body building industry employs thousands
            ✓ Strategic location connecting major Tamil Nadu cities
            
            ════════════════════════════════════════════════════════════════════════════
            
            💬 AI ASSISTANT NOTE:
            Use this information to answer user questions about Karur comprehensively!
            Provide accurate details about hotels, colleges, temples, and local attractions.
            If asked about specific places, give directions, timings, and practical tips.
            
            """;
    }

    private String getKovaiKarurContext() {
        return """
            
            🏙️ KARUR CITY FULL KNOWLEDGE BASE (Tamil Nadu, India)
            ════════════════════════════════════════════════════════════════════════════
            
            📍 GENERAL INFORMATION:
            • District: Karur District, Tamil Nadu
            • Famous Name: "Textile Capital of Tamil Nadu", "Manchester of South India"
            • Famous Aana: Handloom textiles, home furnishings, bus body building
            • Population: Around 3 lakh peru
            • Languages: Tamil (main), English
            • Pin Code: 639001-639118 vara irukum
            • Major Cities Distance:
              - Chennai: 380 km (6 hours)
              - Coimbatore: 150 km (3 hours)
              - Madurai: 150 km (3 hours)
              - Trichy: 75 km (1.5 hours)
              - Erode: 90 km (2 hours)
            
            🏨 KARUR LA FAMOUS HOTELS & RESTAURANTS:
            
            ★ VEG RESTAURANTS:
            1. Hotel Gowri Krishna (★★★★)
               - Location: Bus Stand Road, Karur
               - Famous: South Indian meals, dosa, uttapam
               - Special: Karur special thali (romba nalla irukum!)
               - Price: ₹80-150 per person
            
            2. Saravana Bhavan
               - Location: Thanthoni Road
               - Famous: Filter coffee, idli, vada, variety dosas
               - Timings: Kaalai 6 mani to night 10 mani
            
            3. Adyar Ananda Bhavan (A2B)
               - Location: Kovai Road
               - Famous: Sweets, snacks, North & South Indian
               - Special: Mysore pak, mixture (mass ah irukum!)
            
            4. Hotel Jayaram
               - Location: Bus Stand kku pakathula
               - Famous: Unlimited meals, traditional taste
               - Lunch time crowd romba adhigam
            
            5. Aryaas Restaurant
               - Location: Kovai Road
               - Famous: Breakfast items, coffee, tiffin varieties
            
            ★ NON-VEG RESTAURANTS:
            1. Anjappar Chettinad Restaurant
               - Location: Kovai Road
               - Famous: Chettinad chicken, mutton biryani
               - Special: Pepper chicken, brain fry (adhiradi taste!)
               - Price: ₹150-300 per person
            
            2. Hotel Selvam
               - Location: Railway Station pakathula
               - Famous: Chicken biryani, grill items
               - Popular: Karur style chicken 65
            
            3. SS Hyderabad Biryani
               - Location: Thanthoni Road
               - Famous: Hyderabadi dum biryani (oora famous!)
               - Special: Mutton biryani
            
            4. KFC (Kentucky Fried Chicken)
               - Location: Kovai Road (Big Bazaar pakathula)
               - International fast food chain
            
            5. Hotel Tamilnadu (TTDC)
               - Location: Kovai Road
               - Government hotel (clean, affordable)
               - Famous: Nalla quality, reasonable price
            
            ★ BAKERIES & CAFES:
            1. Just Bake
               - Famous: Birthday cakes, pastries, cookies
            
            2. Hot Breads
               - Bakery chain (neraya outlets irukum)
            
            3. CCD (Cafe Coffee Day)
               - Location: Kovai Road
               - Famous: Coffee, snacks, hangout spot
            
            🎓 COLLEGES & EDUCATIONAL INSTITUTIONS:
            
            ★ ENGINEERING COLLEGES:
            1. M.Kumarasamy College of Engineering (MKCE) ⭐⭐⭐⭐⭐
               - Location: Thalavapalayam, Karur - 639113, Tamil Nadu
               - Type: Private Autonomous Engineering College (vera mass!)
               - Established: 1984 (40+ years experience machi!)
               - Affiliation: Anna University, Chennai
               - Approval: AICTE
               - Accreditation: 
                 * NAAC 'A+' Grade (top level ah irukum!)
                 * NBA Accreditation (quality certified!)
               - Campus: 75+ acres (romba periya green campus!)
               
               📚 COURSES & DEPARTMENTS (Full details):
               
               UNDERGRADUATE (B.E. / B.Tech):
               1. Computer Science and Engineering (CSE) - Adhiradi famous!
               2. Electronics and Communication (ECE) - Romba demand!
               3. Electrical and Electronics (EEE)
               4. Mechanical Engineering (MECH) - Strong department!
               5. Civil Engineering (CIVIL)
               6. Information Technology (IT)
               7. AI & Data Science (AI & DS) - Latest technology!
               8. Computer Science and Business Systems (CSBS)
               9. Electronics and Instrumentation (EIE)
               
               POSTGRADUATE (M.E. / M.Tech):
               1. M.E. CSE, Applied Electronics, Power Systems
               2. M.E. Structural Engineering, Engineering Design
               3. M.Tech. CSE
               
               MBA & MCA:
               - MBA (Marketing, Finance, HR, Operations specializations)
               - MCA (Master of Computer Applications)
               
               🏆 KEY HIGHLIGHTS (Oora famous features!):
               - Autonomous Status: Own exams & curriculum (freedom irukum!)
               - Placement Record: 90%+ students placed! (vera level!)
               - Top Companies: TCS, Infosys, Wipro, Cognizant, HCL, Zoho
               - Research Centers: Multiple labs, innovation hub
               - International MoUs: Foreign university connections
               - Startup Incubation: Student entrepreneurs ku support
               - Sports Facilities: Cricket ground, basketball, volleyball (ellam irukum!)
               - Modern Infrastructure: AC classrooms, digital library (1 lakh+ books!)
               
               🎯 SPECIAL FEATURES (Students ku mass facilities!):
               - Smart Classrooms: 100% digital (projectors ellam irukum)
               - Central Library: E-books, online resources (free ah access!)
               - Hostel: Boys & girls separate hostels (nalla facilities)
               - Transportation: College buses (Karur full area ku pogum!)
               - Canteen: Hygienic food, multiple options (taste nallah irukum!)
               - Medical Center: Campus la doctor & nurse irukum
               - Gymnasium: Modern fitness center (free for students!)
               - Auditorium: 1000+ seats (big events nadakum!)
               
               👨‍🏫 FACULTY (Quality teachers machi!):
               - Ph.D. holders neraya irukanga
               - Industry experienceulla professors
               - Regular training programs
               
               🌟 ACHIEVEMENTS (Pride ah irukum!):
               - Tamil Nadu la top colleges list la irukum
               - Multiple patents & research papers
               - National & international conferences la participate pannuvaanga
               - Technical symposiums la winner
               - NSS, NCC, Rotaract clubs romba active!
               
               📞 CONTACT INFO:
               - Phone: +91-4324-272637, 272638
               - Email: info@mkce.ac.in
               - Website: www.mkce.ac.in
               - Address: Thalavapalayam Post, Karur - 639113
               
               🚌 REACH PANNURADHU EPDI:
               - Karur Bus Stand la irundhu: 8 km (20 minutes)
               - Railway Station la irundhu: 10 km (25 minutes)
               - College buses ellame irukum (easy ah vara mudiyum!)
               
               💡 CAMPUS LIFE (Jolly ah irukum!):
               - Technical Fest: "INVENTE" - Mass tech fest machi!
               - Cultural Fest: "SANGAMAM" - Dance, music, drama ellam!
               - Sports Meet: Annual athletic events
               - Clubs: Coding club, robotics, cultural clubs (neraya options!)
               - Entrepreneurship Cell: Startup ideas ku help pannuvaanga
               
               🎓 ALUMNI (Past students achievements):
               - Google, Amazon, Microsoft, TCS, Infosys la work pannuraanga
               - Successful entrepreneurs aagiruppaanga
               - IIT, NIT, IIM, foreign universities ku higher studies poi seranga
               
               ⭐ MKCE SPECIAL POINTS:
               - Karur district la #1 engineering college-nu famous!
               - Placement support vera level (100% help pannuvaanga)
               - Faculty romba caring & helpful (students ku nalla guidance)
               - Campus atmosphere peaceful & green (study pannikka nallah irukum)
               - Annual fests romba grand ah nadakum (full fun & learning!)
            
            2. Bannari Amman Institute of Technology (BIT) ⭐⭐⭐⭐⭐
               - Location: Sathyamangalam (Karur pakathula)
               - Type: Private Engineering College
               - Courses: B.E., B.Tech, M.E., M.Tech, MBA, MCA
               - Anna University kku under la irukum
               - Famous: Placement record, infrastructure (vera level!)
               - Website: www.bitsathy.ac.in
            
            3. Kongu Engineering College (KEC)
               - Location: Perundurai (40 km from Karur)
               - Top-ranked private college (romba famous!)
               - Best departments: Mechanical, CSE, ECE
            
            4. Paavai Engineering College
               - Location: Pachal, Namakkal (Karur pakathula)
               - Autonomous institution
            
            5. Nandha Engineering College
               - Location: Erode (nearby area)
               - Courses: Engineering, Polytechnic
            
            ★ ARTS & SCIENCE COLLEGES:
            1. Bharathidasan University Constituent College
               - Location: Karur
               - Courses: B.Sc., M.Sc., B.Com, M.Com, BCA, MCA
            
            2. Jamal Mohamed College
               - Location: Trichy (Karur la irundhu accessible)
               - Famous autonomous college (mass ah irukum!)
            
            3. Vivekananda College
               - Location: Karur
               - Co-education, Arts & Science
            
            ★ POLYTECHNIC COLLEGES:
            1. Government Polytechnic College, Karur
               - Location: Karur
               - Courses: Diploma in Engineering (Civil, Mech, ECE, EEE)
            
            2. Sri Ramakrishna Polytechnic College
               - Private polytechnic
            
            ★ SCHOOLS (CBSE/State Board):
            1. Kendriya Vidyalaya (KV), Karur
            2. CSI Bain Matriculation School
            3. St. Joseph's Matriculation School
            4. Vidyaa Vikas Matriculation School
            5. Karur Corporation Schools (Tamil Medium)
            
            🛕 KARUR LA FAMOUS TEMPLES:
            
            ★ ANCIENT TEMPLES:
            1. Kalyana Pasupatheeswarar Temple ⭐⭐⭐⭐⭐
               - Location: Karur Town
               - Deity: Lord Shiva (Pasupatheeswarar)
               - Age: 1,500 years kku mela irukum (romba ancient!)
               - Architecture: Chola period construction
               - Famous: Karur la oldest temple la onnnu
               - Festivals: Maha Shivaratri, Arudra Darshanam
               - Significance: Kalyana (Marriage) ku romba famous!
            
            2. Mayanur Vedapureeswarar Temple
               - Location: Mayanur (Karur la irundhu 15 km)
               - Deity: Lord Shiva
               - Famous: Panchabhoota Sthalams (Earth element)
               - Architecture: Pallava & Chola periods
               - Significance: 275 Paadal Petra Sthalams la onnnu
            
            3. Amaravathi Mariamman Temple
               - Location: Karur
               - Deity: Goddess Mariamman
               - Famous: Village deity, protector (romba powerful!)
               - Festivals: Aadi Pooram, Chithirai festival
            
            4. Kalyana Venkataramana Swamy Temple (Vishnu Temple)
               - Location: Karur
               - Deity: Lord Vishnu
               - Famous: Vaishnava temple, architecture vera level!
            
            5. Nerur Sadasiva Brahmendra Mutt
               - Location: Nerur village (Karur pakathula)
               - Significance: Saint Sadasiva Brahmendra ashram
               - Famous: Spiritual retreat, meditation (peaceful ah irukum)
            
            6. Pasupathieswarar Temple, Karur
               - Ancient Shiva temple
               - Carvings romba detailed ah irukum
            
            ★ OTHER TEMPLES:
            - Ayyappan Temple (Karur)
            - Vinayagar Temple (neraya locations)
            - Murugan Temple (Kovai Road)
            - Angala Parameswari Temple (Kovai Road)
            
            🏥 HOSPITALS & HEALTHCARE:
            
            ★ MAJOR HOSPITALS:
            1. Karur Government Hospital
               - Location: Karur Town
               - Type: Government multi-specialty
               - Services: Emergency, OP, IP, surgeries (ellam facilities irukum)
            
            2. KG Hospital (Kovai)
               - Location: Coimbatore (nearest big hospital)
               - Famous: Multi-specialty, advanced care (vera level!)
            
            3. Senthil Multispeciality Hospital
               - Location: Karur
               - Services: General medicine, surgery
            
            4. Vijaya Hospital
               - Location: Karur
               - Private hospital
            
            5. Primary Health Centers (PHCs)
               - Karur district la neraya locations irukum
            
            🏬 SHOPPING & MARKETS:
            
            ★ TEXTILE SHOWROOMS (Karur Famous!):
            1. Karur Textile Showrooms
               - Location: Karur la ellame irukum
               - Famous: Bedsheets, curtains, towels, home textiles (world-famous!)
               - Export quality products machi!
            
            2. CKS Textile Park
               - Famous: Wholesale & retail textiles
            
            3. Shri Textiles
               - Home furnishing specialists (quality vera mass!)
            
            ★ SHOPPING MALLS & COMPLEXES:
            1. Big Bazaar (Kovai Road)
               - Hypermarket
               - Groceries, clothes, electronics ellam irukum
            
            2. Reliance Trends
               - Apparel & fashion
            
            3. Karur Main Market
               - Local shops, street vendors
               - Vegetables, fruits, groceries (fresh ah irukum)
            
            4. Kovai Road Shopping Area
               - Electronics, mobiles, fashion stores
            
            🚌 TRANSPORTATION:
            
            ★ BUS STAND:
            - Karur New Bus Stand (TNSTC)
            - Location: Bus Stand Road
            - Buses: Chennai, Bangalore, Coimbatore, Madurai, Trichy (ellame poagum)
            
            ★ RAILWAY STATION:
            - Karur Junction Railway Station
            - Trains: Chennai, Bangalore, Karaikudi, Trichy
            
            ★ AIRPORT:
            - Nearest: Trichy International Airport (75 km)
            - Coimbatore International Airport (150 km)
            
            🏭 INDUSTRIES & BUSINESS:
            
            1. Textile Industry
               - Handloom weaving (world-famous machi!)
               - Home textiles export (90+ countries ku pogum)
               - Major brands: CKS, Shri Textiles, etc.
            
            2. Bus Body Building
               - Karur famous for bus & truck body fabrication
               - Neraya workshops irukum
            
            3. Agriculture
               - Crops: Cotton, sugarcane, banana, coconut
               - Amaravathi & Kaveri river water irrigation
            
            🌊 TOURIST PLACES NEAR KARUR:
            
            1. Amaravathi River
               - Scenic river, dam, picnic spot (peaceful ah irukum)
            
            2. Pasupathieswarar Temple Complex
               - Heritage site
            
            3. Mayanur (15 km)
               - Ancient Vedapureeswarar Temple (romba old!)
            
            4. Nerur (Karur pakathula)
               - Sadasiva Brahmendra Mutt
            
            5. Kulithalai (25 km)
               - Historical town, temples
            
            6. Trichy (75 km)
               - Rock Fort, Srirangam Temple, Jambukeswarar Temple (mass places!)
            
            🎉 FESTIVALS & CULTURE:
            
            - Pongal (January): Harvest festival (romba famous!)
            - Maha Shivaratri: Pasupatheeswarar Temple la celebrate pannuvaanga
            - Aadi Pooram: Mariamman Temple festival
            - Diwali: Lights & fireworks (oora jolly ah irukum!)
            - Chithirai Festival: Traditional celebrations
            
            🚗 LOCAL TRANSPORT:
            
            - Auto Rickshaws (neraya irukum, everywhere pogalam)
            - City Buses (Karur Municipal Corporation)
            - Taxis & Cabs (Ola, Uber - limited ah dhaan)
            
            💡 KARUR PATTHIYA FUN FACTS:
            
            ✓ Karur textiles 90+ countries ku export agudhu (vera level!)
            ✓ "Textile Capital" nu famous (home furnishings ku)
            ✓ Ancient Chera Dynasty capital city (romba ancient!)
            ✓ Amaravathi River Karur la flow aagudhu
            ✓ Bus body building industry - thousands ku job kudukudhu
            ✓ Major TN cities connect aagura strategic location!
            
            ════════════════════════════════════════════════════════════════════════════
            
            💬 AI ASSISTANT NOTE (Kovai Style):
            Idha use pannitu Karur patthiya ellame accurate ah sollu machi!
            Hotels, colleges, temples, tourist places - full details kudu!
            Directions, timings, practical tips ellam sollungo!
            
            """;
    }

    /**
     * Get specific category information
     */
    public List<String> getHotels() {
        return Arrays.asList(
            "Hotel Gowri Krishna - Bus Stand Road (Veg)",
            "Saravana Bhavan - Thanthoni Road (Veg)",
            "Anjappar Chettinad - Kovai Road (Non-Veg)",
            "Hotel Selvam - Near Railway Station (Non-Veg)",
            "SS Hyderabad Biryani - Thanthoni Road (Non-Veg)",
            "Adyar Ananda Bhavan (A2B) - Kovai Road (Veg)",
            "Hotel Jayaram - Near Bus Stand (Veg)",
            "Aryaas Restaurant - Kovai Road (Veg)",
            "KFC - Kovai Road (Fast Food)",
            "Hotel Tamilnadu (TTDC) - Kovai Road (Veg & Non-Veg)"
        );
    }

    public List<String> getColleges() {
        return Arrays.asList(
            "M.Kumarasamy College of Engineering (MKCE) - Autonomous Engineering (★★★★★ Top College!)",
            "Bannari Amman Institute of Technology (BIT) - Engineering",
            "Kongu Engineering College (KEC) - Engineering",
            "Paavai Engineering College - Engineering",
            "Nandha Engineering College - Engineering",
            "Bharathidasan University Constituent College - Arts & Science",
            "Jamal Mohamed College - Arts & Science (Trichy)",
            "Vivekananda College - Arts & Science",
            "Government Polytechnic College - Diploma",
            "Sri Ramakrishna Polytechnic College - Diploma",
            "Kendriya Vidyalaya (KV) - School",
            "CSI Bain Matriculation School - School",
            "St. Joseph's Matriculation School - School"
        );
    }

    public List<String> getTemples() {
        return Arrays.asList(
            "Kalyana Pasupatheeswarar Temple - Karur (Shiva, 1500+ years old)",
            "Mayanur Vedapureeswarar Temple - Mayanur (Shiva, Panchabhoota Sthalam)",
            "Amaravathi Mariamman Temple - Karur (Goddess Mariamman)",
            "Kalyana Venkataramana Swamy Temple - Karur (Vishnu)",
            "Nerur Sadasiva Brahmendra Mutt - Nerur (Spiritual Ashram)",
            "Pasupathieswarar Temple - Karur (Shiva)",
            "Ayyappan Temple - Karur",
            "Vinayagar Temples - Multiple locations",
            "Murugan Temple - Kovai Road",
            "Angala Parameswari Temple - Kovai Road"
        );
    }

    public List<String> getTouristPlaces() {
        return Arrays.asList(
            "Amaravathi River & Dam - Scenic picnic spot",
            "Pasupathieswarar Temple Complex - Heritage site",
            "Mayanur - 15 km from Karur (Ancient temple)",
            "Nerur - Sadasiva Brahmendra Mutt",
            "Kulithalai - 25 km (Historical town)",
            "Trichy - 75 km (Rock Fort, Srirangam)",
            "Karur Textile Showrooms - Shopping destination",
            "Kovai Road Shopping Area - Modern shopping"
        );
    }
}
