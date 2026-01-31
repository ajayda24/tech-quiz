export type Difficulty = "easy" | "medium" | "hard";

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: Difficulty;
}

export interface ShuffledQuestion extends Omit<Question, "correctAnswer"> {
  correctAnswer: number;
  originalCorrectIndex: number;
}

export const QUESTIONS_PER_QUIZ = 10;

// Fisher-Yates shuffle algorithm
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Shuffle question options and update correct answer index
export function shuffleQuestionOptions(question: Question): ShuffledQuestion {
  const optionsWithIndex = question.options.map((opt, idx) => ({ opt, idx }));
  const shuffledOptions = shuffleArray(optionsWithIndex);

  const newCorrectIndex = shuffledOptions.findIndex(
    (item) => item.idx === question.correctAnswer,
  );

  return {
    ...question,
    options: shuffledOptions.map((item) => item.opt),
    correctAnswer: newCorrectIndex,
    originalCorrectIndex: question.correctAnswer,
  };
}

// Get random questions for a quiz
export function getRandomQuestions(
  difficulty: Difficulty,
  count: number = QUESTIONS_PER_QUIZ,
): ShuffledQuestion[] {
  const allQuestions = questions[difficulty];
  const shuffledQuestions = shuffleArray(allQuestions);
  const selectedQuestions = shuffledQuestions.slice(0, count);

  return selectedQuestions.map((q) => shuffleQuestionOptions(q));
}

export const questions: Record<Difficulty, Question[]> = {
  easy: [
    // Computer Basics
    {
      id: 1,
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Personal Unit",
        "Computer Processing Unit",
      ],
      correctAnswer: 0,
      difficulty: "easy",
    },
    {
      id: 2,
      question: "Which device is used to display the output of a computer?",
      options: ["Keyboard", "Mouse", "Monitor", "Printer"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 3,
      question: "What is the brain of the computer?",
      options: ["Hard Drive", "RAM", "CPU", "GPU"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 4,
      question: "Which one is an input device?",
      options: ["Monitor", "Printer", "Speaker", "Keyboard"],
      correctAnswer: 3,
      difficulty: "easy",
    },
    {
      id: 5,
      question: "What does RAM stand for?",
      options: [
        "Read Access Memory",
        "Random Access Memory",
        "Run Access Memory",
        "Random Automatic Memory",
      ],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 6,
      question: "Which company developed Windows?",
      options: ["Apple", "Google", "Microsoft", "IBM"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 7,
      question: "What is the extension of an executable file in Windows?",
      options: [".txt", ".doc", ".exe", ".jpg"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 8,
      question: "Which key is used to delete text to the left of the cursor?",
      options: ["Delete", "Backspace", "Enter", "Shift"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 9,
      question: "What is the full form of USB?",
      options: [
        "Universal Serial Bus",
        "Unique Serial Bus",
        "United System Bus",
        "Universal System Bus",
      ],
      correctAnswer: 0,
      difficulty: "easy",
    },
    {
      id: 10,
      question: "Which of these is a web browser?",
      options: ["Microsoft Word", "Photoshop", "Chrome", "Excel"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    // Additional Easy Questions
    {
      id: 11,
      question: "What does GPU stand for?",
      options: [
        "General Processing Unit",
        "Graphics Processing Unit",
        "Global Processing Unit",
        "Graphical Performance Unit",
      ],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 12,
      question: "Which device is used to print documents?",
      options: ["Scanner", "Printer", "Monitor", "Webcam"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 13,
      question: "What is the shortcut to copy text?",
      options: ["Ctrl + V", "Ctrl + X", "Ctrl + C", "Ctrl + Z"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 14,
      question: "What is the shortcut to paste text?",
      options: ["Ctrl + V", "Ctrl + X", "Ctrl + C", "Ctrl + P"],
      correctAnswer: 0,
      difficulty: "easy",
    },
    {
      id: 15,
      question: "Which storage device can store the most data?",
      options: ["Floppy Disk", "CD", "DVD", "Hard Drive"],
      correctAnswer: 3,
      difficulty: "easy",
    },
    {
      id: 16,
      question: "What does www stand for?",
      options: [
        "World Wide Web",
        "World Web Wide",
        "Wide World Web",
        "Web World Wide",
      ],
      correctAnswer: 0,
      difficulty: "easy",
    },
    {
      id: 17,
      question: "What is the main function of an operating system?",
      options: [
        "Play games",
        "Manage computer resources",
        "Edit photos",
        "Browse internet",
      ],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 18,
      question: "Which of these is NOT an operating system?",
      options: ["Windows", "Linux", "Microsoft Office", "macOS"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 19,
      question: "What does PDF stand for?",
      options: [
        "Portable Document Format",
        "Personal Document File",
        "Printed Document Format",
        "Public Document File",
      ],
      correctAnswer: 0,
      difficulty: "easy",
    },
    {
      id: 20,
      question: "Which key is used to start a new line?",
      options: ["Tab", "Space", "Enter", "Shift"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 21,
      question: "What is a computer virus?",
      options: [
        "A hardware component",
        "A malicious program",
        "A type of browser",
        "An operating system",
      ],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 22,
      question: "Which device converts physical documents to digital?",
      options: ["Printer", "Scanner", "Monitor", "Projector"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 23,
      question: "What does HDMI stand for?",
      options: [
        "High Definition Media Interface",
        "High Definition Multimedia Interface",
        "Heavy Duty Media Interface",
        "High Digital Multimedia Interface",
      ],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 24,
      question: "Which company created the iPhone?",
      options: ["Samsung", "Google", "Apple", "Microsoft"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 25,
      question: "What is the function of a mouse?",
      options: [
        "Display output",
        "Store data",
        "Point and click",
        "Print documents",
      ],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 26,
      question: "What does WiFi stand for?",
      options: [
        "Wireless Fidelity",
        "Wired Fidelity",
        "Wide Fidelity",
        "Web Fidelity",
      ],
      correctAnswer: 0,
      difficulty: "easy",
    },
    {
      id: 27,
      question: "Which of these is a search engine?",
      options: ["Facebook", "Google", "Instagram", "Twitter"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 28,
      question: "What is the shortcut to undo an action?",
      options: ["Ctrl + Y", "Ctrl + Z", "Ctrl + U", "Ctrl + R"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 29,
      question: "What type of software is Microsoft Excel?",
      options: ["Word processor", "Spreadsheet", "Presentation", "Database"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 30,
      question: "What is the purpose of antivirus software?",
      options: [
        "Speed up computer",
        "Protect from malware",
        "Edit documents",
        "Connect to internet",
      ],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 31,
      question: "What does SSD stand for?",
      options: [
        "Solid State Drive",
        "Super Speed Drive",
        "System Storage Device",
        "Secure Storage Disk",
      ],
      correctAnswer: 0,
      difficulty: "easy",
    },
    {
      id: 32,
      question: "Which button is used to shut down a computer in Windows?",
      options: ["Start", "Home", "End", "Escape"],
      correctAnswer: 0,
      difficulty: "easy",
    },
    {
      id: 33,
      question: "What is a byte?",
      options: ["1 bit", "4 bits", "8 bits", "16 bits"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 34,
      question: "Which of these is a social media platform?",
      options: ["Microsoft Word", "Adobe Reader", "Facebook", "VLC Player"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 35,
      question: "What is the function of a webcam?",
      options: [
        "Record video/images",
        "Print documents",
        "Store files",
        "Play audio",
      ],
      correctAnswer: 0,
      difficulty: "easy",
    },
    {
      id: 36,
      question: "What does LAN stand for?",
      options: [
        "Large Area Network",
        "Local Area Network",
        "Long Area Network",
        "Linked Area Network",
      ],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 37,
      question: "Which file extension is used for images?",
      options: [".mp3", ".jpg", ".txt", ".exe"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 38,
      question: "What is the purpose of the Tab key?",
      options: ["Delete text", "Create indent", "Save file", "Close window"],
      correctAnswer: 1,
      difficulty: "easy",
    },
    {
      id: 39,
      question: "Which company developed Android?",
      options: ["Apple", "Microsoft", "Google", "Samsung"],
      correctAnswer: 2,
      difficulty: "easy",
    },
    {
      id: 40,
      question: "What is cloud storage?",
      options: [
        "Physical hard drive",
        "Online file storage",
        "USB drive",
        "DVD storage",
      ],
      correctAnswer: 1,
      difficulty: "easy",
    },
  ],
  medium: [
    // Programming & Data Structures
    {
      id: 1,
      question: "What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 2,
      question: "Which data structure uses LIFO principle?",
      options: ["Queue", "Stack", "Array", "Linked List"],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 3,
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language",
      ],
      correctAnswer: 0,
      difficulty: "medium",
    },
    {
      id: 4,
      question:
        "Which programming language is known as the 'mother of all languages'?",
      options: ["Python", "Java", "C", "Assembly"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 5,
      question: "What is the primary purpose of an operating system?",
      options: [
        "Run applications",
        "Manage hardware resources",
        "Connect to internet",
        "Store data",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 6,
      question: "Which protocol is used for secure web browsing?",
      options: ["HTTP", "FTP", "HTTPS", "SMTP"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 7,
      question: "What is a foreign key in databases?",
      options: [
        "Primary identifier",
        "Link to another table",
        "Unique constraint",
        "Index column",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 8,
      question: "Which sorting algorithm has the best average case complexity?",
      options: [
        "Bubble Sort",
        "Selection Sort",
        "Quick Sort",
        "Insertion Sort",
      ],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 9,
      question: "What is polymorphism in OOP?",
      options: [
        "Multiple inheritance",
        "Same interface, different implementations",
        "Data hiding",
        "Code reuse",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 10,
      question: "Which layer of OSI model handles routing?",
      options: ["Data Link", "Network", "Transport", "Session"],
      correctAnswer: 1,
      difficulty: "medium",
    },
    // Additional Medium Questions
    {
      id: 11,
      question: "What is the time complexity of linear search?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 12,
      question: "Which data structure uses FIFO principle?",
      options: ["Stack", "Queue", "Tree", "Graph"],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 13,
      question: "What does CSS stand for?",
      options: [
        "Computer Style Sheets",
        "Creative Style Sheets",
        "Cascading Style Sheets",
        "Colorful Style Sheets",
      ],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 14,
      question: "What is encapsulation in OOP?",
      options: [
        "Hiding internal details",
        "Method overriding",
        "Multiple classes",
        "Code compilation",
      ],
      correctAnswer: 0,
      difficulty: "medium",
    },
    {
      id: 15,
      question: "Which protocol is used for email sending?",
      options: ["POP3", "IMAP", "SMTP", "HTTP"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 16,
      question: "What is SQL used for?",
      options: [
        "Web design",
        "Database management",
        "System programming",
        "Network security",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 17,
      question: "What is inheritance in OOP?",
      options: [
        "Creating new objects",
        "Acquiring properties from parent class",
        "Hiding data",
        "Method overloading",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 18,
      question: "Which port does HTTP use by default?",
      options: ["21", "22", "80", "443"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 19,
      question: "What is a primary key in databases?",
      options: [
        "First column",
        "Unique identifier",
        "Foreign reference",
        "Index field",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 20,
      question: "What does API stand for?",
      options: [
        "Application Programming Interface",
        "Advanced Programming Interface",
        "Application Process Integration",
        "Automated Programming Interface",
      ],
      correctAnswer: 0,
      difficulty: "medium",
    },
    {
      id: 21,
      question: "Which language is primarily used for iOS development?",
      options: ["Java", "Kotlin", "Swift", "C#"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 22,
      question: "What is the worst case time complexity of Quick Sort?",
      options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 23,
      question: "What does JSON stand for?",
      options: [
        "JavaScript Object Notation",
        "Java Standard Object Notation",
        "JavaScript Online Notation",
        "Java Serialized Object Network",
      ],
      correctAnswer: 0,
      difficulty: "medium",
    },
    {
      id: 24,
      question: "What is a linked list?",
      options: [
        "Array of elements",
        "Nodes connected by pointers",
        "Stack of items",
        "Queue structure",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 25,
      question: "Which port does HTTPS use by default?",
      options: ["80", "8080", "443", "22"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 26,
      question: "What is recursion?",
      options: [
        "Loop structure",
        "Function calling itself",
        "Variable declaration",
        "Object creation",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 27,
      question: "What does DOM stand for?",
      options: [
        "Document Object Model",
        "Data Object Management",
        "Digital Object Module",
        "Document Oriented Markup",
      ],
      correctAnswer: 0,
      difficulty: "medium",
    },
    {
      id: 28,
      question: "Which company developed Java?",
      options: ["Microsoft", "Apple", "Sun Microsystems", "IBM"],
      correctAnswer: 2,
      difficulty: "medium",
    },
    {
      id: 29,
      question: "What is a compiler?",
      options: [
        "Translates code to machine language",
        "Runs code line by line",
        "Debugs programs",
        "Formats code",
      ],
      correctAnswer: 0,
      difficulty: "medium",
    },
    {
      id: 30,
      question: "What is the purpose of Git?",
      options: [
        "Database management",
        "Version control",
        "Web hosting",
        "Code compilation",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 31,
      question: "What is a hash table?",
      options: [
        "Sorted array",
        "Key-value pair storage",
        "Binary tree",
        "Linked list",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 32,
      question: "What does TCP stand for?",
      options: [
        "Transfer Control Protocol",
        "Transmission Control Protocol",
        "Transport Connection Protocol",
        "Transmission Connection Protocol",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 33,
      question: "What is abstraction in OOP?",
      options: [
        "Hiding complexity",
        "Creating objects",
        "Code duplication",
        "Memory allocation",
      ],
      correctAnswer: 0,
      difficulty: "medium",
    },
    {
      id: 34,
      question: "Which language is used for Android development?",
      options: ["Swift", "Kotlin", "Objective-C", "Ruby"],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 35,
      question: "What is a binary tree?",
      options: [
        "Tree with 2 roots",
        "Tree where each node has at most 2 children",
        "Tree with 2 levels",
        "Tree stored in binary format",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 36,
      question: "What does IDE stand for?",
      options: [
        "Integrated Development Environment",
        "Internal Development Engine",
        "Interactive Design Editor",
        "Integrated Debug Environment",
      ],
      correctAnswer: 0,
      difficulty: "medium",
    },
    {
      id: 37,
      question: "What is Big O notation used for?",
      options: [
        "Memory allocation",
        "Algorithm complexity analysis",
        "Code formatting",
        "Variable naming",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 38,
      question: "What is a REST API?",
      options: [
        "Database system",
        "Architectural style for web services",
        "Programming language",
        "Operating system",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
    {
      id: 39,
      question: "What does IP stand for?",
      options: [
        "Internet Protocol",
        "Internal Process",
        "Information Protocol",
        "Internet Process",
      ],
      correctAnswer: 0,
      difficulty: "medium",
    },
    {
      id: 40,
      question: "What is the purpose of a constructor in OOP?",
      options: [
        "Destroy objects",
        "Initialize objects",
        "Copy objects",
        "Compare objects",
      ],
      correctAnswer: 1,
      difficulty: "medium",
    },
  ],
  hard: [
    // Advanced CS Concepts
    {
      id: 1,
      question:
        "What is the time complexity of Dijkstra's algorithm with a binary heap?",
      options: ["O(V²)", "O(E log V)", "O(V log V)", "O(E + V)"],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 2,
      question: "Which design pattern ensures a class has only one instance?",
      options: ["Factory", "Observer", "Singleton", "Strategy"],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 3,
      question: "What is the CAP theorem about in distributed systems?",
      options: [
        "Cache, Access, Performance",
        "Consistency, Availability, Partition tolerance",
        "Computation, Algorithm, Protocol",
        "Concurrency, Atomicity, Persistence",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 4,
      question: "Which tree structure is used in most database indexing?",
      options: ["Binary Tree", "AVL Tree", "B+ Tree", "Red-Black Tree"],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 5,
      question: "What is the purpose of a bloom filter?",
      options: [
        "Sorting data",
        "Probabilistic set membership",
        "Graph traversal",
        "String matching",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 6,
      question: "Which consensus algorithm is used by Bitcoin?",
      options: ["Proof of Stake", "Proof of Work", "Raft", "PBFT"],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 7,
      question: "What is the space complexity of merge sort?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 8,
      question: "Which problem is NP-complete?",
      options: [
        "Binary Search",
        "Sorting",
        "Traveling Salesman",
        "Finding Maximum",
      ],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 9,
      question: "What is a mutex used for in concurrent programming?",
      options: [
        "Memory allocation",
        "Mutual exclusion",
        "Message passing",
        "Multi-threading",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 10,
      question: "Which data structure is best for implementing LRU cache?",
      options: [
        "Array",
        "Stack",
        "HashMap + Doubly Linked List",
        "Binary Tree",
      ],
      correctAnswer: 2,
      difficulty: "hard",
    },
    // Additional Hard Questions
    {
      id: 11,
      question: "What is the time complexity of Floyd-Warshall algorithm?",
      options: ["O(V²)", "O(V³)", "O(E log V)", "O(VE)"],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 12,
      question:
        "Which design pattern provides a way to access elements sequentially?",
      options: ["Singleton", "Factory", "Iterator", "Decorator"],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 13,
      question: "What is eventual consistency?",
      options: [
        "Immediate data sync",
        "Data will converge to consistent state",
        "No consistency guarantee",
        "Strong consistency model",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 14,
      question:
        "What is the amortized time complexity of dynamic array insertion?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      correctAnswer: 0,
      difficulty: "hard",
    },
    {
      id: 15,
      question: "Which algorithm is used for minimum spanning tree?",
      options: ["Dijkstra's", "Bellman-Ford", "Kruskal's", "Floyd-Warshall"],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 16,
      question: "What is a semaphore used for?",
      options: [
        "Memory management",
        "Process synchronization",
        "File handling",
        "Network routing",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 17,
      question: "What is the time complexity of heap sort?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 18,
      question: "Which problem is solved by dynamic programming?",
      options: [
        "Binary Search",
        "Fibonacci Sequence",
        "Linear Search",
        "Bubble Sort",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 19,
      question: "What is a deadlock?",
      options: [
        "Fast execution",
        "Processes waiting indefinitely for resources",
        "Memory overflow",
        "Network timeout",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 20,
      question: "What is the purpose of a load balancer?",
      options: [
        "Store data",
        "Distribute traffic across servers",
        "Encrypt data",
        "Cache responses",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 21,
      question: "What is sharding in databases?",
      options: [
        "Data backup",
        "Horizontal partitioning",
        "Data encryption",
        "Query optimization",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 22,
      question: "Which design pattern wraps objects to add new behaviors?",
      options: ["Factory", "Singleton", "Decorator", "Observer"],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 23,
      question: "What is the time complexity of BFS and DFS?",
      options: ["O(V)", "O(E)", "O(V + E)", "O(VE)"],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 24,
      question: "What is ACID in databases?",
      options: [
        "Algorithm properties",
        "Transaction properties",
        "Network properties",
        "Security properties",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 25,
      question: "What is the purpose of a CDN?",
      options: [
        "Database storage",
        "Content delivery optimization",
        "Code compilation",
        "User authentication",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 26,
      question: "What is a race condition?",
      options: [
        "Fast algorithm",
        "Concurrent access bug",
        "Network latency",
        "Memory leak",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 27,
      question: "Which algorithm finds shortest path with negative weights?",
      options: ["Dijkstra's", "Bellman-Ford", "A*", "BFS"],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 28,
      question: "What is the Observer design pattern used for?",
      options: [
        "Creating objects",
        "Event notification",
        "Data caching",
        "Thread management",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 29,
      question: "What is a trie data structure used for?",
      options: [
        "Sorting numbers",
        "Prefix-based string operations",
        "Graph traversal",
        "Heap operations",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 30,
      question:
        "What is the time complexity of finding an element in a hash table?",
      options: ["O(n)", "O(log n)", "O(1) average", "O(n²)"],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 31,
      question: "What is horizontal scaling?",
      options: [
        "Adding more resources to one server",
        "Adding more servers",
        "Upgrading database",
        "Increasing bandwidth",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 32,
      question: "What is the purpose of a message queue?",
      options: [
        "Store files",
        "Asynchronous communication",
        "User authentication",
        "Data encryption",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 33,
      question: "Which sorting algorithm is stable?",
      options: ["Quick Sort", "Heap Sort", "Merge Sort", "Selection Sort"],
      correctAnswer: 2,
      difficulty: "hard",
    },
    {
      id: 34,
      question: "What is a microservice architecture?",
      options: [
        "Monolithic application",
        "Small independent services",
        "Database design",
        "Network protocol",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 35,
      question: "What is the space complexity of recursive Fibonacci?",
      options: ["O(1)", "O(n)", "O(n²)", "O(2^n)"],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 36,
      question: "What is two-phase commit?",
      options: [
        "Login process",
        "Distributed transaction protocol",
        "Sorting algorithm",
        "Caching strategy",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 37,
      question: "What is the master theorem used for?",
      options: [
        "Database queries",
        "Solving recurrence relations",
        "Network routing",
        "Memory management",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 38,
      question: "What is a skip list?",
      options: [
        "Queue variant",
        "Probabilistic data structure for search",
        "Sorting algorithm",
        "Graph structure",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 39,
      question: "What is the purpose of consistent hashing?",
      options: [
        "Data encryption",
        "Distributed load distribution",
        "Sorting data",
        "User authentication",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
    {
      id: 40,
      question: "What is a garbage collector?",
      options: [
        "File deletion tool",
        "Automatic memory management",
        "Network cleaner",
        "Database optimizer",
      ],
      correctAnswer: 1,
      difficulty: "hard",
    },
  ],
};
