// Array of questions grouped by category (25 questions each)

const questions = [
{
  category: "aptitude",
  questions: [
    {
      question: "A number is increased by 25% and then decreased by 20%. What is the net percentage change?",
      options: ["0%", "5% increase", "5% decrease", "10% increase"],
      correctAnswer: 2,
    },
    {
      question: "If a train travels at 60 km/h for 2 hours and 80 km/h for 3 hours, what is the average speed?",
      options: ["70 km/h", "72 km/h", "74 km/h", "76 km/h"],
      correctAnswer: 1,
    },
    {
      question: "The average of 5 consecutive numbers is 30. What is the largest number?",
      options: ["32", "33", "34", "35"],
      correctAnswer: 2,
    },
    {
      question: "If CP = 400 and SP = 460, what is the profit percentage?",
      options: ["10%", "12%", "15%", "20%"],
      correctAnswer: 2,
    },
    {
      question: "Find the next number: 3, 9, 27, 81, ?",
      options: ["162", "243", "324", "361"],
      correctAnswer: 1,
    },
    {
      question: "A can do a work in 12 days, B in 18 days. In how many days can they complete it together?",
      options: ["6", "7.2", "8", "9"],
      correctAnswer: 1,
    },
    {
      question: "What is 12.5% of 640?",
      options: ["60", "70", "80", "90"],
      correctAnswer: 2,
    },
    {
      question: "Find the missing number: 2, 6, 12, 20, 30, ?",
      options: ["36", "40", "42", "48"],
      correctAnswer: 2,
    },
    {
      question: "If the ratio of two numbers is 3:5 and their sum is 64, what is the larger number?",
      options: ["35", "40", "45", "50"],
      correctAnswer: 1,
    },
    {
      question: "A number becomes 180 after a 20% increase. What was the original number?",
      options: ["120", "130", "140", "150"],
      correctAnswer: 3,
    },
    {
      question: "What is the compound interest on 1000 at 10% for 2 years?",
      options: ["200", "210", "220", "230"],
      correctAnswer: 1,
    },
    {
      question: "Find the next number: 2, 3, 5, 9, 17, ?",
      options: ["25", "33", "34", "35"],
      correctAnswer: 1,
    },
    {
      question: "What is the square root of 2025?",
      options: ["35", "40", "45", "50"],
      correctAnswer: 2,
    },
    {
      question: "The perimeter of a rectangle is 100 and length is 30. What is the breadth?",
      options: ["10", "15", "20", "25"],
      correctAnswer: 2,
    },
    {
      question: "What is 7/8 of 256?",
      options: ["196", "208", "224", "240"],
      correctAnswer: 2,
    },
    {
      question: "A car covers 150 km in 3 hours and 200 km in 4 hours. What is the average speed?",
      options: ["45 km/h", "50 km/h", "52 km/h", "55 km/h"],
      correctAnswer: 1,
    },
    {
      question: "Find the LCM of 12, 15, and 20.",
      options: ["60", "120", "180", "240"],
      correctAnswer: 1,
    },
    {
      question: "Find the HCF of 36, 48, and 60.",
      options: ["6", "8", "12", "18"],
      correctAnswer: 2,
    },
    {
      question: "If 6 men can complete a work in 8 days, how many days will 4 men take?",
      options: ["10", "12", "14", "16"],
      correctAnswer: 1,
    },
    {
      question: "What is 35% of 480?",
      options: ["156", "168", "176", "186"],
      correctAnswer: 1,
    },
    {
      question: "Find the missing number: 4, 6, 9, 13, 18, ?",
      options: ["22", "24", "25", "27"],
      correctAnswer: 1,
    },
    {
      question: "If CP = 800 and loss = 10%, what is the SP?",
      options: ["700", "720", "750", "780"],
      correctAnswer: 1,
    },
    {
      question: "What is the cube root of 1728?",
      options: ["10", "11", "12", "13"],
      correctAnswer: 2,
    },
    {
      question: "What is the value of 13 × 17?",
      options: ["201", "221", "231", "241"],
      correctAnswer: 1,
    },
  ],
},
  
  {
  category: "Operating System",
  questions: [
    {
      question: "What is an Operating System?",
      options: ["Hardware", "System Software", "Application Software", "Device"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following is an example of an Operating System?",
      options: ["MS Word", "Windows", "Google Chrome", "Photoshop"],
      correctAnswer: 1,
    },
    {
      question: "What is the main function of an OS?",
      options: ["Gaming", "Managing hardware and software", "Browsing internet", "Editing files"],
      correctAnswer: 1,
    },
    {
      question: "Which OS is open-source?",
      options: ["Windows", "macOS", "Linux", "iOS"],
      correctAnswer: 2,
    },
    {
      question: "Which of the following is a mobile OS?",
      options: ["Windows XP", "Linux", "Android", "DOS"],
      correctAnswer: 2,
    },
    {
      question: "What is the brain of the computer?",
      options: ["RAM", "CPU", "Hard Disk", "Monitor"],
      correctAnswer: 1,
    },
    {
      question: "Which OS is developed by Apple?",
      options: ["Windows", "Linux", "macOS", "Android"],
      correctAnswer: 2,
    },
    {
      question: "What does GUI stand for?",
      options: ["General User Interface", "Graphical User Interface", "Global User Interface", "Graphic Utility Interface"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following is not an OS?",
      options: ["Linux", "Unix", "Oracle", "Windows"],
      correctAnswer: 2,
    },
    {
      question: "Which OS is used in iPhones?",
      options: ["Android", "iOS", "Windows", "Linux"],
      correctAnswer: 1,
    },
    {
      question: "What is multitasking in OS?",
      options: ["Running one task", "Running multiple tasks at once", "Deleting tasks", "Scheduling tasks"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following is a real-time OS?",
      options: ["RTOS", "Windows", "Linux", "macOS"],
      correctAnswer: 0,
    },
    {
      question: "What is a file system?",
      options: ["System files", "Way to store and organize files", "Hardware device", "Software bug"],
      correctAnswer: 1,
    },
    {
      question: "Which OS is best known for servers?",
      options: ["Windows", "Linux", "DOS", "Android"],
      correctAnswer: 1,
    },
    {
      question: "What is booting?",
      options: ["Shutting down computer", "Starting the computer", "Deleting files", "Installing software"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following is a command-line OS?",
      options: ["Windows 10", "macOS", "DOS", "Android"],
      correctAnswer: 2,
    },
    {
      question: "What is kernel in OS?",
      options: ["User interface", "Core part of OS", "Application software", "Hardware"],
      correctAnswer: 1,
    },
    {
      question: "Which OS is used in most desktop computers?",
      options: ["Linux", "Windows", "Unix", "DOS"],
      correctAnswer: 1,
    },
    {
      question: "Which scheduling is used in OS?",
      options: ["CPU Scheduling", "Task Writing", "File Editing", "Program Designing"],
      correctAnswer: 0,
    },
    {
      question: "Which of the following is not a type of OS?",
      options: ["Batch OS", "Real-time OS", "Distributed OS", "Compiler OS"],
      correctAnswer: 3,
    },
    {
      question: "What is virtual memory?",
      options: ["Physical RAM", "Hard disk as RAM extension", "Cache memory", "ROM"],
      correctAnswer: 1,
    },
    {
      question: "Which OS is used in embedded systems?",
      options: ["RTOS", "Windows", "Linux", "macOS"],
      correctAnswer: 0,
    },
    {
      question: "Which OS supports multitasking?",
      options: ["Windows", "Linux", "macOS", "All of the above"],
      correctAnswer: 3,
    },
    {
      question: "What is process in OS?",
      options: ["Program in execution", "Stored file", "Hardware device", "Memory unit"],
      correctAnswer: 0,
    },
    {
      question: "Which of the following manages memory in OS?",
      options: ["Compiler", "Loader", "Memory Management Unit", "Assembler"],
      correctAnswer: 2,
    },
  ],
},
    {
  category: "data structures",
  questions: [
    {
      question: "Which data structure uses LIFO (Last In First Out)?",
      options: ["Queue", "Stack", "Array", "Linked List"],
      correctAnswer: 1,
    },
    {
      question: "Which data structure uses FIFO (First In First Out)?",
      options: ["Stack", "Queue", "Tree", "Graph"],
      correctAnswer: 1,
    },
    {
      question: "Which data structure is used to implement recursion?",
      options: ["Queue", "Stack", "Array", "Graph"],
      correctAnswer: 1,
    },
    {
      question: "Which of the following is a linear data structure?",
      options: ["Tree", "Graph", "Array", "Heap"],
      correctAnswer: 2,
    },
    {
      question: "Which data structure consists of nodes connected by pointers?",
      options: ["Array", "Linked List", "Stack", "Queue"],
      correctAnswer: 1,
    },
    {
      question: "Which operation is used to add an element in a stack?",
      options: ["Enqueue", "Push", "Insert", "Add"],
      correctAnswer: 1,
    },
    {
      question: "Which operation is used to remove an element from a queue?",
      options: ["Pop", "Delete", "Dequeue", "Remove"],
      correctAnswer: 2,
    },
    {
      question: "Which data structure is best for searching quickly?",
      options: ["Array", "Linked List", "Binary Search Tree", "Stack"],
      correctAnswer: 2,
    },
    {
      question: "Which traversal method is used in a binary tree?",
      options: ["Inorder", "Preorder", "Postorder", "All of the above"],
      correctAnswer: 3,
    },
    {
      question: "What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
      correctAnswer: 1,
    },
    {
      question: "Which data structure is used in BFS (Breadth First Search)?",
      options: ["Stack", "Queue", "Array", "Tree"],
      correctAnswer: 1,
    },
    {
      question: "Which data structure is used in DFS (Depth First Search)?",
      options: ["Queue", "Stack", "Array", "Graph"],
      correctAnswer: 1,
    },
    {
      question: "Which data structure is non-linear?",
      options: ["Array", "Stack", "Queue", "Graph"],
      correctAnswer: 3,
    },
    {
      question: "What is the root node in a tree?",
      options: [
        "Topmost node",
        "Bottom node",
        "Middle node",
        "Leaf node"
      ],
      correctAnswer: 0,
    },
    {
      question: "Which of the following is a self-balancing tree?",
      options: ["Binary Tree", "AVL Tree", "Heap", "Graph"],
      correctAnswer: 1,
    },
    {
      question: "Which data structure allows dynamic memory allocation?",
      options: ["Array", "Linked List", "Stack", "Queue"],
      correctAnswer: 1,
    },
    {
      question: "Which sorting algorithm uses divide and conquer?",
      options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"],
      correctAnswer: 2,
    },
    {
      question: "Which data structure is used to represent hierarchical data?",
      options: ["Array", "Tree", "Stack", "Queue"],
      correctAnswer: 1,
    },
    {
      question: "What is a leaf node?",
      options: [
        "A node with no children",
        "A node with one child",
        "A node with two children",
        "Root node"
      ],
      correctAnswer: 0,
    },
    {
      question: "Which structure is used in priority queue?",
      options: ["Array", "Heap", "Stack", "Linked List"],
      correctAnswer: 1,
    },
    {
      question: "Which data structure is best for implementing undo operations?",
      options: ["Queue", "Stack", "Tree", "Graph"],
      correctAnswer: 1,
    },
    {
      question: "Which algorithm is used to find the shortest path in a graph?",
      options: ["DFS", "BFS", "Dijkstra’s Algorithm", "Kruskal’s Algorithm"],
      correctAnswer: 2,
    },
    {
      question: "Which traversal visits root node first?",
      options: ["Inorder", "Preorder", "Postorder", "Level Order"],
      correctAnswer: 1,
    },
    {
      question: "Which data structure is used for expression evaluation?",
      options: ["Queue", "Stack", "Tree", "Graph"],
      correctAnswer: 1,
    },
    {
      question: "Which hashing technique resolves collisions using linked list?",
      options: ["Open Addressing", "Chaining", "Linear Probing", "Quadratic Probing"],
      correctAnswer: 1,
    },
  ],
},
  
{
  category: "DBMS",
  questions: [
    {
      question: "What does DBMS stand for?",
      options: [
        "Database Management System",
        "Data Backup Management System",
        "Digital Base Management System",
        "Database Monitoring System"
      ],
      correctAnswer: 0,
    },
    {
      question: "Which of the following is a type of database model?",
      options: ["Hierarchical", "Network", "Relational", "All of the above"],
      correctAnswer: 3,
    },
    {
      question: "Which language is used to define database structure?",
      options: ["DML", "DDL", "DCL", "TCL"],
      correctAnswer: 1,
    },
    {
      question: "What is a primary key?",
      options: [
        "A key used to encrypt data",
        "A unique identifier for a record",
        "A key used for indexing",
        "None of the above"
      ],
      correctAnswer: 1,
    },
    {
      question: "Which SQL command is used to retrieve data?",
      options: ["SELECT", "INSERT", "UPDATE", "DELETE"],
      correctAnswer: 0,
    },
    {
      question: "What is normalization?",
      options: [
        "Process of organizing data to reduce redundancy",
        "Process of backing up data",
        "Process of indexing data",
        "Process of encrypting data"
      ],
      correctAnswer: 0,
    },
    {
      question: "Which normal form removes partial dependency?",
      options: ["1NF", "2NF", "3NF", "BCNF"],
      correctAnswer: 1,
    },
    {
      question: "What does SQL stand for?",
      options: [
        "Structured Query Language",
        "Simple Query Language",
        "Standard Question Language",
        "Structured Question Logic"
      ],
      correctAnswer: 0,
    },
    {
      question: "Which of the following is not a type of SQL command?",
      options: ["DDL", "DML", "DQL", "HTML"],
      correctAnswer: 3,
    },
    {
      question: "What is a foreign key?",
      options: [
        "A key that links two tables",
        "A duplicate key",
        "A key used for encryption",
        "A temporary key"
      ],
      correctAnswer: 0,
    },
    {
      question: "Which operation is used to remove all records from a table?",
      options: ["DELETE", "REMOVE", "TRUNCATE", "DROP"],
      correctAnswer: 2,
    },
    {
      question: "Which join returns all records when there is a match in either table?",
      options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN"],
      correctAnswer: 3,
    },
    {
      question: "What is a transaction in DBMS?",
      options: [
        "A single SQL query",
        "A logical unit of work",
        "A database backup",
        "A table relationship"
      ],
      correctAnswer: 1,
    },
    {
      question: "Which property ensures all operations in a transaction are completed successfully?",
      options: ["Atomicity", "Consistency", "Isolation", "Durability"],
      correctAnswer: 0,
    },
    {
      question: "Which key uniquely identifies a record in a table?",
      options: ["Foreign Key", "Primary Key", "Candidate Key", "Super Key"],
      correctAnswer: 1,
    },
    {
      question: "Which command is used to remove a table from the database?",
      options: ["DELETE", "DROP", "REMOVE", "TRUNCATE"],
      correctAnswer: 1,
    },
    {
      question: "What is indexing in DBMS?",
      options: [
        "A method to speed up data retrieval",
        "A method to delete data",
        "A method to encrypt data",
        "A method to backup data"
      ],
      correctAnswer: 0,
    },
    {
      question: "Which of the following is a NoSQL database?",
      options: ["MySQL", "Oracle", "MongoDB", "PostgreSQL"],
      correctAnswer: 2,
    },
    {
      question: "What is a view in DBMS?",
      options: [
        "A virtual table",
        "A physical table",
        "A backup table",
        "An index"
      ],
      correctAnswer: 0,
    },
    {
      question: "Which clause is used to filter records in SQL?",
      options: ["WHERE", "ORDER BY", "GROUP BY", "HAVING"],
      correctAnswer: 0,
    },
    {
      question: "Which constraint ensures a column cannot have NULL values?",
      options: ["UNIQUE", "PRIMARY KEY", "NOT NULL", "CHECK"],
      correctAnswer: 2,
    },
    {
      question: "What is denormalization?",
      options: [
        "Adding redundancy for performance",
        "Removing redundancy",
        "Deleting tables",
        "Indexing tables"
      ],
      correctAnswer: 0,
    },
    {
      question: "Which SQL clause is used to sort the result-set?",
      options: ["SORT BY", "ORDER BY", "GROUP BY", "FILTER"],
      correctAnswer: 1,
    },
    {
      question: "Which key can have duplicate values?",
      options: ["Primary Key", "Foreign Key", "Candidate Key", "Super Key"],
      correctAnswer: 1,
    },
    {
      question: "Which level of normalization removes transitive dependency?",
      options: ["1NF", "2NF", "3NF", "4NF"],
      correctAnswer: 2,
    },
  ],
},
];