// AP African American Studies curriculum data
//
// Units, topics, class periods and multiple-choice weightings from the Course
// and Exam Description (public/ced/ap-african-american-studies-course-and-exam-description.pdf,
// Course Framework V.1 pp. 19-26). Exam format from the Exam Overview, p. 405.
const africanAmericanStudies = {
  name: "AP African American Studies",
  description: "An interdisciplinary course on the African diaspora, from early African societies through enslavement, resistance and Reconstruction to the movements and debates of the 20th and 21st centuries, taught through close reading of primary sources, art and data.",
  examFormat: {
    duration: "2 hours 45 minutes",
    sections: [
      { name: "Multiple Choice (source-based sets)", questions: 60, time: "70 minutes", weight: "60%" },
      { name: "Individual Student Project: exam-day validation question", questions: 1, time: "10 minutes", weight: "1.5%" },
      { name: "Short Answer", questions: 3, time: "40 minutes (suggested)", weight: "18%" },
      { name: "Document-Based Question", questions: 1, time: "45 minutes (suggested)", weight: "12%" },
      { name: "Individual Student Project (teacher-scored presentation and oral defense)", questions: 1, time: "About 15 class periods", weight: "8.5%" }
    ]
  },
  bigIdeas: [
    "Skill 1, Applying Disciplinary Knowledge: explain course concepts, developments and processes",
    "Skill 2, Source Analysis: read texts, images, maps and data for perspective, purpose and context",
    "Skill 3, Argumentation: make a defensible claim and support it with evidence"
  ],
  units: [
    {
      name: "Unit 1: Origins of the African Diaspora",
      weight: "20-25%",
      classPeriods: 18,
      topics: ["What Is African American Studies?", "The African Continent: A Varied Landscape", "Population Growth and Ethnolinguistic Diversity", "Africa’s Ancient Societies", "The Sudanic Empires: Ghana, Mali, and Songhai", "Learning Traditions", "Indigenous Cosmologies and Religious Syncretism", "Culture and Trade in Southern and East Africa", "West Central Africa: The Kingdom of Kongo", "Kinship and Political Leadership", "Global Africans"]
    },
    {
      name: "Unit 2: Freedom, Enslavement, and Resistance",
      weight: "30-35%",
      classPeriods: 39,
      topics: ["African Explorers in the Americas", "Departure Zones in Africa and the Slave Trade to the United States", "Capture and the Impact of the Slave Trade on West African Societies", "African Resistance on Slave Ships and the Antislavery Movement", "Slave Auctions and the Domestic Slave Trade", "Labor, Culture, and Economy", "Slavery and American Law: Slave Codes and Landmark Cases", "The Social Construction of Race and the Reproduction of Status", "Creating African American Culture", "Black Pride, Identity, and the Question of Naming", "The Stono Rebellion and Fort Mose", "Legacies of the Haitian Revolution", "Resistance and Revolts in the United States", "Black Organizing in the North: Freedom, Women’s Rights, and Education", "Maroon Societies and Autonomous Black Communities", "Diasporic Connections: Slavery and Freedom in Brazil", "African Americans in Indigenous Territory", "Debates About Emigration, Colonization, and Belonging in America", "Black Political Thought: Radical Resistance", "Race to the Promised Land: Abolitionism and the Underground Railroad", "Legacies of Resistance in African American Art and Photography", "Gender and Resistance in Slave Narratives", "The Civil War and Black Communities", "Freedom Days: Commemorating the Ongoing Struggle for Freedom"]
    },
    {
      name: "Unit 3: The Practice of Freedom",
      weight: "20-25%",
      classPeriods: 28,
      topics: ["The Reconstruction Amendments", "Social Life: Reuniting Black Families and the Freedmen’s Bureau", "Black Codes, Land, and Labor", "The Defeat of Reconstruction", "Disenfranchisement and Jim Crow Laws", "White Supremacist Violence and the Red Summer", "The Color Line and Double Consciousness in American Society", "Lifting as We Climb: Uplift Ideologies and Black Women’s Rights and Leadership", "Black Organizations and Institutions", "HBCUs, Black Greek Letter Organizations, and Black Education", "The New Negro Movement and the Harlem Renaissance", "Photography and Social Change", "Envisioning Africa in Harlem Renaissance Poetry", "Symphony in Black: Black Performance in Music, Theater, and Film", "Black History Education and African American Studies", "The Great Migration", "Afro-Caribbean Migration", "The Universal Negro Improvement Association"]
    },
    {
      name: "Unit 4: Movements and Debates",
      weight: "20-25%",
      classPeriods: 30,
      topics: ["The Négritude and Negrismo Movements", "Anticolonialism and Black Political Thought", "African Americans and the Second World War: The Double V Campaign and the G.I. Bill", "Discrimination, Segregation, and the Origins of the Civil Rights Movement", "Redlining and Housing Discrimination", "Major Civil Rights Organizations", "Black Women’s Leadership and Grassroots Organizing in the Civil Rights Movement", "The Arts, Music, and Politics of Freedom", "Black Religious Nationalism and the Black Power Movement", "The Black Arts Movement", "The Black Panther Party for Self-Defense", "Black Is Beautiful and Afrocentricity", "The Black Feminist Movement, Womanism, and Intersectionality", "Interlocking Systems of Oppression", "Economic Growth and Black Political Representation", "Demographic and Religious Diversity in Contemporary Black Communities", "The Evolution of African American Music: From Spirituals to Hip-Hop", "Black Life in Theater, TV, and Film", "African Americans and Sports", "Science, Medicine, and Technology in Black Communities", "Black Studies, Black Futures, and Afrofuturism"]
    }
  ],
  studyTips: [
    "Every multiple-choice set starts from a source: practise naming a text's or image's perspective, purpose and context before reading the questions",
    "Unit 2 (Freedom, Enslavement, and Resistance) carries the most weight, 30-35% of the multiple-choice section",
    "The DBQ is 12% of the score: build one defensible claim and use at least three documents as evidence",
    "Short-answer questions reward precise, specific evidence over long answers",
    "The Individual Student Project counts too: 8.5% from your presentation and oral defense, plus a written validation question on exam day"
  ]
};

export default africanAmericanStudies;
