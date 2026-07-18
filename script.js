
let originalQuestions = [
  {
    "q": "Historians divide the past into __________ periods.",
    "options": ["two", "three", "four", "five"],
    "answer": "three"
  },
  {
    "q": "Prehistory refers to __________",
    "options": [
      "the period after the invention of writing",
      "the period of digging into the earth",
      "the period before the invention of printing",
      "the period before the invention of writing"
    ],
    "answer": "the period before the invention of writing"
  },
  {
    "q": "__________ is an archaeological source.",
    "options": ["Inscription", "Notebook", "Book", "Puzzle"],
    "answer": "Inscription"
  },
  {
    "q": "Manuscripts are __________",
    "options": [
      "handwritten records of the past",
      "oral records of the past",
      "printed records of the past",
      "musical records of the past"
    ],
    "answer": "handwritten records of the past"
  },
  {
    "q": "The southern gate of Sanchi Stupa was added by __________",
    "options": ["Ashoka", "Chandragupta Maurya", "Satkarni", "Samudragupta"],
    "answer": "Satkarni"
  },
  {
    "q": "The temperature of the surface of the Sun is about __________",
    "options": ["5,000°C", "5,500°C", "6,000°C", "6,500°C"],
    "answer": "6,000°C"
  },
  {
    "q": "Has a reddish appearance.",
    "options": ["Venus", "Mars", "Jupiter", "Saturn"],
    "answer": "Mars"
  },
  {
    "q": "Rotates in a clockwise direction.",
    "options": ["Mercury", "Venus", "Jupiter", "Neptune"],
    "answer": "Venus"
  },
  {
    "q": "Halley's Comet appears after every __________",
    "options": ["70 years", "72 years", "74 years", "76 years"],
    "answer": "76 years"
  },
  {
    "q": "India has about __________ languages.",
    "options": ["500", "2000", "800", "600"],
    "answer": "800"
  },
  {
    "q": "Kerala is known for its __________ with the west.",
    "options": ["spice trade", "silk trade", "both (a) and (b)", "none"],
    "answer": "spice trade"
  },
  {
    "q": "The phrase ‘unity in diversity’ was coined by __________.",
    "options": ["Vincent Smith", "Jawaharlal Nehru", "Mahatma Gandhi", "Indira Gandhi"],
    "answer": "Jawaharlal Nehru"
  },
  {
    "q": "Ladakh is famous for its __________",
    "options": ["pashmina wool", "spices", "textiles", "local attire"],
    "answer": "pashmina wool"
  },
  {
    "q": "Literary sources are __________.",
    "options": ["written records", "tools", "pottery", "monuments"],
    "answer": "written records"
  },
  {
    "q": "An archaeologist is someone who __________.",
    "options": ["writes history", "excavates remains of the past", "looks after a library of old books", "builds museums"],
    "answer": ""
  },
  {
    "q": "Foreigners came to India through mountain passes in the __________.",
    "options": ["northwest", "east", "southeast", "west"],
    "answer": "northwest"
  },
  {
    "q": "The janapadas got their name from the __________.",
    "options": ["ruling clan", "king", "tribe", "foreigners"],
    "answer": "tribe"
  },
  {
    "q": "CE refers to __________",
    "options": ["Christ Era", "before the year of our lord", "after the death of our lord", "Common Era"],
    "answer": "Common Era"
  },
  {
    "q": "An archaeologist is a person who __________.",
    "options": ["makes history", "teaches history", "excavates the sites", "studies ancient civilization"],
    "answer": ""
  },
  {
    "q": "The beginning of agriculture happened in the __________ Age.",
    "options": ["Mesolithic", "Neolithic", "Palaeolithic", "Chalcolithic"],
    "answer": "Neolithic"
  },
  {
    "q": "In the Indian subcontinent, the first cities developed in the valley of __________.",
    "options": ["River Indus", "River Ganga", "River Yamuna", "None of these"],
    "answer": "River Indus"
  },
  {
    "q": "The age of mahajanapadas coincides with the coming of the __________ Age.",
    "options": ["Bronze", "Copper", "Iron", "Gold"],
    "answer": "Iron"
  },
  {
    "q": "The colour of the Painted Grey Ware pottery was __________ from the inside.",
    "options": ["chocolate", "red", "black", "ash grey"],
    "answer": "ash grey"
  },
  {
    "q": "The __________ period lasted from about 12,000 BCE till 10,000 BCE.",
    "options": ["Mesolithic", "Neolithic", "Palaeolithic", "Chalcolithic"],
    "answer": "Mesolithic"
  },
  {
    "q": "__________ and __________ were the new religions that arose in the sixth century BCE in India.",
    "options": ["Buddhism, Jainism", "Christianity, Islam", "Sikhism, Hinduism", "Vedic, Sanatan"],
    "answer": "Buddhism, Jainism"
  },
  {
    "q": "The reason for the emergence of the new religions in the sixth century BCE is __________.",
    "options": ["new thinkers had emerged", "people wanted a change", "the rigidity of the Vedic religion", "all of the above"],
    "answer": "all of the above"
  },
  {
    "q": "The use of __________ increased the agricultural production.",
    "options": ["steel", "iron", "bronze", "copper"],
    "answer": "iron"
  },
  {
    "q": "The term __________ is used to refer the emergence of town centres.",
    "options": ["industrialisation", "crystallisation", "urbanisation", "formalisation"],
    "answer": "urbanisation"
  },
  {
    "q": "__________ was the famous Indo-Greek ruler.",
    "options": ["Rudradaman", "Ashoka", "Menander", "Kanishka"],
    "answer": "Menander"
  },
  {
    "q": "The Sakas were the nomadic tribes of __________.",
    "options": ["Central Europe", "southern India", "Central Asia", "northern India"],
    "answer": "Central Asia"
  },
  {
    "q": "The paintings of the Ajanta Caves depicted __________.",
    "options": ["the Ramayan", "stories from Panchatantra", "stories from Buddha's life", "Mahabharat"],
    "answer": "stories from Buddha's life"
  },
  {
    "q": "Without this there would be no day and night formation __________",
    "options": ["revolution", "Sun", "rotation"],
    "answer": "rotation"
  },
  {
    "q": "If there was no revolution, there would not be __________.",
    "options": ["day and night", "change in seasons", "the solar system"],
    "answer": "change in seasons"
  },
  {
    "q": "Which of the following is not a constellation? __________",
    "options": ["Ursa Major", "Hydra", "Proxima Centauri", "Orion"],
    "answer": "Proxima Centauri"
  },
  {
    "q": "With respect to GMT, IST is __________.",
    "options": ["4½ hrs ahead", "5½ hrs ahead", "4½ hrs behind", "5½ hrs behind"],
    "answer": "5½ hrs ahead"
  },
  {
    "q": "The Earth rotates from __________.",
    "options": ["north to south", "south to north", "east to west", "west to east"],
    "answer": "west to east"
  },
  {
    "q": "A rough drawing without using any scale or symbols is called a __________",
    "options": ["sketch", "plan", "map", "globe"],
    "answer": "sketch"
  },
  {
    "q": "Which of the following planets is a gas giant? __________.",
    "options": ["Mercury", "Venus", "Mars", "Uranus"],
    "answer": "Uranus"
  },
  {
    "q": "The Standard Meridian of India passes through __________.",
    "options": ["Ahmedabad", "Prayagraj", "Agra", "Ajmer"],
    "answer": "Prayagraj"
  },
  {
    "q": "The busiest ocean in terms of passenger and cargo traffic is the __________.",
    "options": ["Pacific", "Atlantic", "Indian", "Arctic"],
    "answer": "Atlantic"
  },
  {
    "q": "Which of the following is not a fold mountain? __________",
    "options": ["Alps", "Appalachians", "Andes", "Vosges"],
    "answer": "Vosges"
  },
  {
    "q": "A long, narrow piece of land surrounded by water on three sides is called __________.",
    "options": ["peninsula", "isthmus", "island", "cape"],
    "answer": "peninsula"
  },
  {
    "q": "The smallest state of India is __________.",
    "options": ["Sikkim", "Uttarakhand", "Goa", "Tripura"],
    "answer": "Goa"
  },
  {
    "q": "Which of the following is a west flowing river? __________",
    "options": ["Godavari", "Krishna", "Mahanadi", "Narmada"],
    "answer": "Narmada"
  },
  {
    "q": "The marshy forests of Assam and northern west Bengal are the natural habitat of __________.",
    "options": ["Asiatic lion", "one-horned rhinoceros", "Black buck", "Indian bison"],
    "answer": "one-horned rhinoceros"
  },
  {
    "q": "There is great unity in India's __________",
    "options": ["diversity", "geography", "history"],
    "answer": "diversity"
  },
  {
    "q": "India's diversity is a result of its __________",
    "options": ["geography", "legacy of foreign visitors", "varied cultures", "all"],
    "answer": "all"
  },
  {
    "q": "Diversity means __________.",
    "options": ["varied in contents", "being different", "being same", "being indifferent"],
    "answer": "being different"
  },
  {
    "q": "Prejudice is negative __________ towards others.",
    "options": ["attitude", "categories", "nationality", "culture"],
    "answer": "attitude"
  },
  {
    "q": "Prejudice leads to __________.",
    "options": ["giving equal rights to others", "discrimination", "encouragement", "less conflict"],
    "answer": "discrimination"
  },
  {
    "q": "__________ makes law in our country.",
    "options": ["Government", "Family", "School", "Panchayat"],
    "answer": "Government"
  },
  {
    "q": "__________ form of government is run by an individual.",
    "options": ["Democratic", "Panchayat", "Council", "Monarchy"],
    "answer": "Monarchy"
  },
  {
    "q": "The word 'Democracy' means __________.",
    "options": ["authority of children", "authority of women only", "authority of the people", "authority of men only"],
    "answer": "authority of the people"
  },
  {
    "q": "Stereotypes lead to __________.",
    "options": ["democracy", "autocracy", "prejudice", "equality"],
    "answer": "prejudice"
  },
  {
    "q": "At the district level, the Panchayati Raj System has a __________.",
    "options": ["Zila Parishad", "Municipal Corporation", "Janpad Panchayat", "Local Government"],
    "answer": "Zila Parishad"
  },
  {
    "q": "The Gram Sabha is a collection of __________.",
    "options": ["all the adults (above 18 yrs of age) of a village", "all the villagers in a particular district", "all the member of a village", "only elderly people"],
    "answer": "all the adults (above 18 yrs of age) of a village"
  },
  {
    "q": "The land record officer is called __________.",
    "options": ["kotwal", "patwari", "sarpanch", "thanedar"],
    "answer": "patwari"
  },
  {
    "q": "The register of harvest inspections is called __________.",
    "options": ["kanungo", "khasra", "parthaal", "inspection file"],
    "answer": "khasra"
  },
  {
    "q": "City planning is done by __________.",
    "options": ["municipal council", "corporation", "planning commission", "panchayat"],
    "answer": "corporation"
  },
  {
    "q": "All the policy decisions of the municipal corporation are made by the __________.",
    "options": ["ward committee", "chief commissioner", "standing committee", "deputy commissioner"],
    "answer": "standing committee"
  },
  {
    "q": "__________ is the chief occupation in the villages.",
    "options": ["Agriculture", "Engineering", "Blacksmith", "Trading"],
    "answer": "Agriculture"
  } 
];
  