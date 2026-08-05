const ANSWERS = {
  "1": [
    "B",
    "B"
  ],
  "2": [
    "B",
    "C"
  ],
  "3": [
    "B",
    "B"
  ],
  "4": [
    "B",
    "C"
  ],
  "5": [
    "C",
    "D"
  ],
  "6": [
    "C",
    "C"
  ],
  "7": [
    "B",
    "B/C"
  ],
  "8": [
    "B",
    "C"
  ],
  "9": [
    "C",
    "B"
  ],
  "10": [
    "C",
    "B"
  ],
  "11": [
    "B",
    "B"
  ],
  "12": [
    "B",
    "A"
  ],
  "13": [
    "C",
    "A"
  ],
  "14": [
    "C",
    "A"
  ],
  "15": [
    "B",
    "A"
  ],
  "16": [
    "B",
    "C"
  ],
  "17": [
    "D",
    "D"
  ],
  "18": [
    "C",
    "C"
  ],
  "19": [
    "C",
    "A"
  ],
  "20": [
    "D",
    "D"
  ],
  "21": [
    "D",
    "C"
  ],
  "22": [
    "D",
    "C"
  ],
  "23": [
    "C",
    "B"
  ]
};

const ANNOUNCEMENT_ITEMS = [
  {
    "id": 1,
    "title": "Announcement 1",
    "section": "Announcement",
    "audio": "audio/1.wav",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To explain changes to graduation requirements",
          "To introduce a new system for tracking degree progress",
          "To encourage students to meet more often with advisors",
          "To describe problems with academic advising"
        ]
      ],
      [
        "What can be inferred about academic advisors after the new Web site is introduced?",
        [
          "They will no longer be needed at the university.",
          "They will spend less time meeting with students about course requirements.",
          "They will create graduation requirements for students.",
          "They will have to learn how to teach online classes."
        ]
      ]
    ],
    "answers": [
      "B",
      "B"
    ]
  },
  {
    "id": 2,
    "title": "Announcement 2",
    "section": "Announcement",
    "audio": "audio/2.wav",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To describe new library study rules",
          "To explain why a cafe will be built in the library",
          "To encourage students to study more often",
          "To announce changes to library hours"
        ]
      ],
      [
        "What do university officials believe will happen after the cafe is built?",
        [
          "Students will spend less time studying.",
          "Library staff will have more work to do.",
          "Students? study sessions will become more productive.",
          "Fewer students will use the library."
        ]
      ]
    ],
    "answers": [
      "B",
      "C"
    ]
  },
  {
    "id": 3,
    "title": "Announcement 3",
    "section": "Announcement",
    "audio": "audio/3.wav",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To explain new dormitory regulations",
          "To describe a new way of assigning first-year roommates",
          "To announce the construction of a new dormitory",
          "To encourage students to live off campus"
        ]
      ],
      [
        "What is one benefit the university expects from this new plan?",
        [
          "Students will study more hours.",
          "Fewer students will request room changes.",
          "Dormitory fees will decrease.",
          "Students will graduate earlier."
        ]
      ]
    ],
    "answers": [
      "B",
      "B"
    ]
  },
  {
    "id": 4,
    "title": "Announcement 4",
    "section": "Announcement",
    "audio": "audio/4.wav",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To explain why a new gym will be built",
          "To announce a new rule about the dining-hall lawn",
          "To encourage students to play more sports",
          "To describe damage to campus buildings"
        ]
      ],
      [
        "Why does the university believe the new rule will not inconvenience students?",
        [
          "Most students do not play sports.",
          "Students prefer indoor facilities.",
          "There are other fields available near the gym.",
          "The lawn will soon be renovated."
        ]
      ]
    ],
    "answers": [
      "B",
      "C"
    ]
  },
  {
    "id": 5,
    "title": "Announcement 5",
    "section": "Announcement",
    "audio": "audio/5.wav",
    "questions": [
      [
        "What did the campus survey reveal?",
        [
          "Students prefer concerts over movies.",
          "Students rarely attend campus events.",
          "Going to the movies is students? favorite type of entertainment.",
          "Students want more sporting events."
        ]
      ],
      [
        "What can be inferred about movie attendance before the new sound system was installed?",
        [
          "Ticket sales were already at their highest level.",
          "The auditorium was closed for renovations.",
          "The Student Association was satisfied with attendance.",
          "The Student Association wanted to improve attendance."
        ]
      ]
    ],
    "answers": [
      "C",
      "D"
    ]
  },
  {
    "id": 6,
    "title": "Announcement 6",
    "section": "Announcement",
    "audio": "audio/6.wav",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To describe new transportation rules",
          "To explain why Thomas Hall will be renovated",
          "To announce the closure of a parking lot",
          "To encourage students to buy bicycles"
        ]
      ],
      [
        "Why does the university want to close the parking lot?",
        [
          "It is rarely used by students.",
          "It causes noise problems near Thomas Hall.",
          "The space can be converted into a grassy area.",
          "The university plans to build another classroom there."
        ]
      ]
    ],
    "answers": [
      "C",
      "C"
    ]
  },
  {
    "id": 7,
    "title": "Announcement 7",
    "section": "Announcement",
    "audio": "audio/7.wav",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To describe renovations to Perkins Lounge",
          "To announce a change in access to a study space",
          "To explain new rules for graduate students",
          "To encourage students to enroll in graduate programs"
        ]
      ],
      [
        "Why has the university decided to change the policy? (Choose TWO answers.)",
        [
          "Graduate students requested the change.",
          "The lounge is currently underused.",
          "There is not enough study space for undergraduates.",
          "Undergraduate enrollment has decreased."
        ]
      ]
    ],
    "answers": [
      "B",
      "B/C"
    ]
  },
  {
    "id": 8,
    "title": "Announcement 8",
    "section": "Announcement",
    "audio": "audio/8.wav",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To explain how students can borrow books online",
          "To announce a change in the library?s book collection policy",
          "To encourage students to read more frequently",
          "To describe a new library building"
        ]
      ],
      [
        "What can be inferred about the removed books?",
        [
          "They will no longer be available to students.",
          "Students will have to pay to access them.",
          "They will still be accessible in digital form.",
          "They will be sold to other universities."
        ]
      ]
    ],
    "answers": [
      "B",
      "C"
    ]
  },
  {
    "id": 9,
    "title": "Announcement 9",
    "section": "Announcement",
    "audio": "audio/9.wav",
    "questions": [
      [
        "Where will the concerts take place?",
        [
          "In the main auditorium",
          "In the student center",
          "In the music building lounge",
          "In an outdoor campus area"
        ]
      ],
      [
        "What can be inferred about the music students?",
        [
          "They rarely practice their instruments.",
          "They do not have many chances to perform for audiences.",
          "They prefer recorded performances.",
          "They are required to attend all concerts."
        ]
      ]
    ],
    "answers": [
      "C",
      "B"
    ]
  },
  {
    "id": 10,
    "title": "Announcement 10",
    "section": "Announcement",
    "audio": "audio/10.wav",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To introduce new student resources",
          "To explain why orientation sessions will be changed",
          "To announce the cancellation of information sessions",
          "To encourage students to attend orientation"
        ]
      ],
      [
        "Why are the information sessions being canceled?",
        [
          "Too few students attend them.",
          "Students forget the information presented.",
          "The university does not have enough staff.",
          "The sessions are too expensive to organize."
        ]
      ]
    ],
    "answers": [
      "C",
      "B"
    ]
  },
  {
    "id": 11,
    "title": "Announcement 11",
    "section": "Announcement",
    "audio": "audio/11.wav",
    "questions": [
      [
        "What is the main purpose of the talk?",
        [
          "To announce a new music major",
          "To inform a new event on campus",
          "To describe improvements to the student center",
          "To advertise a ticketed concert"
        ]
      ],
      [
        "Why does the speaker suggest the lawn near the student center as the location?",
        [
          "It is far from classroom buildings.",
          "It has recently been improved.",
          "It is mainly used for sporting events.",
          "It can hold professional stage equipment."
        ]
      ]
    ],
    "answers": [
      "B",
      "B"
    ]
  },
  {
    "id": 12,
    "title": "Announcement 12",
    "section": "Announcement",
    "audio": "audio/12.wav",
    "questions": [
      [
        "What change does the speaker suggest?",
        [
          "Increasing the borrowing period to two months",
          "Reducing the borrowing period",
          "Charging students for borrowing books",
          "Allowing students to keep books all semester"
        ]
      ],
      [
        "Why does the speaker believe two weeks is enough time?",
        [
          "Most students finish reading books within that time.",
          "Books are shorter than before.",
          "Professors assign fewer readings.",
          "Students prefer studying in the library."
        ]
      ]
    ],
    "answers": [
      "B",
      "A"
    ]
  },
  {
    "id": 13,
    "title": "Announcement 13",
    "section": "Announcement",
    "audio": "audio/13.wav",
    "questions": [
      [
        "What is the main topic of the announcement?",
        [
          "Academic advisor meetings",
          "First-year student requirements",
          "Available tutoring sessions",
          "Course registration information"
        ]
      ],
      [
        "What are students encouraged to do?",
        [
          "Participate in the program",
          "Submit their course schedules",
          "Schedule individual meetings",
          "Meet with academic advisors"
        ]
      ]
    ],
    "answers": [
      "C",
      "A"
    ]
  },
  {
    "id": 14,
    "title": "Announcement 14",
    "section": "Announcement",
    "audio": "audio/14.wav",
    "questions": [
      [
        "What is the main topic of the announcement?",
        [
          "Student portal update",
          "Office building renovation",
          "Leadership training event",
          "Camp Wildwood facilities"
        ]
      ],
      [
        "Why does the speaker mention the Student Affairs office?",
        [
          "To mention the registration location",
          "To show where the retreat will take place",
          "To tell students where to make payments",
          "To explain where to report registration issues"
        ]
      ]
    ],
    "answers": [
      "C",
      "A"
    ]
  },
  {
    "id": 15,
    "title": "Announcement 15",
    "section": "Announcement",
    "audio": "audio/15.wav",
    "questions": [
      [
        "What is the main topic of the announcement?",
        [
          "A tennis equipment sale",
          "A university sports event",
          "A tennis lesson schedule",
          "A court maintenance notice"
        ]
      ],
      [
        "What can winners receive as a prize?",
        [
          "A special tennis racket",
          "A tennis visor",
          "A cash reward",
          "A trophy and medal"
        ]
      ]
    ],
    "answers": [
      "B",
      "A"
    ]
  },
  {
    "id": 16,
    "title": "Announcement 16",
    "section": "Announcement",
    "audio": "audio/16.wav",
    "questions": [
      [
        "What is the reason for the lounge closure described in the announcement?",
        [
          "Emergency safety repairs",
          "Electrical system upgrades",
          "Wi-Fi system maintenance",
          "Regular weekend maintenance"
        ]
      ],
      [
        "What are students advised to do in response to the announcement?",
        [
          "Study outdoors instead",
          "Volunteer with maintenance",
          "Use alternative study spaces",
          "Reschedule their weekend plans"
        ]
      ]
    ],
    "answers": [
      "B",
      "C"
    ]
  },
  {
    "id": 17,
    "title": "Announcement 17",
    "section": "Announcement",
    "audio": "audio/17.wav",
    "questions": [
      [
        "What is the reason for the change described in the announcement?",
        [
          "Weather-related concerns",
          "Campus construction work",
          "Equipment maintenance issues",
          "Experiential learning opportunity"
        ]
      ],
      [
        "What does the speaker suggest members bring?",
        [
          "USB storage drives",
          "Digital media projects",
          "Completed assignments",
          "Personal identification cards"
        ]
      ]
    ],
    "answers": [
      "D",
      "D"
    ]
  },
  {
    "id": 18,
    "title": "Announcement 18",
    "section": "Announcement",
    "audio": "audio/18.MP3",
    "questions": [
      [
        "Where are the finance companies located?",
        [
          "North section",
          "East section",
          "West section",
          "South section"
        ]
      ],
      [
        "What does the speaker suggest listeners bring?",
        [
          "Student IDs",
          "Recommendation letters",
          "R?sum?s",
          "Academic transcripts"
        ]
      ]
    ],
    "answers": [
      "C",
      "C"
    ]
  },
  {
    "id": 19,
    "title": "Announcement 19",
    "section": "Announcement",
    "audio": "audio/19.MP3",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To request volunteers for campus events",
          "To distribute free water bottles to students",
          "To inform students of eco-awareness activities",
          "To announce location changes for events"
        ]
      ],
      [
        "What does the speaker hope the listeners will do?",
        [
          "Register for the scheduled workshops",
          "Promote the event to other students",
          "Practice sustainable eating habits",
          "Volunteer for the workshops"
        ]
      ]
    ],
    "answers": [
      "C",
      "A"
    ]
  },
  {
    "id": 20,
    "title": "Announcement 20",
    "section": "Announcement",
    "audio": "audio/20.MP3",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To organize a chess competition",
          "To change the tournament date",
          "To demonstrate chess-playing techniques",
          "To announce plans to buy new equipment"
        ]
      ],
      [
        "What does the speaker hope the listeners will do?",
        [
          "Share the delivery cost",
          "Attend the next tournament",
          "Contact equipment suppliers",
          "Recommend equipment brands"
        ]
      ]
    ],
    "answers": [
      "D",
      "D"
    ]
  },
  {
    "id": 21,
    "title": "Announcement 21",
    "section": "Announcement",
    "audio": "audio/21.MP3",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To recruit new members for the club",
          "To launch an environmental awareness campaign",
          "To explain the benefits of recycling on campus",
          "To announce the approval of the club?s proposal"
        ]
      ],
      [
        "What does the speaker hope the listeners will do?",
        [
          "Promote the initiative on social media",
          "Develop new environmental proposals",
          "Participate in the campus recycling effort",
          "Monitor the use of new recycling stations"
        ]
      ]
    ],
    "answers": [
      "D",
      "C"
    ]
  },
  {
    "id": 22,
    "title": "Announcement 22",
    "section": "Announcement",
    "audio": "audio/22.MP3",
    "questions": [
      [
        "What is the main purpose of the announcement?",
        [
          "To introduce a new assignment for the class",
          "To inform students about extended office hours",
          "To announce a change in the submission format",
          "To remind students about the midterm paper deadline"
        ]
      ],
      [
        "Why does the speaker mention the syllabus?",
        [
          "To suggest that students review attendance policies",
          "To explain how to access course materials online",
          "To guide students on paper formatting standards",
          "To highlight recently made changes to the course"
        ]
      ]
    ],
    "answers": [
      "D",
      "C"
    ]
  },
  {
    "id": 23,
    "title": "Announcement 23",
    "section": "Announcement",
    "audio": "audio/23.MP3",
    "questions": [
      [
        "What is the main topic of the announcement?",
        [
          "A book signing event",
          "A registration deadline",
          "A leadership conference",
          "A psychology course enrollment"
        ]
      ],
      [
        "Why does the speaker mention the website?",
        [
          "To describe speaker qualifications",
          "To provide registration information",
          "To share details about conference location",
          "To distribute digital conference materials"
        ]
      ]
    ],
    "answers": [
      "C",
      "B"
    ]
  }
];

const CAMPUS_LIFE_ITEMS = [
  {
    "id": 1,
    "key": "campus-life-1",
    "title": "Campus Life 1",
    "menuTitle": "Campus 1",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-1.wav",
    "questions": [
      [
        "What are the speakers mainly discussing?",
        [
          "The benefits of improving the university's astronomy program",
          "The university's plan to delay the library renovation project",
          "The university's plan to install additional outdoor lighting",
          "A new comet discovered by the astronomy class"
        ]
      ],
      [
        "Why is the woman concerned about the university's plan?",
        [
          "It will make the campus look unattractive.",
          "It will delay the library renovation.",
          "It will prevent students from observing a comet.",
          "It will increase tuition fees."
        ]
      ],
      [
        "What can be inferred about Professor Heinrich?",
        [
          "He supports the new lighting system.",
          "He is excited about the campus improvements.",
          "He believes the lighting system will improve research.",
          "He is unhappy about the possible effects of the plan."
        ]
      ]
    ],
    "answers": [
      "C",
      "C",
      "D"
    ]
  },
  {
    "id": 2,
    "key": "campus-life-2",
    "title": "Campus Life 2",
    "menuTitle": "Campus 2",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-2.wav",
    "questions": [
      [
        "What are the students mainly discussing?",
        [
          "The lack of parking spaces near the dining hall",
          "The school's plan to build a new parking lot",
          "The need to plant more trees on campus",
          "A new study area for students"
        ]
      ],
      [
        "Why does the woman think the new parking lot is unnecessary?",
        [
          "Students rarely drive to campus.",
          "There is already enough parking nearby.",
          "The Humanities Building is not used often.",
          "The dining hall parking lot is always empty."
        ]
      ],
      [
        "What can be inferred about the wooded area?",
        [
          "It is frequently used for sports activities.",
          "It is scheduled to be expanded.",
          "It is one of the few green spaces left on campus.",
          "It is located next to the library."
        ]
      ]
    ],
    "answers": [
      "B",
      "B",
      "C"
    ]
  },
  {
    "id": 3,
    "key": "campus-life-3",
    "title": "Campus Life 3",
    "menuTitle": "Campus 3",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-3.wav",
    "questions": [
      [
        "What is the female student's attitude toward Ryan's proposal?",
        [
          "She is enthusiastic but slightly concerned.",
          "She is indifferent to the idea.",
          "She disagrees because she wants more diversity in speakers.",
          "She disagrees mainly because she dislikes business leaders."
        ]
      ],
      [
        "Why does the female student mention teachers during the conversation?",
        [
          "To argue that teachers are more successful than business leaders",
          "To provide an example of another influential profession",
          "To suggest inviting one of her former teachers",
          "To criticize the university's education program"
        ]
      ],
      [
        "What can be inferred about the university's business program?",
        [
          "It has recently experienced a decline in enrollment.",
          "It depends heavily on public advertising to attract students.",
          "It is already well-established and widely recognized.",
          "It has never been represented at a graduation ceremony."
        ]
      ]
    ],
    "answers": [
      "C",
      "B",
      "C"
    ]
  },
  {
    "id": 4,
    "key": "campus-life-4",
    "title": "Campus Life 4",
    "menuTitle": "Campus 4",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-4.wav",
    "questions": [
      [
        "What is the main purpose of the conversation?",
        [
          "To describe recent renovations in the library",
          "To evaluate the university's plan in the library",
          "To compare study environments on campus",
          "To suggest alternative energy-saving solutions"
        ]
      ],
      [
        "Why does the female student mention the reading lamps?",
        [
          "To suggest students prefer individual lighting",
          "To show that the new overhead lights are more efficient",
          "To explain why the university's plan may not actually save energy",
          "To complain that the lamps are broken"
        ]
      ],
      [
        "What can be inferred about the library before the new policy?",
        [
          "It was too noisy for students to study effectively.",
          "It was uncomfortable during hot weather.",
          "It provided a quiet and comfortable study environment.",
          "It discouraged students from using dorm rooms."
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "C"
    ]
  },
  {
    "id": 5,
    "key": "campus-life-5",
    "title": "Campus Life 5",
    "menuTitle": "Campus 5",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-5.wav",
    "questions": [
      [
        "What are the speakers mainly discussing?",
        [
          "Ways to improve relationships between the university and the town",
          "The advantages of volunteer work for students",
          "The university's plan to require community service before graduation",
          "How students can better manage their time"
        ]
      ],
      [
        "What can be inferred about the female student's view of mandatory volunteer work?",
        [
          "It will strengthen students' sense of responsibility.",
          "It may damage the university's image in the town.",
          "It will help students balance their academic life.",
          "It will increase students' enthusiasm for community service."
        ]
      ],
      [
        "Why does the female student mention that students already complain about not having enough time?",
        [
          "To argue that students are lazy",
          "To suggest the university should reduce academic requirements",
          "To support her claim that mandatory service will create negative feelings",
          "To show that students prefer studying to volunteering"
        ]
      ]
    ],
    "answers": [
      "C",
      "B",
      "C"
    ]
  },
  {
    "id": 6,
    "key": "campus-life-6",
    "title": "Campus Life 6",
    "menuTitle": "Campus 6",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-6.wav",
    "questions": [
      [
        "What is the main concern expressed by the female student?",
        [
          "The university has not provided enough volunteer opportunities.",
          "The volunteer requirement may discourage future volunteering.",
          "Students are unwilling to help the Youth Center.",
          "The university should increase the number of required hours."
        ]
      ],
      [
        "According to the conversation, which place is specifically mentioned as needing volunteers?",
        [
          "The public library",
          "The hospital",
          "The park",
          "The elementary school"
        ]
      ],
      [
        "Why does the female student mention that most students do not have cars?",
        [
          "To explain why students prefer to volunteer on campus",
          "To argue that students are too busy to volunteer",
          "To show that the volunteer requirement may be impractical",
          "To suggest the university should provide free parking"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "C"
    ]
  },
  {
    "id": 7,
    "key": "campus-life-7",
    "title": "Campus Life 7",
    "menuTitle": "Campus 7",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-7.wav",
    "questions": [
      [
        "What are the students mainly discussing?",
        [
          "Problems with the campus cafeteria",
          "The benefits and drawbacks of opening a student-run snack shop",
          "Transportation issues for students",
          "Ways to improve business education at the university"
        ]
      ],
      [
        "According to the male student, what is one benefit of working at the snack shop?",
        [
          "Students can receive free meals.",
          "Students can improve their academic performance.",
          "Students can gain practical business experience.",
          "Students can shorten cafeteria lines."
        ]
      ],
      [
        "Why does the male student mention that many students do not have cars?",
        [
          "To argue that the university should provide parking spaces",
          "To explain why off-campus stores are not a convenient option",
          "To suggest students should buy cars",
          "To criticize the town's transportation system"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "B"
    ]
  },
  {
    "id": 8,
    "key": "campus-life-8",
    "title": "Campus Life 8",
    "menuTitle": "Campus 8",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-8.wav",
    "questions": [
      [
        "What are the speakers mainly discussing?",
        [
          "Whether students should have more final exams",
          "Whether the university should extend the study period before finals",
          "How professors prepare final exams",
          "How students can improve their study habits"
        ]
      ],
      [
        "Why does the woman disagree with the proposal? (Choose TWO answers.)",
        [
          "Students should study throughout the semester.",
          "Professors are unwilling to meet with students.",
          "Extra days would encourage students to procrastinate.",
          "The university calendar cannot be changed."
        ]
      ],
      [
        "What does the woman imply about professors during the study period?",
        [
          "They prefer to answer students' questions at that time.",
          "They are too busy to meet with many students.",
          "They will cancel their classes.",
          "They will give students extra assignments."
        ]
      ]
    ],
    "answers": [
      "B",
      "A/C",
      "B"
    ]
  },
  {
    "id": 9,
    "key": "campus-life-9",
    "title": "Campus Life 9",
    "menuTitle": "Campus 9",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-9.wav",
    "questions": [
      [
        "What are the speakers mainly discussing?",
        [
          "How to protect books in the campus bookstore",
          "Whether the campus bookstore should sell drinks and snacks",
          "Why students prefer the Student Center",
          "How to increase bookstore sales"
        ]
      ],
      [
        "Why does the woman think the idea would not work well? (Choose TWO answers.)",
        [
          "Drinks could damage the books.",
          "The bookstore is too small to sell food.",
          "There is already another place that sells snacks.",
          "Students are not allowed to eat on campus."
        ]
      ],
      [
        "What does the woman imply about the bookstore's location?",
        [
          "It is more convenient than the Student Center.",
          "It is close to most academic buildings.",
          "Students would visit it frequently between classes.",
          "It is not conveniently located for students between classes."
        ]
      ]
    ],
    "answers": [
      "B",
      "A/C",
      "D"
    ]
  },
  {
    "id": 10,
    "key": "campus-life-10",
    "title": "Campus Life 10",
    "menuTitle": "Campus 10",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-10.wav",
    "questions": [
      [
        "What are the speakers mainly discussing?",
        [
          "Problems with dormitory rules",
          "Whether students should live in dormitories",
          "Proposed improvements to dormitory kitchens",
          "The quality of food served on campus"
        ]
      ],
      [
        "Why did the male student stop using the kitchen?",
        [
          "It was always too crowded.",
          "The kitchen equipment was old and inconvenient.",
          "Students were not allowed to cook at night.",
          "He did not know how to cook."
        ]
      ],
      [
        "Why does the male student support the idea of free cooking classes?",
        [
          "Professors would teach the classes.",
          "Students could earn academic credit.",
          "Some students already have cooking skills and could teach others.",
          "The university would provide free meals."
        ]
      ]
    ],
    "answers": [
      "C",
      "B",
      "C"
    ]
  },
  {
    "id": 11,
    "key": "campus-life-11",
    "title": "Campus Life 11",
    "menuTitle": "Campus 11",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-11.wav",
    "questions": [
      [
        "What are the speakers mainly discussing?",
        [
          "Whether students need more cars on campus",
          "Whether a new stadium should be built",
          "Whether a new parking lot should be built on Sanders Field",
          "How to improve dormitory life"
        ]
      ],
      [
        "Why does the woman oppose building the parking lot on Sanders Field? (Choose TWO answers.)",
        [
          "Sanders Field is still frequently used by students.",
          "The university plans to build another stadium there.",
          "There is already enough parking near the dormitories.",
          "Students are not allowed to park near classroom buildings."
        ]
      ],
      [
        "What does the woman imply about the location of Sanders Field?",
        [
          "It is close to the main classroom buildings.",
          "It is too far from campus to be useful.",
          "It is not conveniently located for parking near classes.",
          "It is currently used for official sports events."
        ]
      ]
    ],
    "answers": [
      "C",
      "A/C",
      "C"
    ]
  },
  {
    "id": 12,
    "key": "campus-life-12",
    "title": "Campus Life 12",
    "menuTitle": "Campus 12",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-12.wav",
    "questions": [
      [
        "What is the woman's main reason for disagreeing with the proposal to limit the borrowing period to two weeks?",
        [
          "Students do not read library letters carefully.",
          "Most students finish reading books within two weeks.",
          "Students need to keep books longer when doing research.",
          "The library does not have enough copies of books."
        ]
      ],
      [
        "What solution does the woman suggest for students who cannot wait for a book to be returned?",
        [
          "Buying the book from a bookstore",
          "Asking the professor for an extension",
          "Sharing books with other students",
          "Using the interlibrary loan system"
        ]
      ]
    ],
    "answers": [
      "C",
      "D"
    ]
  },
  {
    "id": 13,
    "key": "campus-life-13",
    "title": "Campus Life 13",
    "menuTitle": "Campus 13",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-13.wav",
    "questions": [
      [
        "What is the man's main concern about Tim's suggestion to invite a jazz band for free concerts on campus?",
        [
          "The university does not have enough money to pay musicians.",
          "Most students are not interested in jazz music.",
          "The concerts could distract students during the day.",
          "The student center area is too small for concerts."
        ]
      ],
      [
        "Why does the man think the concerts should not be held outdoors near the student center?",
        [
          "The sound quality would be poor outside.",
          "Bad weather could cancel the concerts.",
          "The area is too far from classrooms.",
          "Large crowds would damage the lawn."
        ]
      ]
    ],
    "answers": [
      "C",
      "D"
    ]
  },
  {
    "id": 14,
    "key": "campus-life-14",
    "title": "Campus Life 14",
    "menuTitle": "Campus 14",
    "section": "Campus Life",
    "prompt": "Listen to the campus conversation and answer the questions.",
    "audio": "audio/campus-14.wav",
    "questions": [
      [
        "Why does the man mention the student book fair?",
        [
          "To show that the university bookstore is too expensive",
          "To give an example of information he found helpful from the sessions",
          "To argue that students prefer buying books from other students",
          "To suggest adding more events to information sessions"
        ]
      ],
      [
        "What can be inferred about the speakers' opinion of the university website?",
        [
          "It contains outdated information",
          "It is difficult to access off campus",
          "It requires too much time and effort for most students to use effectively",
          "It should replace all information sessions"
        ]
      ]
    ],
    "answers": [
      "B",
      "C"
    ]
  }
];

const ACADEMIC1_ITEMS = [
  {
    "id": 1,
    "key": "academic1-1",
    "title": "Academic Topic 1-1",
    "menuTitle": "Academic 1-1",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-1.wav",
    "questions": [
      [
        "What is the main topic of the lecture?",
        [
          "The geography of Russian republics near Mongolia",
          "The biological structure of the human larynx",
          "The technique and skill involved in Tuvan harmonic singing",
          "The history of Turkic migration patterns"
        ]
      ],
      [
        "According to the lecture, how do Tuvan singers produce more than one tone at the same time?",
        [
          "By using electronic amplification devices",
          "By manipulating specific areas around the vocal cords",
          "By breathing only through the nasal cavity",
          "By vibrating the lungs at different speeds"
        ]
      ]
    ],
    "answers": [
      "C",
      "B"
    ]
  },
  {
    "id": 2,
    "key": "academic1-2",
    "title": "Academic Topic 1-2",
    "menuTitle": "Academic 1-2",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-2.wav",
    "questions": [
      [
        "What is the main purpose of the lecture?",
        [
          "To explain why Aristotle's scientific methods were flawed",
          "To describe the historical belief in spontaneous generation",
          "To compare sexual and asexual reproduction",
          "To discuss modern biological discoveries about insects"
        ]
      ],
      [
        "According to the lecture, what evidence did Aristotle use to support his claim?",
        [
          "Experiments involving controlled laboratory conditions",
          "Observations of reproduction in mammals",
          "Examples of living organisms appearing from nonliving matter",
          "Philosophical arguments about the nature of life"
        ]
      ]
    ],
    "answers": [
      "B",
      "C"
    ]
  },
  {
    "id": 3,
    "key": "academic1-3",
    "title": "Academic Topic 1-3",
    "menuTitle": "Academic 1-3",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-3.wav",
    "questions": [
      [
        "What is the main purpose of the passage?",
        [
          "To explain how motor oil viscosity is measured and classified",
          "To describe how engines use oil to reduce friction",
          "To compare different types of automobile engines",
          "To explain why oil temperature increases in engines"
        ]
      ],
      [
        "According to the passage, what does the first number in the oil designation (e.g., 10W-40) represent?",
        [
          "The oil's viscosity when the engine is hot",
          "The oil's viscosity in cold conditions",
          "The temperature of the engine",
          "The amount of oil used in the engine"
        ]
      ]
    ],
    "answers": [
      "A",
      "B"
    ]
  },
  {
    "id": 4,
    "key": "academic1-4",
    "title": "Academic Topic 1-4",
    "menuTitle": "Academic 1-4",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-4.wav",
    "questions": [
      [
        "What is the main topic of the lecture?",
        [
          "How schizophrenia can be completely cured",
          "The causes and symptoms of schizophrenia",
          "The history of mental illness treatment",
          "The differences between hallucinations and delusions"
        ]
      ],
      [
        "According to the lecture, which of the following is considered a less obvious sign of schizophrenia?",
        [
          "Hallucinations",
          "Delusions",
          "Social withdrawal",
          "Hearing voices"
        ]
      ]
    ],
    "answers": [
      "B",
      "C"
    ]
  },
  {
    "id": 5,
    "key": "academic1-5",
    "title": "Academic Topic 1-5",
    "menuTitle": "Academic 1-5",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-5.wav",
    "questions": [
      [
        "What is the main purpose of the lecture?",
        [
          "To explain how microorganisms survive unfavorable conditions",
          "To describe how antibiotics are produced",
          "To compare different types of bacteria",
          "To explain how bacteria reproduce"
        ]
      ],
      [
        "According to the lecture, what happens when bacteria enter a microbial cyst stage?",
        [
          "Their metabolic activities stop temporarily",
          "They reproduce more quickly",
          "They require more nutrients",
          "They become resistant to oxygen"
        ]
      ]
    ],
    "answers": [
      "A",
      "A"
    ]
  },
  {
    "id": 6,
    "key": "academic1-6",
    "title": "Academic Topic 1-6",
    "menuTitle": "Academic 1-6",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-6.wav",
    "questions": [
      [
        "According to the lecture, why does a person weigh more on Earth than on the Moon?",
        [
          "Earth is closer to the Sun",
          "Earth has a larger mass and stronger gravity",
          "The Moon has more matter than Earth",
          "The Moon is farther from space"
        ]
      ],
      [
        "According to the lecture, which factor weakens the gravitational force between two objects?",
        [
          "Increasing the distance between them",
          "Increasing the mass of the objects",
          "Increasing the amount of matter in space",
          "Increasing the speed of the objects"
        ]
      ]
    ],
    "answers": [
      "B",
      "A"
    ]
  },
  {
    "id": 7,
    "key": "academic1-7",
    "title": "Academic Topic 1-7",
    "menuTitle": "Academic 1-7",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-7.wav",
    "questions": [
      [
        "What is the main topic of the lecture?",
        [
          "The concept of biological fitness in natural selection",
          "The different colors of pigeons in nature",
          "The process of genetic mutation in birds",
          "The competition for food among animals"
        ]
      ],
      [
        "According to the lecture, what factor is most closely related to fitness?",
        [
          "Body size",
          "Lifespan only",
          "Reproductive success",
          "Ability to find food"
        ]
      ]
    ],
    "answers": [
      "A",
      "C"
    ]
  },
  {
    "id": 8,
    "key": "academic1-8",
    "title": "Academic Topic 1-8",
    "menuTitle": "Academic 1-8",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-8.wav",
    "questions": [
      [
        "According to the lecture, which of the following was included in Why We Fight?",
        [
          "Interviews with civilians affected by the war",
          "Fictional stories about soldiers",
          "Animated maps and written statistics",
          "Live battlefield footage filmed by Capra himself"
        ]
      ],
      [
        "Why does the professor mention President Franklin D. Roosevelt?",
        [
          "To show that the film had a strong emotional and political impact",
          "To argue that Roosevelt directed the film himself",
          "To suggest that the government opposed the film",
          "To compare Roosevelt with other political leaders"
        ]
      ]
    ],
    "answers": [
      "C",
      "A"
    ]
  },
  {
    "id": 9,
    "key": "academic1-9",
    "title": "Academic Topic 1-9",
    "menuTitle": "Academic 1-9",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-9.wav",
    "questions": [
      [
        "What is the main purpose of the lecture?",
        [
          "To explain how stage design developed in the nineteenth century",
          "To describe the concept of blocking in theatrical performances",
          "To criticize strict rules used in modern theater",
          "To compare film acting and stage acting"
        ]
      ],
      [
        "According to the lecture, why do stage movements often require clear instruction?",
        [
          "Because actors prefer detailed direction",
          "Because stage movements may not reflect natural everyday movements",
          "Because audiences demand precise performances",
          "Because directors control every part of the performance"
        ]
      ],
      [
        "What can be inferred about experienced stage actors?",
        [
          "They no longer need to follow blocking rules",
          "They often ignore directors' instructions",
          "They may be allowed some flexibility in their movements",
          "They prefer artificial performances"
        ]
      ]
    ],
    "answers": [
      "B",
      "B",
      "C"
    ]
  },
  {
    "id": 10,
    "key": "academic1-10",
    "title": "Academic Topic 1-10",
    "menuTitle": "Academic 1-10",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-10.wav",
    "questions": [
      [
        "What is the main purpose of the lecture?",
        [
          "To compare modern subtitles with early film scripts",
          "To explain how information was conveyed in silent films",
          "To describe the history of sound recording technology",
          "To criticize the limitations of early filmmakers"
        ]
      ],
      [
        "According to the lecture, what were intertitles most frequently used for?",
        [
          "Translating foreign-language films",
          "Showing every line spoken by the actors",
          "Providing context such as dates or locations",
          "Replacing all on-screen action"
        ]
      ],
      [
        "Why does the professor mention that inserting text cards after each conversation would have slowed the pace of the film?",
        [
          "To explain why intertitles included only major themes",
          "To show that audiences preferred fast-paced films",
          "To argue that silent films were poorly made",
          "To suggest that actors did not memorize their lines"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "A"
    ]
  },
  {
    "id": 11,
    "key": "academic1-11",
    "title": "Academic Topic 1-11",
    "menuTitle": "Academic 1-11",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-11.wav",
    "questions": [
      [
        "Why do male frogs produce loud mating calls in early spring?",
        [
          "To warn other animals to stay away from their territory",
          "To attract females and announce their presence",
          "To communicate with their offspring",
          "To signal that food is available nearby"
        ]
      ],
      [
        "According to the passage, what is the main purpose of the jelly-like substance surrounding frog eggs?",
        [
          "It provides food for the adult frogs",
          "It helps the eggs float to the surface of the water",
          "It protects the developing embryos",
          "It allows the eggs to hatch more quickly"
        ]
      ],
      [
        "What major change happens to tadpoles during metamorphosis?",
        [
          "Their gills disappear",
          "Their bodies become larger but remain fish-like",
          "Their tails grow longer to help them swim faster",
          "They return to the frogspawn for protection"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "A"
    ]
  },
  {
    "id": 12,
    "key": "academic1-12",
    "title": "Academic Topic 1-12",
    "menuTitle": "Academic 1-12",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-12.wav",
    "questions": [
      [
        "Why is the Atacama Desert considered the driest place on Earth?",
        [
          "Because it is located far from the ocean",
          "Because two geographic phenomena prevent precipitation",
          "Because the region has extremely high temperatures",
          "Because strong winds remove moisture from the air"
        ]
      ],
      [
        "What effect do the cool ocean currents have on the air above the western coast of South America?",
        [
          "They cause the air to rise and form rain clouds",
          "They increase the temperature of the air",
          "They cool the air and prevent rain clouds from forming",
          "They push moist air toward the Andes Mountains"
        ]
      ],
      [
        "According to the passage, why does little precipitation reach the western side of the Andes?",
        [
          "The air loses most of its moisture on the eastern slopes",
          "The ocean currents remove moisture from the air",
          "The western side receives too much sunlight",
          "The desert absorbs the moisture before it rains"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "A"
    ]
  },
  {
    "id": 13,
    "key": "academic1-13",
    "title": "Academic Topic 1-13",
    "menuTitle": "Academic 1-13",
    "section": "Academic Topic 1",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic1-13.wav",
    "questions": [
      [
        "What was one of Edgar Allan Poe's goals when writing The Raven?",
        [
          "To write a poem only for literary scholars",
          "To satisfy both popular readers and literary critics",
          "To create a poem mainly about American history",
          "To experiment with a completely new poetic structure"
        ]
      ],
      [
        "Why does the passage mention the talking raven in the poem?",
        [
          "To explain why the poem is difficult to understand",
          "To show how the poem balances its gloomy theme",
          "To describe the historical origin of the poem",
          "To prove that the poem is based on real events"
        ]
      ],
      [
        "What example does the passage give to show Poe's influence outside literature?",
        [
          "Later poets copying his rhyme patterns",
          "Schools teaching his poems in literature classes",
          "A film directed by Alfred Hitchcock that used similar imagery",
          "Critics writing reviews about his poems"
        ]
      ]
    ],
    "answers": [
      "B",
      "B",
      "C"
    ]
  }
];

const ACADEMIC2_ITEMS = [
  {
    "id": 1,
    "key": "academic2-1",
    "title": "Academic Topic 2-1",
    "menuTitle": "Academic 2-1",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-1.wav",
    "questions": [
      [
        "What is the main idea of the passage?",
        [
          "The economic effects of diseases in Europe",
          "The causes and spread of the Black Death",
          "Medical treatments used during the plague",
          "The history of Sicily in the 1300s"
        ]
      ],
      [
        "According to the passage, why was the disease called the Black Death?",
        [
          "The victims usually wore black clothes",
          "The disease spread mostly at night",
          "Victims developed dark spots on their bodies",
          "People believed the disease came from darkness"
        ]
      ]
    ],
    "answers": [
      "B",
      "C"
    ]
  },
  {
    "id": 2,
    "key": "academic2-2",
    "title": "Academic Topic 2-2",
    "menuTitle": "Academic 2-2",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-2.wav",
    "questions": [
      [
        "What is the main topic of the passage?",
        [
          "The role of factories in modern society",
          "Changes in family structure as societies develop technologically",
          "The advantages of extended families",
          "The development of agriculture in early societies"
        ]
      ],
      [
        "According to the passage, why were extended families common in agrarian societies?",
        [
          "They lived near factories",
          "They needed many people to produce basic necessities",
          "They preferred smaller households",
          "They did not have enough housing"
        ]
      ]
    ],
    "answers": [
      "B",
      "B"
    ]
  },
  {
    "id": 3,
    "key": "academic2-3",
    "title": "Academic Topic 2-3",
    "menuTitle": "Academic 2-3",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-3.wav",
    "questions": [
      [
        "According to the passage, why did soybeans become more widely consumed in the United States?",
        [
          "Farmers began producing more soybeans",
          "The government required people to eat them",
          "The FDA announced their nutritional benefits",
          "Meat and eggs became too expensive"
        ]
      ],
      [
        "According to the passage, why do vegetarians consider soybeans a good substitute for animal products?",
        [
          "They are cheaper than meat",
          "They contain complete protein",
          "They are easier to cook",
          "They taste similar to meat"
        ]
      ]
    ],
    "answers": [
      "C",
      "B"
    ]
  },
  {
    "id": 4,
    "key": "academic2-4",
    "title": "Academic Topic 2-4",
    "menuTitle": "Academic 2-4",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-4.wav",
    "questions": [
      [
        "According to the passage, what does the word \"comedy\" come from?",
        [
          "A Greek word for marriage",
          "A Greek word for theater",
          "The Greek word komos",
          "The name of a Greek playwright"
        ]
      ],
      [
        "According to the passage, how are the characters' flaws usually portrayed in comedies?",
        [
          "As serious social problems",
          "As tragic and emotional situations",
          "As dangerous and harmful behavior",
          "As something ridiculous or humorous"
        ]
      ]
    ],
    "answers": [
      "C",
      "D"
    ]
  },
  {
    "id": 5,
    "key": "academic2-5",
    "title": "Academic Topic 2-5",
    "menuTitle": "Academic 2-5",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-5.wav",
    "questions": [
      [
        "What is the main topic of the passage?",
        [
          "Jean Piaget's discoveries about animal behavior",
          "The stages of children's intellectual development",
          "The differences between toys for infants and adults",
          "The biological research conducted by Jean Piaget"
        ]
      ],
      [
        "According to the passage, why did Jean Piaget become interested in studying children?",
        [
          "He wanted to compare animals and humans",
          "He noticed that children think differently from adults",
          "He wanted to develop new toys for infants",
          "He was asked to conduct research by schools"
        ]
      ]
    ],
    "answers": [
      "B",
      "B"
    ]
  },
  {
    "id": 6,
    "key": "academic2-6",
    "title": "Academic Topic 2-6",
    "menuTitle": "Academic 2-6",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-6.wav",
    "questions": [
      [
        "Why does the author mention \"temperature inversions\"?",
        [
          "To describe a situation in which the general altitude rule does not apply",
          "To explain why mountains are warmer than valleys",
          "To introduce a new rule about mountain climates",
          "To show that temperature decreases rapidly in valleys"
        ]
      ],
      [
        "What can be inferred about high mountain areas?",
        [
          "They usually have higher temperatures than valleys",
          "They tend to retain heat more easily than lowlands",
          "They absorb less heat because there is less surface area",
          "They receive less solar radiation than lower regions"
        ]
      ]
    ],
    "answers": [
      "A",
      "C"
    ]
  },
  {
    "id": 7,
    "key": "academic2-7",
    "title": "Academic Topic 2-7",
    "menuTitle": "Academic 2-7",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-7.wav",
    "questions": [
      [
        "What is the main topic of the lecture?",
        [
          "The causes of desert formation",
          "The effects of wind erosion on agriculture",
          "Different types of soil found in deserts",
          "The climate of North America's Great Plains"
        ]
      ],
      [
        "According to the lecture, what happens when the top layer of soil is removed?",
        [
          "The soil becomes easier to cultivate",
          "Crops grow faster than before",
          "Agricultural productivity declines",
          "Organic materials increase in the soil"
        ]
      ],
      [
        "Why does the speaker mention \"clay, organic matter, and silt\"?",
        [
          "To explain what the top layer of soil contains",
          "To describe different types of desert soil",
          "To compare soils used for farming",
          "To explain how soil forms over time"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "A"
    ]
  },
  {
    "id": 8,
    "key": "academic2-8",
    "title": "Academic Topic 2-8",
    "menuTitle": "Academic 2-8",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-8.wav",
    "questions": [
      [
        "What is the main topic of the lecture?",
        [
          "The structure of flowering plants",
          "The process of pollination in flowering plants",
          "The life cycle of bees",
          "The differences between flowers and seeds"
        ]
      ],
      [
        "According to the lecture, what is the function of the stigma?",
        [
          "It produces pollen grains",
          "It attracts pollinators",
          "It receives pollen during pollination",
          "It produces seeds"
        ]
      ],
      [
        "Why does the speaker mention bees?",
        [
          "To describe the biology of bees",
          "To give an example of a pollinator",
          "To explain how honey is produced",
          "To compare different insect species"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "B"
    ]
  },
  {
    "id": 9,
    "key": "academic2-9",
    "title": "Academic Topic 2-9",
    "menuTitle": "Academic 2-9",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-9.wav",
    "questions": [
      [
        "According to the lecture, why is it difficult for scientists to determine animal emotions?",
        [
          "Animals cannot communicate with humans",
          "Scientists lack the technology to study brain activity",
          "Interpreting emotions in animals is uncertain",
          "Animals rarely experience emotions"
        ]
      ],
      [
        "According to the lecture, what do brain signals sometimes indicate about dogs?",
        [
          "That dogs can express complex emotions",
          "That dogs may feel physical pain",
          "That dogs communicate through brain waves",
          "That dogs understand human language"
        ]
      ],
      [
        "Why does the speaker mention pet owners?",
        [
          "To explain how pets are trained",
          "To contrast scientific views with common beliefs",
          "To show that pets experience stronger emotions",
          "To describe the behavior of domesticated animals"
        ]
      ]
    ],
    "answers": [
      "C",
      "B",
      "B"
    ]
  },
  {
    "id": 10,
    "key": "academic2-10",
    "title": "Academic Topic 2-10",
    "menuTitle": "Academic 2-10",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-10.wav",
    "questions": [
      [
        "What is the main topic of the lecture?",
        [
          "The causes of global warming",
          "The relationship between climate cycles and sea levels",
          "The formation of glaciers and ice caps",
          "The history of the Earth's oceans"
        ]
      ],
      [
        "Why does the speaker mention the \"Last Glacial Maximum\"?",
        [
          "To describe the coldest period in Earth's history",
          "To provide a specific example of how climate affects sea levels",
          "To explain how glaciers were formed",
          "To compare two different ice ages"
        ]
      ],
      [
        "What can be inferred about rising global temperatures?",
        [
          "They cause glaciers to expand.",
          "They lead to falling ocean levels.",
          "They contribute to rising sea levels.",
          "They stop the natural climate cycle."
        ]
      ]
    ],
    "answers": [
      "B",
      "B",
      "C"
    ]
  },
  {
    "id": 11,
    "key": "academic2-11",
    "title": "Academic Topic 2-11",
    "menuTitle": "Academic 2-11",
    "section": "Academic Topic 2",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic2-11.wav",
    "questions": [
      [
        "What is the main topic of the lecture?",
        [
          "How animals communicate with members of their species",
          "Different methods animals use to camouflage themselves",
          "The evolution of animal skin pigments",
          "The habitats where animals commonly live"
        ]
      ],
      [
        "Why does the speaker mention soldiers wearing camouflage uniforms?",
        [
          "To compare animal camouflage with a human strategy",
          "To explain how camouflage uniforms are produced",
          "To describe military training methods",
          "To show how animals imitate human behavior"
        ]
      ],
      [
        "What can be inferred about countershading?",
        [
          "It makes animals appear brighter in sunlight.",
          "It allows animals to change their color quickly.",
          "It helps hide the outline of an animal's body.",
          "It occurs only in animals living in forests."
        ]
      ]
    ],
    "answers": [
      "B",
      "A",
      "C"
    ]
  }
];

const ACADEMIC_EXTRA_ITEMS = [
  {
    "id": 1,
    "key": "academic-extra-1",
    "title": "Academic Extra 1",
    "menuTitle": "Academic Extra 1",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-1.wav",
    "questions": [
      [
        "According to the lecture, what is produced when hydrogen is used as fuel?",
        [
          "Carbon dioxide",
          "Nitrogen gas",
          "Water vapor",
          "Sulfur dioxide"
        ]
      ],
      [
        "What can be inferred about fossil fuels?",
        [
          "They are renewable resources.",
          "Their price may rise when supplies decrease.",
          "They produce only water vapor.",
          "They are abundant in the universe."
        ]
      ]
    ],
    "answers": [
      "C",
      "B"
    ]
  },
  {
    "id": 2,
    "key": "academic-extra-2",
    "title": "Academic Extra 2",
    "menuTitle": "Academic Extra 2",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-2.wav",
    "questions": [
      [
        "Why does the speaker mention a gym owner?",
        [
          "To criticize the fitness industry",
          "To provide a practical example of marketing strategy",
          "To explain how exercise improves health",
          "To discuss the history of health clubs"
        ]
      ],
      [
        "What is one strategy the gym owner might use to attract customers?",
        [
          "Lowering membership prices permanently",
          "Offering free trial sessions",
          "Advertising on television",
          "Hiring famous athletes"
        ]
      ],
      [
        "What does the speaker imply about free trials?",
        [
          "They guarantee all customers will join the gym.",
          "They always cost a large amount of money.",
          "They can attract people who might not otherwise visit.",
          "They are rarely used in marketing."
        ]
      ]
    ],
    "answers": [
      "B",
      "B",
      "C"
    ]
  },
  {
    "id": 3,
    "key": "academic-extra-3",
    "title": "Academic Extra 3",
    "menuTitle": "Academic Extra 3",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-3.wav",
    "questions": [
      [
        "What is polygyny?",
        [
          "One female mating with several males",
          "Several males mating with one female",
          "One male mating with multiple females",
          "Animals refusing to mate"
        ]
      ],
      [
        "What happens to weaker male elephant seals?",
        [
          "They raise the young",
          "They form their own harems",
          "They are excluded from breeding",
          "They leave the beach permanently"
        ]
      ],
      [
        "What happens after the female jacana lays eggs?",
        [
          "She incubates the eggs",
          "The male incubates and raises the chicks",
          "The eggs are abandoned",
          "Both parents raise the chicks"
        ]
      ]
    ],
    "answers": [
      "C",
      "C",
      "B"
    ]
  },
  {
    "id": 4,
    "key": "academic-extra-4",
    "title": "Academic Extra 4",
    "menuTitle": "Academic Extra 4",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-4.wav",
    "questions": [
      [
        "What is the main topic of the lecture?",
        [
          "The causes of artistic talent in teenagers",
          "Emotional intelligence among gifted young people",
          "The educational system for talented students",
          "The relationship between intelligence and age"
        ]
      ],
      [
        "What did the researcher ask the students about?",
        [
          "Their school grades",
          "Their future career plans",
          "Their thoughts and self-identity",
          "Their friendships"
        ]
      ],
      [
        "What does the student's statement suggest about emotionally intelligent people?",
        [
          "They rarely experience strong emotions",
          "They understand their feelings well",
          "They avoid thinking deeply",
          "They never experience sadness"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "B"
    ]
  },
  {
    "id": 5,
    "key": "academic-extra-5",
    "title": "Academic Extra 5",
    "menuTitle": "Academic Extra 5",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-5.wav",
    "questions": [
      [
        "What is the main purpose of the lecture?",
        [
          "To explain how drug addiction is treated",
          "To describe a reward system used to change behavior",
          "To discuss the disadvantages of treatment centers",
          "To compare different types of therapy"
        ]
      ],
      [
        "Why did the treatment center ask the professor for help?",
        [
          "Patients were leaving the center early",
          "Patients were not following rules",
          "Patients needed more medical treatment",
          "Patients wanted to talk to their families"
        ]
      ],
      [
        "Why did the first solution fail for some patients?",
        [
          "They did not have families to call",
          "They did not value phone privileges",
          "They were not allowed to use phones",
          "The phone system was broken"
        ]
      ],
      [
        "What did the new token system involve?",
        [
          "Patients paid tokens for privileges",
          "Patients received tokens for good behavior",
          "Patients earned tokens for attending therapy",
          "Patients exchanged tokens for phone time only"
        ]
      ]
    ],
    "answers": [
      "B",
      "B",
      "B",
      "B"
    ]
  },
  {
    "id": 6,
    "key": "academic-extra-6",
    "title": "Academic Extra 6",
    "menuTitle": "Academic Extra 6",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-6.wav",
    "questions": [
      [
        "What did people traditionally believe about infant attachment?",
        [
          "Babies attach to the warmest caregiver",
          "Babies attach to whoever feeds them",
          "Babies attach to the strongest parent",
          "Babies attach to other babies"
        ]
      ],
      [
        "What were the two replacement mothers made of in the experiment?",
        [
          "Wood and cloth",
          "Plastic and metal",
          "Soft cloth and metal wire",
          "Rubber and glass"
        ]
      ],
      [
        "Why did baby monkeys prefer the cloth mother?",
        [
          "It provided more food",
          "It provided warmth and comfort",
          "It moved around more",
          "It was larger"
        ]
      ],
      [
        "Why does the professor describe the monkey experiment?",
        [
          "To criticize earlier theories",
          "To give evidence supporting the importance of touch",
          "To explain animal feeding habits",
          "To show differences between monkeys and humans"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "B",
      "B"
    ]
  },
  {
    "id": 7,
    "key": "academic-extra-7",
    "title": "Academic Extra 7",
    "menuTitle": "Academic Extra 7",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-7.wav",
    "questions": [
      [
        "Why are loons often discussed in relation to feathers?",
        [
          "They have unusually colorful feathers",
          "They have two distinctive types of feathers",
          "They lose feathers frequently",
          "Their feathers are extremely large"
        ]
      ],
      [
        "What is the main function of down feathers?",
        [
          "Protection from predators",
          "Flight control",
          "Insulation and heat retention",
          "Waterproofing"
        ]
      ],
      [
        "Why can down feathers lose their effectiveness?",
        [
          "They are too thin",
          "They can become wet easily",
          "They fall out quickly",
          "They trap too much air"
        ]
      ],
      [
        "What additional adaptation helps make the feathers waterproof?",
        [
          "Thick skin",
          "Special muscles",
          "Oil secreted by the bird",
          "Air pockets inside feathers"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "B",
      "C"
    ]
  },
  {
    "id": 8,
    "key": "academic-extra-8",
    "title": "Academic Extra 8",
    "menuTitle": "Academic Extra 8",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-8.wav",
    "questions": [
      [
        "Why have insects developed defenses?",
        [
          "To find food more easily",
          "To avoid being eaten by predators",
          "To attract other insects",
          "To survive cold temperatures"
        ]
      ],
      [
        "What is one example of a physical defense mentioned?",
        [
          "Producing toxins",
          "Releasing unpleasant smells",
          "Blending into the environment",
          "Injecting venom"
        ]
      ],
      [
        "Why is the walking stick difficult for predators to detect?",
        [
          "It hides underground",
          "It resembles a tree branch",
          "It moves very quickly",
          "It produces a smell"
        ]
      ],
      [
        "What does a stinkbug do when threatened?",
        [
          "It flies away immediately",
          "It releases a bad-smelling chemical",
          "It stings its predator",
          "It hides underground"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "B",
      "B"
    ]
  },
  {
    "id": 9,
    "key": "academic-extra-9",
    "title": "Academic Extra 9",
    "menuTitle": "Academic Extra 9",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-9.wav",
    "questions": [
      [
        "How can weeds help prevent soil erosion?",
        [
          "By absorbing rainwater",
          "By covering the ground and holding soil with their roots",
          "By producing fertilizer",
          "By growing taller than crops"
        ]
      ],
      [
        "Why are plants like clover sometimes intentionally planted?",
        [
          "To attract insects",
          "To provide food for animals",
          "To help hold the soil together",
          "To replace crops"
        ]
      ],
      [
        "Why are dandelions able to access nutrients that crops cannot?",
        [
          "They grow faster",
          "Their roots grow deeper into the soil",
          "They absorb more sunlight",
          "They grow in wetter soil"
        ]
      ],
      [
        "What happens when dandelions are tilled into the soil?",
        [
          "They attract insects",
          "They turn into compost",
          "They grow again quickly",
          "They dry out the soil"
        ]
      ]
    ],
    "answers": [
      "B",
      "C",
      "B",
      "B"
    ]
  },
  {
    "id": 10,
    "key": "academic-extra-10",
    "title": "Academic Extra 10",
    "menuTitle": "Academic Extra 10",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-10.wav",
    "questions": [
      [
        "How do artificial trees remove CO2 from the air?",
        [
          "By using natural leaves",
          "By using a special plastic that reacts with CO2",
          "By burning fuel",
          "By absorbing sunlight"
        ]
      ],
      [
        "What is one advantage of artificial trees over real trees?",
        [
          "They grow naturally",
          "They absorb CO2 much faster",
          "They produce oxygen",
          "They require soil"
        ]
      ],
      [
        "What is weathering?",
        [
          "The process of planting trees",
          "A chemical reaction between rain and rocks that absorbs CO2",
          "A process that releases CO2",
          "The movement of rocks by wind"
        ]
      ],
      [
        "Why do scientists grind rocks into fine powder?",
        [
          "To make them easier to transport",
          "To increase surface area and speed up the reaction",
          "To make them lighter",
          "To store them underground"
        ]
      ]
    ],
    "answers": [
      "B",
      "B",
      "B",
      "B"
    ]
  },
  {
    "id": 11,
    "key": "academic-extra-11",
    "title": "Academic Extra 11",
    "menuTitle": "Academic Extra 11",
    "section": "Academic Extra",
    "prompt": "Listen to the academic lecture and answer the questions.",
    "audio": "audio/academic-extra-11.wav",
    "questions": [
      [
        "What happens during mechanical digestion?",
        [
          "Enzymes break down nutrients",
          "Food is crushed into smaller pieces",
          "Proteins are absorbed by cells",
          "Nutrients are transported through blood"
        ]
      ],
      [
        "What role do molars play in digestion?",
        [
          "They tear food apart",
          "They grind food into smaller pieces",
          "They produce saliva",
          "They swallow food"
        ]
      ],
      [
        "What is the function of saliva?",
        [
          "To produce enzymes for the stomach",
          "To break down proteins",
          "To lubricate food and make it easier to swallow",
          "To move food into the stomach"
        ]
      ],
      [
        "Where does chemical digestion begin?",
        [
          "In the mouth",
          "In the esophagus",
          "In the stomach",
          "In the liver"
        ]
      ]
    ],
    "answers": [
      "B",
      "B",
      "C",
      "C"
    ]
  }
];

const QUESTIONS = [
  ...ANNOUNCEMENT_ITEMS.map((item) => ({
    ...item,
    key: item.key || `announcement-${item.id}`,
    menuTitle: item.menuTitle || `Announcement ${item.id}`,
    prompt: item.prompt || 'Listen to the announcement and answer the questions.',
    type: 'Announcement',
    level: 'Announcement',
    note: 'Listen to the announcement and answer the questions.'
  })),
  ...CAMPUS_LIFE_ITEMS.map((item) => ({
    ...item,
    type: 'Campus Life',
    level: 'Campus Life',
    note: 'Listen to the campus conversation and answer the questions.'
  })),
  ...ACADEMIC1_ITEMS.map((item) => ({
    ...item,
    type: 'Academic Topic 1',
    level: 'Academic Topic 1',
    note: 'Listen to the academic lecture and answer the questions.'
  })),
  ...ACADEMIC2_ITEMS.map((item) => ({
    ...item,
    type: 'Academic Topic 2',
    level: 'Academic Topic 2',
    note: 'Listen to the academic lecture and answer the questions.'
  })),
  ...ACADEMIC_EXTRA_ITEMS.map((item) => ({
    ...item,
    type: 'Academic Extra',
    level: 'Academic Extra',
    note: 'Listen to the academic lecture and answer the questions.'
  }))
];

const MENU_PLACEHOLDERS = [];
