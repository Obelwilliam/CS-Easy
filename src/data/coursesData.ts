import { Course, Lesson, CategoryId } from '../types';

export const CATEGORIES: { id: CategoryId; name: string; description: string; count: number; icon: string }[] = [
  {
    id: 'programming',
    name: 'Programming & OOP',
    description: 'Java, Python, C, C++, Data Structures, Algorithms, and Object-Oriented design.',
    count: 14,
    icon: 'Code2',
  },
  {
    id: 'networking',
    name: 'Computer Networking',
    description: 'OSI 7-layer architecture, TCP/IP, IPv4/IPv6 subnetting, routing, DNS, and DHCP.',
    count: 10,
    icon: 'Network',
  },
  {
    id: 'operating-systems',
    name: 'Operating Systems',
    description: 'Process scheduling, virtual memory, thread synchronization, deadlocks, and kernels.',
    count: 9,
    icon: 'Cpu',
  },
  {
    id: 'fundamentals',
    name: 'Computer Fundamentals',
    description: 'Von Neumann architecture, logic gates, binary and hex number systems, RAM/ROM.',
    count: 8,
    icon: 'HardDrive',
  },
  {
    id: 'web-dev',
    name: 'Web Development',
    description: 'Semantic HTML5, CSS Flexbox & Grid, Modern JavaScript, DOM, and responsive apps.',
    count: 7,
    icon: 'Globe',
  },
  {
    id: 'databases',
    name: 'Database Management',
    description: 'Relational data modeling, SQL queries, joins, indexes, ACID, and 1NF-3NF normalization.',
    count: 7,
    icon: 'Database',
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity & Defense',
    description: 'The CIA triad, symmetric/asymmetric encryption, authentication, firewalls, and SQLi.',
    count: 6,
    icon: 'ShieldCheck',
  },
  {
    id: 'exam-prep',
    name: 'Exam Preparation & Notes',
    description: 'University-level revision cheat sheets, rapid MCQ drills, and model exam questions.',
    count: 5,
    icon: 'GraduationCap',
  },
];

export const COURSES: Course[] = [
  // 1. JAVA PROGRAMMING
  {
    id: 'course-java',
    categoryId: 'programming',
    title: 'Java Programming & Object-Oriented Design',
    shortDescription: 'Master modern Java from syntax basics to classes, inheritance, polymorphism, and memory management.',
    fullDescription: 'A comprehensive, beginner-friendly journey into Java programming. Understand how the Java Virtual Machine (JVM) executes bytecode, master fundamental syntax, build robust object-oriented software, handle exceptions gracefully, and utilize Java Collections efficiently.',
    level: 'Beginner',
    iconName: 'Coffee',
    estimatedHours: 12,
    totalLessons: 4,
    learningObjectives: [
      'Understand JVM, JRE, and JDK architecture and bytecode execution.',
      'Write structured Java code using control flow, arrays, and methods.',
      'Apply the 4 pillars of OOP: Encapsulation, Abstraction, Inheritance, and Polymorphism.',
      'Handle exceptions safely with try-catch-finally and custom exceptions.',
    ],
    prerequisites: ['No prior programming experience required.', 'Basic familiarity with computer files.'],
    chapters: [
      {
        id: 'java-ch-1',
        title: 'Chapter 1: Java Foundations',
        description: 'Java execution pipeline, primitive types, and syntax rules.',
        lessonIds: ['java-intro-jvm', 'java-variables-control-flow'],
      },
      {
        id: 'java-ch-2',
        title: 'Chapter 2: Object-Oriented Programming',
        description: 'Classes, objects, constructors, encapsulation, and inheritance.',
        lessonIds: ['java-oop-classes-objects', 'java-inheritance-polymorphism'],
      },
    ],
    featured: true,
  },

  // 2. PYTHON PROGRAMMING
  {
    id: 'course-python',
    categoryId: 'programming',
    title: 'Python for Beginners & Problem Solving',
    shortDescription: 'Learn Python syntax, dynamic typing, list comprehensions, and data processing with clear mental models.',
    fullDescription: 'Python is celebrated for its clean, readable syntax. In this course, learn programming logic, functions, modules, data structures (lists, tuples, sets, dictionaries), and practical automation scripts.',
    level: 'Beginner',
    iconName: 'Terminal',
    estimatedHours: 10,
    totalLessons: 2,
    learningObjectives: [
      'Master Python syntax, indentation rules, and dynamic typing.',
      'Manipulate core data structures: lists, dicts, tuples, and sets.',
      'Write modular code using functions, lambda expressions, and modules.',
    ],
    prerequisites: ['None. Great first programming language.'],
    chapters: [
      {
        id: 'py-ch-1',
        title: 'Chapter 1: Python Fundamentals',
        description: 'Variables, loops, and built-in data collections.',
        lessonIds: ['python-fundamentals-data-types', 'python-data-structures-functions'],
      },
    ],
    featured: true,
  },

  // 3. DATA STRUCTURES & ALGORITHMS
  {
    id: 'course-dsa',
    categoryId: 'programming',
    title: 'Data Structures & Algorithms Essentials',
    shortDescription: 'Analyze time and space complexity with Big-O, master arrays, linked lists, stacks, and binary search.',
    fullDescription: 'Algorithms and data structures are the heart of Computer Science. Learn how memory stores data, compute Big-O efficiency, and implement fundamental structures like stacks, queues, linked lists, and binary search trees.',
    level: 'Intermediate',
    iconName: 'GitBranch',
    estimatedHours: 16,
    totalLessons: 2,
    learningObjectives: [
      'Evaluate algorithm time and space complexity with Big-O notation.',
      'Implement singly and doubly linked lists with pointer manipulation.',
      'Understand Stack (LIFO) and Queue (FIFO) mechanics and applications.',
    ],
    prerequisites: ['Basic knowledge of any programming language (Java, Python, C, or C++).'],
    chapters: [
      {
        id: 'dsa-ch-1',
        title: 'Chapter 1: Complexity & Linear Structures',
        description: 'Big-O notation, Arrays, and Linked Lists.',
        lessonIds: ['dsa-big-o-analysis', 'dsa-arrays-linked-lists'],
      },
    ],
    featured: true,
  },

  // 4. COMPUTER NETWORKING
  {
    id: 'course-networking',
    categoryId: 'networking',
    title: 'Computer Networking & Protocols',
    shortDescription: 'Demystify the Internet: OSI 7-layer model, TCP/IP, IPv4 subnetting, DNS resolution, and packet switching.',
    fullDescription: 'How do bytes travel from a web server across oceans into your browser in milliseconds? Master the OSI model, TCP 3-way handshakes, IP addressing with CIDR subnetting, DNS lookup mechanics, and DHCP leasing.',
    level: 'Beginner',
    iconName: 'Network',
    estimatedHours: 14,
    totalLessons: 3,
    learningObjectives: [
      'Describe all 7 layers of the OSI model and their respective PDUs.',
      'Calculate IPv4 subnet masks, network addresses, and usable host counts.',
      'Explain the DNS resolution sequence from root servers to authoritative name servers.',
      'Contrast reliable TCP transmission against connectionless UDP.',
    ],
    prerequisites: ['None.'],
    chapters: [
      {
        id: 'net-ch-1',
        title: 'Chapter 1: Network Architectures & Models',
        description: 'The layered approach to network communication.',
        lessonIds: ['net-osi-7-layer-model', 'net-tcp-vs-udp'],
      },
      {
        id: 'net-ch-2',
        title: 'Chapter 2: Addressing & Core Services',
        description: 'IP subnetting, CIDR, DNS, and DHCP.',
        lessonIds: ['net-ip-addressing-subnetting'],
      },
    ],
    featured: true,
  },

  // 5. OPERATING SYSTEMS
  {
    id: 'course-os',
    categoryId: 'operating-systems',
    title: 'Operating Systems & Concurrency',
    shortDescription: 'Explore processes, threads, CPU scheduling algorithms, virtual memory paging, and deadlock prevention.',
    fullDescription: 'An operating system is the master conductor of your hardware. Learn how the kernel multiplexes physical CPU cores, organizes virtual address spaces with page tables, synchronizes concurrent threads, and avoids deadlocks.',
    level: 'Intermediate',
    iconName: 'Cpu',
    estimatedHours: 15,
    totalLessons: 3,
    learningObjectives: [
      'Differentiate between processes and threads and trace process lifecycle states.',
      'Simulate and evaluate FCFS, SJF, and Round Robin CPU scheduling policies.',
      'Understand virtual memory, page tables, page faults, and TLB caching.',
      'Identify the 4 Coffman conditions for deadlocks and study avoidance strategies.',
    ],
    prerequisites: ['Basic computer architecture understanding.'],
    chapters: [
      {
        id: 'os-ch-1',
        title: 'Chapter 1: Process Execution & Scheduling',
        description: 'Processes, Context Switching, and CPU Scheduling.',
        lessonIds: ['os-process-lifecycle-states', 'os-cpu-scheduling-algorithms'],
      },
      {
        id: 'os-ch-2',
        title: 'Chapter 2: Memory & Concurrency',
        description: 'Virtual memory paging and deadlock handling.',
        lessonIds: ['os-virtual-memory-paging'],
      },
    ],
    featured: true,
  },

  // 6. COMPUTER FUNDAMENTALS
  {
    id: 'course-fundamentals',
    categoryId: 'fundamentals',
    title: 'Computer Fundamentals & Hardware Architecture',
    shortDescription: 'CPU architecture, Von Neumann model, ALU, registers, RAM vs ROM, and binary & hexadecimal number systems.',
    fullDescription: 'How do trillions of electrical switches perform logical computation? Discover logic gates, CPU components (ALU, CU, Registers), the Fetch-Decode-Execute instruction cycle, and practice manual binary-hexadecimal conversions.',
    level: 'Beginner',
    iconName: 'HardDrive',
    estimatedHours: 8,
    totalLessons: 2,
    learningObjectives: [
      'Explain the Von Neumann architecture and the Fetch-Decode-Execute cycle.',
      'Convert numbers seamlessly between Binary, Decimal, and Hexadecimal.',
      'Differentiate volatile RAM (SRAM/DRAM) from non-volatile ROM/Flash.',
    ],
    prerequisites: ['None.'],
    chapters: [
      {
        id: 'fund-ch-1',
        title: 'Chapter 1: Hardware & Number Systems',
        description: 'Architecture and digital representation.',
        lessonIds: ['fund-cpu-von-neumann', 'fund-binary-hex-number-systems'],
      },
    ],
  },

  // 7. WEB DEVELOPMENT
  {
    id: 'course-web-dev',
    categoryId: 'web-dev',
    title: 'Modern Web Development Foundations',
    shortDescription: 'Build modern responsive web pages with semantic HTML5, CSS Flexbox/Grid, and asynchronous JavaScript.',
    fullDescription: 'The web powers global information exchange. Learn semantic HTML for accessibility and SEO, master modern CSS layouts (Flexbox and CSS Grid), and control browser DOM events with modern asynchronous JavaScript.',
    level: 'Beginner',
    iconName: 'Globe',
    estimatedHours: 12,
    totalLessons: 2,
    learningObjectives: [
      'Write clean, accessible, semantic HTML5 markup.',
      'Build responsive layouts without frameworks using CSS Flexbox and Grid.',
      'Manipulate the DOM dynamically and handle API responses with async/await.',
    ],
    prerequisites: ['Basic computer literacy.'],
    chapters: [
      {
        id: 'web-ch-1',
        title: 'Chapter 1: Frontend Core',
        description: 'Semantic markup, styling, and JavaScript logic.',
        lessonIds: ['web-semantic-html-css-layouts', 'web-modern-javascript-dom'],
      },
    ],
  },

  // 8. DATABASE MANAGEMENT
  {
    id: 'course-databases',
    categoryId: 'databases',
    title: 'Database Management Systems & SQL',
    shortDescription: 'Relational data modeling, writing complex SQL queries and JOINs, understanding ACID, and database normalization.',
    fullDescription: 'Data is the most valuable asset in software engineering. Learn how relational databases structure tables, enforce referential integrity with primary/foreign keys, optimize queries with indexes, and eliminate data anomalies using 1NF, 2NF, and 3NF.',
    level: 'Intermediate',
    iconName: 'Database',
    estimatedHours: 12,
    totalLessons: 2,
    learningObjectives: [
      'Design relational schemas with primary and foreign key constraints.',
      'Write SQL queries utilizing SELECT, WHERE, INNER/LEFT JOIN, and aggregate functions.',
      'Normalize relational tables step-by-step from un-normalized form into 3NF.',
    ],
    prerequisites: ['Basic logical reasoning.'],
    chapters: [
      {
        id: 'db-ch-1',
        title: 'Chapter 1: Relational Modeling & SQL',
        description: 'Relational concepts, SQL syntax, and schema normalization.',
        lessonIds: ['db-relational-model-sql-basics', 'db-normalization-1nf-2nf-3nf'],
      },
    ],
  },

  // 9. CYBERSECURITY
  {
    id: 'course-cybersecurity',
    categoryId: 'cybersecurity',
    title: 'Cybersecurity Fundamentals & Defense',
    shortDescription: 'Understand the CIA Triad, symmetric vs asymmetric encryption, SQL injection vulnerabilities, and defense strategies.',
    fullDescription: 'In an interconnected world, securing data and infrastructure is paramount. Learn core security principles (Confidentiality, Integrity, Availability), how RSA and AES encryption safeguard communication, how hackers exploit vulnerabilities like SQL Injection, and how to protect systems.',
    level: 'Beginner',
    iconName: 'ShieldCheck',
    estimatedHours: 10,
    totalLessons: 2,
    learningObjectives: [
      'Apply the CIA Triad to evaluate software and network security postures.',
      'Contrast symmetric encryption (AES) with asymmetric public-key cryptography (RSA).',
      'Demonstrate how SQL Injection occurs and write parameterized queries to prevent it.',
    ],
    prerequisites: ['Basic understanding of databases and web requests.'],
    chapters: [
      {
        id: 'sec-ch-1',
        title: 'Chapter 1: Principles & Common Threats',
        description: 'Core concepts, cryptography, and application security.',
        lessonIds: ['sec-cia-triad-cryptography', 'sec-common-vulnerabilities-sqli'],
      },
    ],
  },
];

export const LESSONS: Lesson[] = [
  // LESSON 1: JAVA JVM & ARCHITECTURE
  {
    id: 'java-intro-jvm',
    courseId: 'course-java',
    categoryId: 'programming',
    title: 'Introduction to Java, the JVM, and Bytecode',
    slug: 'intro-to-java-jvm-bytecode',
    summary: 'Discover how Java achieves "Write Once, Run Anywhere" (WORA) through the Java Virtual Machine, bytecode compilation, and the JIT compiler.',
    readTimeMinutes: 7,
    difficulty: 'Beginner',
    order: 1,
    objectives: [
      'Explain the difference between JDK, JRE, and JVM.',
      'Trace the compilation pipeline from .java source to .class bytecode.',
      'Understand how Just-In-Time (JIT) compilation boosts Java execution speed.',
    ],
    contentSections: [
      {
        heading: 'Why Java? The "Write Once, Run Anywhere" Philosophy',
        paragraphs: [
          'In traditional compiled languages like C and C++, source code is compiled directly into native machine code specific to the host operating system and CPU architecture. A program compiled for x86-64 Windows will not run on an ARM Mac without recompilation.',
          'Java introduced a revolutionary concept: instead of compiling directly to native machine code, the Java compiler (javac) compiles source code into an intermediate format called Bytecode (stored in .class files).',
          'The Java Virtual Machine (JVM) reads this bytecode and translates it into machine code for whichever operating system it is running on. As long as a device has a JVM implemented for its platform, your compiled Java bytecode runs seamlessly.',
        ],
        callout: {
          type: 'key-concept',
          title: 'The Golden Rule of Java Portability',
          message: 'Java source code is platform-independent because the Java Virtual Machine is platform-dependent. Each OS has its own JVM implementation, allowing the same bytecode to run everywhere.',
        },
      },
      {
        heading: 'The Trinity: JDK vs JRE vs JVM',
        paragraphs: [
          'Beginners often confuse the three core Java acronyms. Here is the simplest way to understand the hierarchy:',
        ],
        diagram: {
          title: 'JDK, JRE, and JVM Relationship',
          asciiArt: `
+-------------------------------------------------------------+
| JDK (Java Development Kit)                                  |
|   [javac compiler, debugger, javadoc tools, archiver]       |
|                                                             |
|   +-------------------------------------------------------+ |
|   | JRE (Java Runtime Environment)                        | |
|   |   [Standard Java Class Libraries: java.lang, java.util] |
|   |                                                       | |
|   |   +-------------------------------------------------+ | |
|   |   | JVM (Java Virtual Machine)                      | | |
|   |   |   - Class Loader                                | | |
|   |   |   - Bytecode Verifier                           | | |
|   |   |   - Execution Engine (Interpreter + JIT)        | | |
|   |   |   - Garbage Collector                           | | |
|   |   +-------------------------------------------------+ | |
|   +-------------------------------------------------------+ |
+-------------------------------------------------------------+
          `,
          caption: 'Figure 1: JDK contains development tools + JRE. JRE contains libraries + JVM. JVM executes bytecode.',
        },
        table: {
          headers: ['Component', 'Primary Purpose', 'Target User'],
          rows: [
            ['JVM', 'Executes compiled bytecode; manages memory & garbage collection', 'The Operating System'],
            ['JRE', 'Bundles JVM + standard runtime class libraries', 'End users running Java apps'],
            ['JDK', 'Bundles JRE + javac compiler, debugger, documentation tools', 'Software Developers'],
          ],
        },
      },
      {
        heading: 'Your First Java Program: Hello World',
        paragraphs: [
          'In Java, every single line of executable code must live inside a class. By convention, the public class name must exactly match the filename, including case sensitivity.',
        ],
        code: {
          language: 'java',
          filename: 'HelloWorld.java',
          code: `public class HelloWorld {
    // The main method is the entry point of every standalone Java program
    public static void main(String[] args) {
        System.out.println("Hello, Computer Science World!");
        
        int year = 2026;
        System.out.println("Welcome to CS Made Simple - " + year);
    }
}`,
          output: `Hello, Computer Science World!
Welcome to CS Made Simple - 2026`,
          explanation: 'public gives external access; static allows calling without instantiating an object; void means no return value; String[] args receives command line parameters.',
        },
      },
    ],
    keyTakeaways: [
      'Java achieves cross-platform portability by compiling to bytecode, which is executed by the JVM.',
      'JDK is for building; JRE is for running; JVM is the virtual processor executing bytecode.',
      'Every Java file contains at least one class matching the filename.',
    ],
    practiceExercises: [
      {
        question: 'What is the file extension of compiled Java bytecode files?',
        hint: 'It is generated after running javac on a .java file.',
        solution: '.class',
        explanation: 'The javac compiler reads .java files and emits intermediate bytecode inside .class files.',
      },
      {
        question: 'Why does the main method have to be declared "static"?',
        solution: 'Because the JVM must call the main method before any object of the class has been created.',
        explanation: 'Static methods belong to the class itself rather than a specific object instance. This allows the JVM to invoke HelloWorld.main() directly upon startup.',
      },
    ],
    relatedLessonIds: ['java-variables-control-flow', 'java-oop-classes-objects', 'fund-cpu-von-neumann'],
  },

  // LESSON 2: JAVA VARIABLES & CONTROL FLOW
  {
    id: 'java-variables-control-flow',
    courseId: 'course-java',
    categoryId: 'programming',
    title: 'Java Variables, Data Types, and Control Flow',
    slug: 'java-variables-data-types-control-flow',
    summary: 'Master Java primitive types, reference types, conditional branching (if/else, switch), and iterative loops (for, while).',
    readTimeMinutes: 8,
    difficulty: 'Beginner',
    order: 2,
    objectives: [
      'Distinguish between the 8 Java primitive types and reference types.',
      'Use if-else and switch statements for decision logic.',
      'Control iterations with for, enhanced-for, and while loops.',
    ],
    contentSections: [
      {
        heading: 'The 8 Primitive Types in Java',
        paragraphs: [
          'Java is a statically typed language: every variable must have a declared type before it can be used, and that type cannot change at runtime.',
          'Java divides types into two categories: Primitive types (stored directly in stack memory) and Reference types (objects stored in heap memory).',
        ],
        table: {
          headers: ['Primitive Type', 'Size (Bytes)', 'Default Value', 'Typical Range / Example'],
          rows: [
            ['byte', '1 byte (8-bit)', '0', '-128 to 127'],
            ['short', '2 bytes (16-bit)', '0', '-32,768 to 32,767'],
            ['int', '4 bytes (32-bit)', '0', '-2.14 billion to +2.14 billion (most common integer)'],
            ['long', '8 bytes (64-bit)', '0L', 'For timestamps or huge counts: 9876543210L'],
            ['float', '4 bytes', '0.0f', 'Single precision floating point: 3.14f'],
            ['double', '8 bytes', '0.0d', 'Double precision: 3.14159265359 (default for decimals)'],
            ['boolean', '1 bit (logical)', 'false', 'true or false'],
            ['char', '2 bytes (16-bit)', '\\u0000', 'Unicode character: \'A\', \'9\', \'$ \''],
          ],
        },
      },
      {
        heading: 'Control Flow: Decision Making and Iteration',
        paragraphs: [
          'Programs become useful when they can inspect state and choose different execution paths or repeat tasks automatically.',
        ],
        code: {
          language: 'java',
          filename: 'GradeCalculator.java',
          code: `public class GradeCalculator {
    public static void main(String[] args) {
        int[] scores = {85, 92, 78, 64, 99};
        int total = 0;

        // Enhanced for-each loop
        for (int score : scores) {
            total += score;
        }

        double average = (double) total / scores.length;
        System.out.println("Class Average: " + average);

        // Conditional branching
        char letterGrade;
        if (average >= 90.0) {
            letterGrade = 'A';
        } else if (average >= 80.0) {
            letterGrade = 'B';
        } else if (average >= 70.0) {
            letterGrade = 'C';
        } else {
            letterGrade = 'F';
        }

        System.out.println("Letter Grade: " + letterGrade);
    }
}`,
          output: `Class Average: 83.6
Letter Grade: B`,
          explanation: 'Demonstrates primitive arrays, enhanced for-each loops, explicit type casting from int to double, and if-else-if ladder.',
        },
      },
    ],
    keyTakeaways: [
      'Java has 8 primitive types; all other types (Strings, Arrays, Classes) are reference types.',
      'Always cast integer division to double when calculating averages to prevent truncation.',
      'Enhanced for-each loops provide clean, boundary-safe iteration over arrays.',
    ],
    practiceExercises: [
      {
        question: 'What is the result of 7 / 2 in Java when both operands are integers?',
        hint: 'Integer division discards fractional remainders.',
        solution: '3',
        explanation: 'Integer division in Java truncates towards zero. To obtain 3.5, write 7.0 / 2 or (double) 7 / 2.',
      },
    ],
    relatedLessonIds: ['java-intro-jvm', 'java-oop-classes-objects'],
  },

  // LESSON 3: JAVA OOP - CLASSES & OBJECTS
  {
    id: 'java-oop-classes-objects',
    courseId: 'course-java',
    categoryId: 'programming',
    title: 'Object-Oriented Programming: Classes & Encapsulation',
    slug: 'java-oop-classes-encapsulation',
    summary: 'Understand classes as blueprints, objects as instances, constructors for state initialization, and private fields with getters/setters for encapsulation.',
    readTimeMinutes: 10,
    difficulty: 'Intermediate',
    order: 3,
    objectives: [
      'Define classes with fields, constructors, and methods.',
      'Explain encapsulation and protect internal object state with private access.',
      'Instantiate objects using the new keyword and trace heap references.',
    ],
    contentSections: [
      {
        heading: 'What is a Class vs. an Object?',
        paragraphs: [
          'A class is a blueprint or architectural drawing. An object is the actual physical house built from that blueprint. You can construct 50 distinct houses (objects) from a single architectural drawing (class).',
          'Encapsulation is the OOP principle that bundles data (fields) and methods that operate on that data inside a class, while hiding internal representation from the outside world.',
        ],
      },
      {
        heading: 'Real-World Example: BankAccount Class',
        paragraphs: [
          'Notice how the balance field is private. External code cannot set balance = 999999 directly; it must go through deposit() or withdraw() which enforce business validation.',
        ],
        code: {
          language: 'java',
          filename: 'BankAccount.java',
          code: `public class BankAccount {
    // Encapsulated private fields
    private final String accountNumber;
    private final String accountHolder;
    private double balance;

    // Constructor to initialize state
    public BankAccount(String accountNumber, String accountHolder, double initialDeposit) {
        this.accountNumber = accountNumber;
        this.accountHolder = accountHolder;
        this.balance = Math.max(0.0, initialDeposit);
    }

    // Controlled public operations
    public void deposit(double amount) {
        if (amount <= 0) {
            System.out.println("Deposit amount must be positive.");
            return;
        }
        this.balance += amount;
        System.out.println("Deposited $" + amount + ". New Balance: $" + this.balance);
    }

    public boolean withdraw(double amount) {
        if (amount > this.balance) {
            System.out.println("Insufficient funds! Transaction declined.");
            return false;
        }
        this.balance -= amount;
        System.out.println("Withdrew $" + amount + ". Remaining Balance: $" + this.balance);
        return true;
    }

    public double getBalance() {
        return this.balance;
    }
}`,
          output: `Deposited $250.0. New Balance: $750.0
Withdrew $100.0. Remaining Balance: $650.0`,
        },
      },
    ],
    keyTakeaways: [
      'Encapsulation prevents unauthorized state modification by making fields private.',
      'Constructors establish valid initial object invariants upon creation.',
      'The "this" keyword refers to the current object instance calling the method.',
    ],
    practiceExercises: [
      {
        question: 'What access modifier ensures a field is accessible only within the class it is declared?',
        solution: 'private',
        explanation: 'private restricts visibility strictly to within the enclosing class body.',
      },
    ],
    relatedLessonIds: ['java-inheritance-polymorphism', 'java-variables-control-flow'],
  },

  // LESSON 4: JAVA INHERITANCE & POLYMORPHISM
  {
    id: 'java-inheritance-polymorphism',
    courseId: 'course-java',
    categoryId: 'programming',
    title: 'Inheritance, Interfaces, and Polymorphism in Java',
    slug: 'java-inheritance-polymorphism-interfaces',
    summary: 'Learn code reuse through inheritance (extends), contracts with interfaces (implements), and dynamic method dispatch.',
    readTimeMinutes: 9,
    difficulty: 'Intermediate',
    order: 4,
    objectives: [
      'Use the extends keyword to inherit properties and behaviors from a parent class.',
      'Override parent methods with @Override for runtime polymorphism.',
      'Define and implement interfaces for loose coupling.',
    ],
    contentSections: [
      {
        heading: 'Inheritance: The "IS-A" Relationship',
        paragraphs: [
          'Inheritance allows a new class (subclass or child) to acquire the methods and fields of an existing class (superclass or parent). This promotes code reuse and hierarchical organization.',
          'In Java, a class can extend only one superclass (single inheritance), but it can implement multiple interfaces.',
        ],
        code: {
          language: 'java',
          filename: 'VehicleHierarchy.java',
          code: `// Superclass
abstract class Vehicle {
    protected String brand;

    public Vehicle(String brand) {
        this.brand = brand;
    }

    // Abstract method: subclasses MUST implement their own version
    public abstract void startEngine();
}

// Subclass 1
class ElectricCar extends Vehicle {
    private int batteryPercent;

    public ElectricCar(String brand, int batteryPercent) {
        super(brand);
        this.batteryPercent = batteryPercent;
    }

    @Override
    public void startEngine() {
        System.out.println(brand + " silently powers on electric drive! Battery: " + batteryPercent + "%");
    }
}

// Subclass 2
class GasCar extends Vehicle {
    public GasCar(String brand) {
        super(brand);
    }

    @Override
    public void startEngine() {
        System.out.println(brand + " combustion engine rumbles to life!");
    }
}`,
          output: `Tesla silently powers on electric drive! Battery: 88%
Ford combustion engine rumbles to life!`,
        },
      },
    ],
    keyTakeaways: [
      'Polymorphism allows treating child objects as their parent type (e.g. Vehicle v = new ElectricCar()).',
      'The super() call delegates construction to the parent class.',
      'Abstract classes cannot be directly instantiated.',
    ],
    practiceExercises: [
      {
        question: 'Can a Java class extend more than one class directly?',
        solution: 'No, Java does not support multiple class inheritance (only single class inheritance).',
        explanation: 'Java avoids the "Diamond Problem" of ambiguity by allowing only single class inheritance, while allowing multiple interface implementations.',
      },
    ],
    relatedLessonIds: ['java-oop-classes-objects', 'course-dsa'],
  },

  // LESSON 5: PYTHON FUNDAMENTALS
  {
    id: 'python-fundamentals-data-types',
    courseId: 'course-python',
    categoryId: 'programming',
    title: 'Python Syntax, Variables, and Clean Code Philosophy',
    slug: 'python-syntax-variables-clean-code',
    summary: 'Understand Python dynamic typing, significant whitespace, indentation rules, and interactive problem solving.',
    readTimeMinutes: 7,
    difficulty: 'Beginner',
    order: 1,
    objectives: [
      'Understand how Python dynamically infers variable types.',
      'Master indentation-based code blocks (PEP 8 standard).',
      'Format output with modern f-strings.',
    ],
    contentSections: [
      {
        heading: 'Python: The Language of Readability',
        paragraphs: [
          'Python was designed by Guido van Rossum with the philosophy that code is read far more often than it is written. Unlike Java or C, Python uses indentation (4 spaces) rather than curly braces { } to define blocks of code.',
          'Python is dynamically typed: you do not declare variable types; the interpreter binds types to objects at runtime.',
        ],
        code: {
          language: 'python',
          filename: 'intro.py',
          code: `# Dynamic typing in Python
student_name = "Alex"
exam_score = 94
is_passing = True

# Python 3.6+ f-strings for elegant formatting
message = f"Student {student_name} scored {exam_score}% (Passed: {is_passing})"
print(message)

# List Comprehension: concise data transformation
temperatures_c = [0, 15, 22, 30, 38]
temperatures_f = [(c * 9/5) + 32 for c in temperatures_c]
print(f"Fahrenheit equivalents: {temperatures_f}")`,
          output: `Student Alex scored 94% (Passed: True)
Fahrenheit equivalents: [32.0, 59.0, 71.6, 86.0, 100.4]`,
        },
      },
    ],
    keyTakeaways: [
      'Indentation in Python is syntactic, not optional formatting.',
      'F-strings (f"...") offer clean string interpolation.',
      'List comprehensions replace verbose loops with readable expressions.',
    ],
    practiceExercises: [
      {
        question: 'How do you define a comment in Python?',
        solution: 'Using the hash symbol (#)',
        explanation: 'Everything following a # on a line is ignored by the Python interpreter.',
      },
    ],
    relatedLessonIds: ['python-data-structures-functions', 'java-variables-control-flow'],
  },

  // LESSON 6: PYTHON DATA STRUCTURES & FUNCTIONS
  {
    id: 'python-data-structures-functions',
    courseId: 'course-python',
    categoryId: 'programming',
    title: 'Python Dictionaries, Lists, and Modular Functions',
    slug: 'python-dictionaries-lists-functions',
    summary: 'Master Python lists, tuples, sets, hashmap dictionaries, and writing reusable functions with default arguments.',
    readTimeMinutes: 8,
    difficulty: 'Beginner',
    order: 2,
    objectives: [
      'Choose between Lists (mutable sequence), Tuples (immutable sequence), Sets (unique), and Dicts (key-value).',
      'Write modular functions with default arguments and docstrings.',
    ],
    contentSections: [
      {
        heading: 'Python Core Data Structures Comparison',
        paragraphs: [
          'Writing efficient Python requires picking the right data container for the problem:',
        ],
        table: {
          headers: ['Structure', 'Syntax Example', 'Ordered?', 'Mutable?', 'Allows Duplicates?', 'Average Lookup Time'],
          rows: [
            ['List', '[1, 2, 3]', 'Yes', 'Yes', 'Yes', 'O(n) search'],
            ['Tuple', '(10, 20)', 'Yes', 'No', 'Yes', 'O(n) search'],
            ['Set', '{1, 2, 3}', 'No', 'Yes', 'No', 'O(1) average hash check'],
            ['Dictionary', '{"id": 101}', 'Yes (Python 3.7+)', 'Yes', 'Keys: No, Values: Yes', 'O(1) key lookup'],
          ],
        },
      },
      {
        heading: 'Practical Example: Word Frequency Counter',
        paragraphs: [
          'Dictionaries excel at counting occurrences and mapping keys to values.',
        ],
        code: {
          language: 'python',
          filename: 'frequency_counter.py',
          code: `def count_words(text: str) -> dict:
    """Returns a dictionary mapping words to their frequency."""
    words = text.lower().split()
    counts = {}
    for word in words:
        counts[word] = counts.get(word, 0) + 1
    return counts

sample = "Computer science is science applied to computing"
result = count_words(sample)
for word, freq in sorted(result.items(), key=lambda item: item[1], reverse=True):
    print(f"{word}: {freq}")`,
          output: `science: 2
computer: 1
is: 1
applied: 1
to: 1
computing: 1`,
        },
      },
    ],
    keyTakeaways: [
      'Use dictionaries for instant O(1) key-value access.',
      'Tuples are immutable; use them for fixed records that should not be altered.',
      'Sets automatically eliminate duplicate values in O(n) construction time.',
    ],
    practiceExercises: [
      {
        question: 'Which Python structure is immutable: a List or a Tuple?',
        solution: 'A Tuple',
        explanation: 'Once created, elements in a tuple cannot be reassigned, added, or removed.',
      },
    ],
    relatedLessonIds: ['python-fundamentals-data-types', 'dsa-arrays-linked-lists'],
  },

  // LESSON 7: BIG-O COMPLEXITY ANALYSIS
  {
    id: 'dsa-big-o-analysis',
    courseId: 'course-dsa',
    categoryId: 'programming',
    title: 'Big-O Notation & Algorithm Complexity Analysis',
    slug: 'big-o-notation-algorithm-complexity',
    summary: 'Demystify algorithm efficiency. Learn how to calculate worst-case time complexity (O(1), O(log n), O(n), O(n log n), O(n^2)) without complex mathematics.',
    readTimeMinutes: 10,
    difficulty: 'Intermediate',
    order: 1,
    objectives: [
      'Define Big-O, Big-Omega, and Big-Theta notations.',
      'Identify common complexity orders from code loops.',
      'Distinguish time complexity from auxiliary space complexity.',
    ],
    contentSections: [
      {
        heading: 'Why Does Efficiency Matter?',
        paragraphs: [
          'If your program handles 10 items, almost any algorithm finishes in a fraction of a millisecond. But when your user base grows to 1,000,000 items, an O(n^2) algorithm requires 1,000,000,000,000 operations (hours), while an O(n log n) algorithm requires only ~20,000,000 operations (a split second).',
          'Big-O notation describes the upper bound of how an algorithm\'s running time or memory usage scales as input size (n) approaches infinity.',
        ],
        table: {
          headers: ['Big-O Notation', 'Common Name', 'Operations for n = 1,000,000', 'Typical Algorithm Example'],
          rows: [
            ['O(1)', 'Constant Time', '1 operation', 'Array index access, hash map key lookup'],
            ['O(log n)', 'Logarithmic Time', '~20 operations', 'Binary search in sorted array'],
            ['O(n)', 'Linear Time', '1,000,000 operations', 'Single loop through an array'],
            ['O(n log n)', 'Linearithmic Time', '~20,000,000 operations', 'Merge Sort, Quick Sort (average)'],
            ['O(n^2)', 'Quadratic Time', '1,000,000,000,000 ops', 'Nested loops, Bubble Sort'],
            ['O(2^n)', 'Exponential Time', 'Practically infinite', 'Naive recursive Fibonacci'],
          ],
        },
      },
    ],
    keyTakeaways: [
      'Big-O ignores constant coefficients (O(2n) simplifies to O(n)).',
      'Always focus on the dominant term as n grows very large.',
      'Binary search cuts the problem space in half each step, achieving O(log n).',
    ],
    practiceExercises: [
      {
        question: 'What is the time complexity of accessing an array element by its index: arr[42]?',
        solution: 'O(1) constant time',
        explanation: 'Because array elements are stored in contiguous memory, the memory address is calculated instantly via: baseAddress + (index * elementSize).',
      },
    ],
    relatedLessonIds: ['dsa-arrays-linked-lists', 'fund-cpu-von-neumann'],
  },

  // LESSON 8: ARRAYS & LINKED LISTS
  {
    id: 'dsa-arrays-linked-lists',
    courseId: 'course-dsa',
    categoryId: 'programming',
    title: 'Arrays vs. Linked Lists: Memory & Tradeoffs',
    slug: 'arrays-vs-linked-lists-memory-tradeoffs',
    summary: 'Compare contiguous array memory with pointer-linked nodes. Understand insertions, deletions, and cache locality.',
    readTimeMinutes: 9,
    difficulty: 'Intermediate',
    order: 2,
    objectives: [
      'Contrast contiguous array memory allocation with heap-allocated linked list nodes.',
      'Calculate time complexities for insertions and deletions at head, tail, and middle.',
      'Understand cache locality and why arrays often outperform linked lists in practice.',
    ],
    contentSections: [
      {
        heading: 'Contiguous vs. Node-Based Memory',
        paragraphs: [
          'An array allocates a single continuous block of RAM. This provides instantaneous O(1) random access by index, but resizing requires allocating a new block and copying all elements.',
          'A linked list allocates individual nodes anywhere in heap memory. Each node holds its data payload plus a pointer (reference) to the next node in the chain.',
        ],
        diagram: {
          title: 'Singly Linked List Node Structure',
          asciiArt: `
  [ Head ]
     |
     v
+----------+      +----------+      +----------+
| Data: 10 |  --> | Data: 20 |  --> | Data: 30 |  --> NULL
| Next: *  |      | Next: *  |      | Next: *  |
+----------+      +----------+      +----------+
          `,
          caption: 'Figure: Each node points to the subsequent node; the final node points to NULL.',
        },
      },
    ],
    keyTakeaways: [
      'Arrays give O(1) random access but O(n) insertions in the middle.',
      'Linked lists give O(1) insertion at the head (when you hold a head pointer) but O(n) access by index.',
      'Modern CPU caches heavily favor arrays due to spatial locality.',
    ],
    practiceExercises: [
      {
        question: 'What is the time complexity to search for an unsorted item in a Singly Linked List?',
        solution: 'O(n) linear time',
        explanation: 'You must start at the head pointer and traverse node-by-node until the element is found or NULL is reached.',
      },
    ],
    relatedLessonIds: ['dsa-big-o-analysis', 'java-oop-classes-objects'],
  },

  // LESSON 9: OSI 7-LAYER MODEL (NETWORKING)
  {
    id: 'net-osi-7-layer-model',
    courseId: 'course-networking',
    categoryId: 'networking',
    title: 'The OSI 7-Layer Model: End-to-End Demystified',
    slug: 'osi-7-layer-model-networking',
    summary: 'Master all 7 layers of the Open Systems Interconnection model, their protocol data units (PDUs), protocols, and encapsulation process.',
    readTimeMinutes: 12,
    difficulty: 'Beginner',
    order: 1,
    objectives: [
      'Recite all 7 OSI layers from Physical up to Application in correct order.',
      'Identify the Protocol Data Unit (PDU) at each layer (Bits, Frames, Packets, Segments, Data).',
      'Trace packet encapsulation and decapsulation as data moves across nodes.',
    ],
    visualizer: {
      type: 'osi-model',
      title: 'Interactive OSI Layer Explorer',
      caption: 'Click any layer below to explore its role, protocols, PDU format, and hardware devices.',
    },
    contentSections: [
      {
        heading: 'Why Do We Need a Layered Model?',
        paragraphs: [
          'Before international networking standards, proprietary computer networks from IBM, DEC, and Xerox could not communicate with each other. In 1984, the International Organization for Standardization (ISO) published the OSI (Open Systems Interconnection) reference model.',
          'The fundamental philosophy is abstraction: each layer provides services to the layer above it, while remaining completely agnostic of how that layer works. For example, your web browser (Application Layer) does not need to care whether your data travels over Wi-Fi, Ethernet copper, or undersea fiber optics (Physical Layer).',
        ],
        callout: {
          type: 'tip',
          title: 'Memory Mnemonic for the 7 Layers',
          message: 'Top-down (Layer 7 to 1): "All People Seem To Need Data Processing" (Application, Presentation, Session, Transport, Network, Data Link, Physical). Bottom-up (1 to 7): "Please Do Not Throw Sausage Pizza Away".',
        },
      },
      {
        heading: 'The 7 Layers at a Glance',
        paragraphs: [
          'Study the table below carefully; this is one of the most frequently asked subjects in university exams and technical interviews:',
        ],
        table: {
          headers: ['Layer #', 'Layer Name', 'PDU Name', 'Core Responsibility', 'Key Protocols / Hardware'],
          rows: [
            ['7', 'Application', 'Data', 'Network services directly exposed to software applications', 'HTTP, HTTPS, DNS, DHCP, SSH, SMTP'],
            ['6', 'Presentation', 'Data', 'Data representation, character encoding, encryption, compression', 'TLS/SSL, JSON, XML, JPEG, ASCII'],
            ['5', 'Session', 'Data', 'Manages dialogs, maintains sessions, authorization checkpoints', 'RPC, NetBIOS, SIP, Sockets'],
            ['4', 'Transport', 'Segment (TCP) / Datagram (UDP)', 'End-to-end transmission, flow control, port numbers, reliability', 'TCP, UDP, Ports (80, 443, 22)'],
            ['3', 'Network', 'Packet', 'Logical addressing (IP addresses), routing path determination', 'IPv4, IPv6, ICMP, Routers'],
            ['2', 'Data Link', 'Frame', 'Physical node-to-node delivery, MAC addressing, error detection (CRC)', 'Ethernet, Wi-Fi 802.11, Switches, MAC'],
            ['1', 'Physical', 'Bits (0s and 1s)', 'Electrical, optical, or radio transmission over physical media', 'CAT6 cables, Fiber optics, Hubs, Modems'],
          ],
        },
      },
      {
        heading: 'Data Encapsulation and Decapsulation',
        paragraphs: [
          'When you send a message, it begins at Layer 7 and travels down to Layer 1. At each layer, that layer wraps the payload with its own control header (and trailer at Layer 2). This is called Encapsulation.',
          'When the destination receives the electrical bitstream at Layer 1, it reads each header, strips it away, and passes the payload upward. This reverse process is called Decapsulation.',
        ],
      },
    ],
    keyTakeaways: [
      'Encapsulation adds headers moving down (7 to 1); Decapsulation removes headers moving up (1 to 7).',
      'Routers operate primarily at Layer 3 (Network); Switches operate at Layer 2 (Data Link).',
      'Layer 4 uses Port Numbers; Layer 3 uses IP Addresses; Layer 2 uses MAC Addresses.',
    ],
    practiceExercises: [
      {
        question: 'Which OSI layer is responsible for routing packets between different networks using logical IP addresses?',
        solution: 'Layer 3: Network Layer',
        explanation: 'The Network layer handles logical addressing (IPv4/IPv6) and chooses optimal paths across routers.',
      },
      {
        question: 'What is the Protocol Data Unit (PDU) at Layer 4 when using TCP?',
        solution: 'Segment',
        explanation: 'Layer 4 encapsulates data into Segments (for TCP) or Datagrams (for UDP).',
      },
    ],
    relatedLessonIds: ['net-tcp-vs-udp', 'net-ip-addressing-subnetting', 'course-os'],
  },

  // LESSON 10: TCP VS UDP
  {
    id: 'net-tcp-vs-udp',
    courseId: 'course-networking',
    categoryId: 'networking',
    title: 'TCP vs. UDP: Transport Layer Protocol Showdown',
    slug: 'tcp-vs-udp-transport-layer',
    summary: 'Compare the connection-oriented reliability of TCP (3-way handshake, retransmission, flow control) with the low-latency speed of UDP.',
    readTimeMinutes: 8,
    difficulty: 'Beginner',
    order: 2,
    objectives: [
      'Diagram the TCP 3-Way Handshake (SYN, SYN-ACK, ACK).',
      'Explain how TCP guarantees reliable in-order delivery.',
      'Identify appropriate use cases for UDP (DNS, VoIP, gaming, live streaming).',
    ],
    contentSections: [
      {
        heading: 'Reliability vs. Speed: The Transport Dilemma',
        paragraphs: [
          'At Layer 4 of the OSI model, two protocols dominate the internet: TCP (Transmission Control Protocol) and UDP (User Datagram Protocol).',
          'TCP prioritizes reliability: every packet is numbered, acknowledged, and retransmitted if lost. UDP prioritizes speed and minimal overhead: packets are fired without establishing a handshake or verifying receipt.',
        ],
        diagram: {
          title: 'TCP 3-Way Handshake Sequence',
          asciiArt: `
Client                                            Server
  |                                                  |
  | -------- 1. SYN (seq = 100) -------------------> |  (Client wants to connect)
  |                                                  |
  | <------- 2. SYN-ACK (seq = 300, ack = 101) ----- |  (Server agrees & acknowledges)
  |                                                  |
  | -------- 3. ACK (ack = 301) -------------------> |  (Connection ESTABLISHED)
  |                                                  |
  v                                                  v
          `,
          caption: 'Figure: SYN (Synchronize), SYN-ACK (Synchronize-Acknowledge), ACK (Acknowledge).',
        },
      },
    ],
    keyTakeaways: [
      'TCP establishes a connection via the 3-Way Handshake before sending payload data.',
      'TCP guarantees in-order delivery and congestion control; UDP has zero retransmissions.',
      'Web browsing (HTTP/HTTPS) and file transfers use TCP; online multiplayer games and DNS lookups use UDP.',
    ],
    practiceExercises: [
      {
        question: 'Why do online multiplayer first-person shooter games use UDP instead of TCP for player position updates?',
        solution: 'Because receiving delayed, retransmitted player coordinates is useless in real-time action; low latency is more critical than 100% packet delivery.',
        explanation: 'If a packet containing your position 50 milliseconds ago is lost, waiting for a retransmission causes stutter. The client only cares about the very latest frame.',
      },
    ],
    relatedLessonIds: ['net-osi-7-layer-model', 'net-ip-addressing-subnetting'],
  },

  // LESSON 11: IP ADDRESSING & SUBNETTING
  {
    id: 'net-ip-addressing-subnetting',
    courseId: 'course-networking',
    categoryId: 'networking',
    title: 'IPv4 Addressing, CIDR Notation, and Subnetting',
    slug: 'ipv4-addressing-cidr-subnetting',
    summary: 'Master IPv4 structure, 32-bit dotted-decimal notation, network vs host portions, subnet masks, and fast CIDR math.',
    readTimeMinutes: 11,
    difficulty: 'Intermediate',
    order: 3,
    objectives: [
      'Deconstruct an IPv4 address into its 4 octets (32 bits).',
      'Calculate network address, broadcast address, and usable host count for a given CIDR prefix.',
      'Identify private IP ranges designated by RFC 1918.',
    ],
    contentSections: [
      {
        heading: 'Anatomy of an IPv4 Address',
        paragraphs: [
          'An IPv4 address consists of 32 bits divided into 4 octets (8 bits each), separated by dots (e.g., 192.168.1.1). Each octet ranges from 0 to 255 (2^8 = 256 possible values).',
          'Every IP address contains two parts: the Network ID (identifies which network the device belongs to) and the Host ID (identifies the specific device within that network). The Subnet Mask determines where the boundary between network and host lies.',
        ],
        code: {
          language: 'text',
          filename: 'subnet_breakdown.txt',
          code: `IP Address:    192.168.1.50
Subnet Mask:   255.255.255.0  (/24 in CIDR)

Binary IP:     11000000 . 10101000 . 00000001 . 00110010
Binary Mask:   11111111 . 11111111 . 11111111 . 00000000
               |--------- 24 Network Bits ---|   8 Host Bits

Network Address:   192.168.1.0   (All host bits = 0)
First Usable Host: 192.168.1.1
Last Usable Host:  192.168.1.254
Broadcast Address: 192.168.1.255 (All host bits = 1)
Total Usable Hosts = 2^8 - 2 = 254 hosts`,
          explanation: 'Subtract 2 from 2^h because the all-zeros host address is reserved for the Network ID and the all-ones address is reserved for Broadcast.',
        },
      },
    ],
    keyTakeaways: [
      'IPv4 is 32 bits; IPv6 is 128 bits.',
      'Formula for usable hosts: 2^h - 2, where h is the number of host bits.',
      'Private ranges: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.',
    ],
    practiceExercises: [
      {
        question: 'How many usable host IP addresses are available in a /26 subnet?',
        hint: 'A /26 subnet has 32 - 26 = 6 host bits.',
        solution: '62 usable hosts (2^6 - 2 = 64 - 2 = 62).',
        explanation: 'With 6 host bits, 2^6 = 64 combinations. Subtract 2 (network and broadcast) to get 62 usable addresses.',
      },
    ],
    relatedLessonIds: ['net-osi-7-layer-model', 'fund-binary-hex-number-systems'],
  },

  // LESSON 12: OS PROCESS LIFECYCLE
  {
    id: 'os-process-lifecycle-states',
    courseId: 'course-os',
    categoryId: 'operating-systems',
    title: 'Operating System Processes & Lifecycle States',
    slug: 'os-processes-pcb-lifecycle-states',
    summary: 'Understand what a process is, how the OS maintains state in the Process Control Block (PCB), and the 5-state process lifecycle.',
    readTimeMinutes: 9,
    difficulty: 'Intermediate',
    order: 1,
    objectives: [
      'Define a process as a program in execution and inspect its memory layout.',
      'List the 5 primary process lifecycle states: New, Ready, Running, Waiting, Terminated.',
      'Explain the contents of a Process Control Block (PCB) and context switching.',
    ],
    contentSections: [
      {
        heading: 'Program vs. Process',
        paragraphs: [
          'A program is a passive entity—an executable file sitting dormant on your hard drive (like /usr/bin/python or chrome.exe).',
          'A process is an active entity—a program loaded into memory and currently executing instructions, with its own program counter, stack pointer, registers, and allocated memory segments (Text, Data, Heap, Stack).',
        ],
        diagram: {
          title: '5-State Process Model',
          asciiArt: `
      [ NEW ]
         |
         v (admitted)
    +--------+   scheduler dispatch   +---------+
    | READY  | ---------------------> | RUNNING |
    +--------+                        +---------+
      ^    ^                               |   |
      |    |       I/O event occurs        |   | (exit)
      |    +-------------------------------+   v
      |            interrupt / timeout       [ TERMINATED ]
      |
      |        I/O or event completes
    +---------+
    | WAITING | <---------------------+
    +---------+   wait for I/O event
          `,
          caption: 'Figure: Standard 5-State lifecycle managed by the OS process scheduler.',
        },
      },
    ],
    keyTakeaways: [
      'Processes have 5 standard states: New, Ready, Running, Waiting (Blocked), and Terminated.',
      'The PCB stores PID, Program Counter, CPU registers, memory limits, and open file lists.',
      'Context switching saves the current process state into its PCB and restores another, incurring CPU overhead.',
    ],
    practiceExercises: [
      {
        question: 'When a running process requests data from a slow hard drive, which state does the OS move it to?',
        solution: 'Waiting (or Blocked) state',
        explanation: 'Because I/O is millions of times slower than the CPU, the OS moves the process to Waiting so other Ready processes can use the processor.',
      },
    ],
    relatedLessonIds: ['os-cpu-scheduling-algorithms', 'os-virtual-memory-paging'],
  },

  // LESSON 13: CPU SCHEDULING ALGORITHMS
  {
    id: 'os-cpu-scheduling-algorithms',
    courseId: 'course-os',
    categoryId: 'operating-systems',
    title: 'CPU Scheduling Algorithms: FCFS, SJF, and Round Robin',
    slug: 'cpu-scheduling-algorithms-fcfs-sjf-round-robin',
    summary: 'Compare scheduling strategies. Learn how the OS picks which Ready process runs next using FCFS, Shortest Job First, and Round Robin with time quantum.',
    readTimeMinutes: 11,
    difficulty: 'Intermediate',
    order: 2,
    objectives: [
      'Calculate turnaround time and waiting time from Gantt charts.',
      'Identify the Convoy Effect in First-Come, First-Served (FCFS).',
      'Explain how Round Robin balances responsiveness using time quantum slicing.',
    ],
    visualizer: {
      type: 'cpu-scheduler',
      title: 'Interactive CPU Scheduler Simulator',
      caption: 'Add processes, pick an algorithm (FCFS, SJF, Round Robin), and watch the Gantt chart and average waiting times calculate live.',
    },
    contentSections: [
      {
        heading: 'Why CPU Scheduling Matters',
        paragraphs: [
          'In a multitasking operating system, multiple processes compete for CPU time. The CPU Scheduler determines which ready process gets allocated CPU execution cycles.',
          'Key metrics to evaluate schedulers: CPU Utilization (keep CPU busy), Throughput (processes completed per unit time), Turnaround Time (completion time - arrival time), and Waiting Time (total time spent in Ready queue).',
        ],
        table: {
          headers: ['Algorithm', 'Preemptive?', 'Advantage', 'Disadvantage / Pitfall'],
          rows: [
            ['FCFS (First-Come, First-Served)', 'Non-preemptive', 'Simple, fair queue order', 'Convoy Effect (short jobs stuck behind long jobs)'],
            ['SJF (Shortest Job First)', 'Both (SRTF is preemptive)', 'Optimal minimum average waiting time', 'Impossible to know future burst times exactly; Starvation'],
            ['Round Robin (RR)', 'Preemptive', 'Excellent response time for interactive systems', 'High context-switching overhead if quantum is too small'],
            ['Priority Scheduling', 'Both', 'Critical tasks get prioritized', 'Low priority tasks may starve forever without aging'],
          ],
        },
      },
    ],
    keyTakeaways: [
      'Turnaround Time = Completion Time - Arrival Time.',
      'Waiting Time = Turnaround Time - Burst Time.',
      'Round Robin prevents starvation by enforcing a fixed time slice (quantum).',
    ],
    practiceExercises: [
      {
        question: 'What is the "Convoy Effect" in CPU scheduling?',
        solution: 'When a long CPU-intensive process occupies the CPU, causing multiple short I/O-bound processes to wait helplessly in the Ready queue.',
        explanation: 'FCFS suffers heavily from the Convoy Effect, drastically increasing average waiting time.',
      },
    ],
    relatedLessonIds: ['os-process-lifecycle-states', 'os-virtual-memory-paging'],
  },

  // LESSON 14: VIRTUAL MEMORY & PAGING
  {
    id: 'os-virtual-memory-paging',
    courseId: 'course-os',
    categoryId: 'operating-systems',
    title: 'Virtual Memory, Paging, and Page Faults',
    slug: 'virtual-memory-paging-page-faults',
    summary: 'Understand how the Memory Management Unit (MMU) translates virtual addresses to physical RAM, page tables, TLB caching, and page replacements.',
    readTimeMinutes: 10,
    difficulty: 'Intermediate',
    order: 3,
    objectives: [
      'Explain the purpose of Virtual Memory (isolation, security, overcommit).',
      'Describe how pages in virtual memory map to frames in physical RAM via Page Tables.',
      'Trace what happens during a Page Fault interrupt.',
    ],
    contentSections: [
      {
        heading: 'The Magic of Virtual Memory',
        paragraphs: [
          'Without virtual memory, programs would access physical RAM addresses directly. If program A wrote to address 0x0040, it could overwrite program B\'s memory or crash the operating system kernel.',
          'Virtual memory gives every process the illusion that it owns a vast, contiguous address space (e.g. 128 Terabytes in 64-bit systems), completely isolated from other processes.',
          'The hardware Memory Management Unit (MMU) translates every virtual address into a physical RAM address using lookup tables called Page Tables.',
        ],
      },
    ],
    keyTakeaways: [
      'Virtual memory provides memory protection, isolation, and allows running programs larger than physical RAM.',
      'Virtual addresses are divided into fixed-size Pages (typically 4 KB); physical RAM is divided into Frames.',
      'A page fault triggers an OS interrupt to fetch missing data from disk into RAM.',
    ],
    practiceExercises: [
      {
        question: 'What hardware component performs virtual-to-physical address translation at CPU speeds?',
        solution: 'The MMU (Memory Management Unit)',
        explanation: 'The MMU, often assisted by the Translation Lookaside Buffer (TLB) cache, handles address translation.',
      },
    ],
    relatedLessonIds: ['os-process-lifecycle-states', 'fund-cpu-von-neumann'],
  },

  // LESSON 15: CPU ARCHITECTURE & VON NEUMANN
  {
    id: 'fund-cpu-von-neumann',
    courseId: 'course-fundamentals',
    categoryId: 'fundamentals',
    title: 'Von Neumann Architecture & The Fetch-Decode-Execute Cycle',
    slug: 'von-neumann-architecture-cpu-cycle',
    summary: 'Explore the fundamental architecture of modern computers: Control Unit, ALU, Registers, System Bus, and the instruction execution cycle.',
    readTimeMinutes: 8,
    difficulty: 'Beginner',
    order: 1,
    objectives: [
      'Identify the components of the Von Neumann model (CU, ALU, Memory, I/O).',
      'Walk step-by-step through the Fetch-Decode-Execute instruction cycle.',
      'Define the Von Neumann Bottleneck.',
    ],
    contentSections: [
      {
        heading: 'The Von Neumann Stored-Program Concept',
        paragraphs: [
          'Proposed by mathematician John von Neumann in 1945, modern general-purpose computers store both program instructions and program data in the same shared memory.',
          'The CPU contains three key subsystems: the Arithmetic Logic Unit (ALU) which computes additions and logical operations, the Control Unit (CU) which directs signal flow, and high-speed Registers (Program Counter, Memory Address Register, Accumulator).',
        ],
        diagram: {
          title: 'The Fetch-Decode-Execute Cycle',
          asciiArt: `
[ 1. FETCH ]  --> Program Counter points to next instruction in RAM.
                  Instruction is copied into Instruction Register (IR).
      |
      v
[ 2. DECODE ] --> Control Unit decodes the opcode (e.g., ADD, JUMP, LOAD).
      |
      v
[ 3. EXECUTE ] -> ALU performs the math/logic, or registers update state.
      |
      v (Repeat billions of times per second!)
          `,
          caption: 'Figure: The basic operational loop of a modern microprocessor.',
        },
      },
    ],
    keyTakeaways: [
      'Von Neumann machines store instructions and data in the same unified memory space.',
      'The CPU cycle repeats: Fetch instruction, Decode opcode, Execute operation.',
      'The Von Neumann Bottleneck refers to throughput limits between CPU speed and memory bus bandwidth.',
    ],
    practiceExercises: [
      {
        question: 'Which CPU register holds the memory address of the next instruction waiting to be executed?',
        solution: 'The Program Counter (PC)',
        explanation: 'The Program Counter keeps track of execution flow and automatically increments after each fetch.',
      },
    ],
    relatedLessonIds: ['fund-binary-hex-number-systems', 'os-cpu-scheduling-algorithms'],
  },

  // LESSON 16: BINARY & HEXADECIMAL NUMBER SYSTEMS
  {
    id: 'fund-binary-hex-number-systems',
    courseId: 'course-fundamentals',
    categoryId: 'fundamentals',
    title: 'Binary, Decimal, and Hexadecimal Number Systems',
    slug: 'binary-hexadecimal-decimal-number-systems',
    summary: 'Master base-2, base-10, and base-16 conversions. Understand why computers use binary switches and why developers use hex shorthand.',
    readTimeMinutes: 9,
    difficulty: 'Beginner',
    order: 2,
    objectives: [
      'Convert numbers effortlessly between Binary (Base 2), Decimal (Base 10), and Hexadecimal (Base 16).',
      'Group 4 binary bits (nibble) into a single hexadecimal character.',
      'Understand 2\'s complement representation for negative integers.',
    ],
    visualizer: {
      type: 'binary-converter',
      title: 'Interactive Binary & Hexadecimal Bit Converter',
      caption: 'Flip the 8 interactive bit switches or type a number to see live binary, decimal, hex, and ASCII conversions.',
    },
    contentSections: [
      {
        heading: 'Why Binary? The Physical Switch',
        paragraphs: [
          'Computers do not think in words or numbers; they are electrical circuits made of microscopic transistors. A transistor is essentially an ultra-fast on/off switch: Voltage High represents 1, Voltage Low represents 0.',
          'Because reading binary (e.g. 1101111010101101) is tedious and error-prone for human engineers, we group bits into clusters of 4 (a nibble) and represent them using Hexadecimal (Base 16).',
        ],
        table: {
          headers: ['Decimal (Base 10)', 'Binary (4 Bits)', 'Hexadecimal (Base 16)'],
          rows: [
            ['0 to 9', '0000 to 1001', '0 to 9'],
            ['10', '1010', 'A'],
            ['11', '1011', 'B'],
            ['12', '1100', 'C'],
            ['13', '1101', 'D'],
            ['14', '1110', 'E'],
            ['15', '1111', 'F'],
          ],
        },
      },
    ],
    keyTakeaways: [
      'Every hexadecimal character represents exactly 4 binary bits (1 nibble). Two hex digits represent 1 byte (8 bits).',
      'The value of a binary digit at position n is bit * 2^n.',
      'Hex prefix 0x is standard notation in programming (e.g. 0xFF = 255).',
    ],
    practiceExercises: [
      {
        question: 'What is the hexadecimal representation of the 8-bit binary number 1111 1111?',
        solution: '0xFF',
        explanation: '1111 in binary is 15 in decimal, which is F in hex. Hence 1111 1111 = FF (which equals 255).',
      },
      {
        question: 'Convert binary 0000 1101 to decimal.',
        solution: '13',
        explanation: '8 + 4 + 0 + 1 = 13.',
      },
    ],
    relatedLessonIds: ['fund-cpu-von-neumann', 'net-ip-addressing-subnetting'],
  },

  // LESSON 17: SEMANTIC HTML & CSS LAYOUTS
  {
    id: 'web-semantic-html-css-layouts',
    courseId: 'course-web-dev',
    categoryId: 'web-dev',
    title: 'Semantic HTML5, CSS Flexbox, and Modern Grid Systems',
    slug: 'semantic-html5-css-flexbox-grid',
    summary: 'Build clean, accessible web document structures using semantic HTML5 tags and master modern 1D (Flexbox) and 2D (Grid) responsive layouts.',
    readTimeMinutes: 8,
    difficulty: 'Beginner',
    order: 1,
    objectives: [
      'Use semantic elements (<header>, <nav>, <main>, <article>, <section>, <aside>, <footer>) instead of generic <div> tags.',
      'Master Flexbox alignment along the main and cross axes.',
      'Create 2-dimensional layouts with CSS Grid template columns.',
    ],
    contentSections: [
      {
        heading: 'Why Semantic Markup Matters',
        paragraphs: [
          'Using semantic HTML tags gives your document meaning. Screen readers for visually impaired users rely on landmarks to navigate, and search engine crawlers (Google, Bing) use semantic tags to rank authoritative content.',
        ],
        code: {
          language: 'html',
          filename: 'semantic-page.html',
          code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Semantic Layout</title>
</head>
<body>
  <header>
    <h1>CS Made Simple</h1>
    <nav aria-label="Main Navigation">
      <a href="/courses">Courses</a>
      <a href="/quizzes">Quizzes</a>
    </nav>
  </header>

  <main>
    <article>
      <h2>Semantic Web Architecture</h2>
      <p>Semantic tags improve accessibility and SEO automatically.</p>
    </article>
    <aside>
      <h3>Related Topics</h3>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 CS Made Simple</p>
  </footer>
</body>
</html>`,
        },
      },
    ],
    keyTakeaways: [
      'Semantic tags communicate document meaning to both browsers and assistive technology.',
      'Flexbox is built for 1-dimensional layouts (rows or columns).',
      'CSS Grid is built for 2-dimensional layouts (rows and columns simultaneously).',
    ],
    practiceExercises: [
      {
        question: 'Which CSS layout model is best for aligning items along a single axis (either horizontally or vertically)?',
        solution: 'Flexbox (display: flex)',
        explanation: 'Flexbox was specifically engineered for 1D distributions, while Grid handles complex 2D placements.',
      },
    ],
    relatedLessonIds: ['web-modern-javascript-dom'],
  },

  // LESSON 18: MODERN JS & DOM
  {
    id: 'web-modern-javascript-dom',
    courseId: 'course-web-dev',
    categoryId: 'web-dev',
    title: 'Modern JavaScript: DOM Manipulation & Async/Await',
    slug: 'modern-javascript-dom-async-await',
    summary: 'Bring web pages to life. Query and manipulate the Document Object Model, listen to user events, and consume REST APIs using promises.',
    readTimeMinutes: 9,
    difficulty: 'Beginner',
    order: 2,
    objectives: [
      'Select and modify DOM elements using querySelector and classList.',
      'Handle user interaction events without blocking the main execution thread.',
      'Fetch asynchronous JSON data with async/await and try/catch.',
    ],
    contentSections: [
      {
        heading: 'The Single-Threaded Event Loop',
        paragraphs: [
          'JavaScript runs on a single main thread with an event loop. Long operations (like downloading a file or fetching an API response) must not freeze the UI. Asynchronous programming ensures the page stays fluid while background network requests resolve.',
        ],
        code: {
          language: 'javascript',
          filename: 'fetch-data.js',
          code: `// Fetching data asynchronously with modern async/await
async function loadCourseData(courseId) {
  try {
    const response = await fetch(\`/api/courses/\${courseId}\`);
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    const course = await response.json();
    
    // Update the DOM
    const titleElement = document.querySelector('#course-title');
    titleElement.textContent = course.title;
    titleElement.classList.add('text-blue-600');
  } catch (error) {
    console.error('Failed to load course:', error);
  }
}`,
        },
      },
    ],
    keyTakeaways: [
      'The DOM is an in-memory tree representation of the HTML document.',
      'Always use const and let instead of var.',
      'async/await is syntactic sugar over Promises, making asynchronous code read like synchronous logic.',
    ],
    practiceExercises: [
      {
        question: 'What method is used to attach a click handler to a DOM button element?',
        solution: 'button.addEventListener("click", callbackFunction)',
        explanation: 'addEventListener registers an event listener callback without overriding existing handlers.',
      },
    ],
    relatedLessonIds: ['web-semantic-html-css-layouts'],
  },

  // LESSON 19: RELATIONAL MODEL & SQL BASICS
  {
    id: 'db-relational-model-sql-basics',
    courseId: 'course-databases',
    categoryId: 'databases',
    title: 'Relational Database Concepts & Core SQL Queries',
    slug: 'relational-database-concepts-core-sql',
    summary: 'Master the relational model, tables, primary keys, foreign keys, and write expressive SQL queries using SELECT, WHERE, and JOINs.',
    readTimeMinutes: 10,
    difficulty: 'Intermediate',
    order: 1,
    objectives: [
      'Understand relations (tables), tuples (rows), and attributes (columns).',
      'Enforce referential integrity with Primary Keys and Foreign Keys.',
      'Write SQL queries with SELECT, WHERE, INNER JOIN, and GROUP BY.',
    ],
    visualizer: {
      type: 'sql-sandbox',
      title: 'Interactive SQL Sandbox Simulator',
      caption: 'Test SQL queries against a live in-memory database of students and courses and inspect the returned result table.',
    },
    contentSections: [
      {
        heading: 'The Relational Model Foundation',
        paragraphs: [
          'Formulated by Edgar F. Codd in 1970, the relational database model organizes data into two-dimensional tables called Relations. Each row represents a single record (tuple), and each column represents an attribute.',
          'SQL (Structured Query Language) is the declarative language used to query, insert, update, and manage relational databases.',
        ],
        code: {
          language: 'sql',
          filename: 'queries.sql',
          code: `-- Create students table with a Primary Key
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    gpa DECIMAL(3, 2)
);

-- Query students with GPA above 3.5 ordered by name
SELECT full_name, gpa 
FROM students 
WHERE gpa >= 3.5 
ORDER BY gpa DESC;

-- INNER JOIN students with their course enrollments
SELECT s.full_name, e.course_name, e.grade
FROM students s
INNER JOIN enrollments e ON s.student_id = e.student_id;`,
        },
      },
    ],
    keyTakeaways: [
      'Primary Keys uniquely identify every row in a table.',
      'Foreign Keys link a child row to a parent row, enforcing referential integrity.',
      'INNER JOIN returns only rows where a match exists in both joined tables.',
    ],
    practiceExercises: [
      {
        question: 'Which SQL keyword eliminates duplicate rows from a query result set?',
        solution: 'DISTINCT (e.g. SELECT DISTINCT category FROM courses;)',
        explanation: 'DISTINCT filters out duplicate records from the returned projection.',
      },
    ],
    relatedLessonIds: ['db-normalization-1nf-2nf-3nf'],
  },

  // LESSON 20: DATABASE NORMALIZATION (1NF, 2NF, 3NF)
  {
    id: 'db-normalization-1nf-2nf-3nf',
    courseId: 'course-databases',
    categoryId: 'databases',
    title: 'Database Normalization: From 1NF to 3NF Step-by-Step',
    slug: 'database-normalization-1nf-2nf-3nf',
    summary: 'Eliminate update anomalies, deletion anomalies, and insertion anomalies by decomposing redundant tables into 1NF, 2NF, and 3NF.',
    readTimeMinutes: 11,
    difficulty: 'Intermediate',
    order: 2,
    objectives: [
      'Define Insertion, Deletion, and Modification anomalies in un-normalized tables.',
      'Apply First Normal Form (1NF): Atomic column values and unique rows.',
      'Apply Second Normal Form (2NF): Eliminate partial functional dependencies.',
      'Apply Third Normal Form (3NF): Eliminate transitive functional dependencies.',
    ],
    contentSections: [
      {
        heading: 'Why Normalize? The Three Anomalies',
        paragraphs: [
          'Database normalization is the process of structuring a relational database in order to reduce data redundancy and improve data integrity.',
          'Without normalization, databases suffer from anomalies: Update anomaly (changing a professor\'s department requires editing 500 course rows; missing one causes inconsistent data), Insertion anomaly (cannot add a new department until at least one course is assigned), and Deletion anomaly (deleting the last student in a course deletes the record of the course itself).',
        ],
        table: {
          headers: ['Normal Form', 'Requirement to Achieve', 'What It Eliminates'],
          rows: [
            ['1NF (First Normal Form)', 'Values in every column must be atomic (indivisible). No repeating groups or arrays.', 'Multi-valued attributes'],
            ['2NF (Second Normal Form)', 'Must be in 1NF, AND all non-key attributes must be fully dependent on the entire primary key.', 'Partial functional dependencies (relevant for composite keys)'],
            ['3NF (Third Normal Form)', 'Must be in 2NF, AND no non-key attribute can depend on another non-key attribute (X -> Y -> Z).', 'Transitive functional dependencies'],
          ],
        },
      },
    ],
    keyTakeaways: [
      '1NF: Every cell holds exactly one single value; no comma-separated lists.',
      '2NF: No column depends on only part of a composite primary key.',
      '3NF: "Every non-key attribute must provide a fact about the key, the whole key, and nothing but the key, so help me Codd."',
    ],
    practiceExercises: [
      {
        question: 'If a table has a single-column primary key (like user_id) and is in 1NF, is it automatically in 2NF?',
        solution: 'Yes, absolutely.',
        explanation: 'Partial dependencies can only occur when a primary key is composite (consisting of two or more columns). With a single-column key, partial dependency is mathematically impossible.',
      },
    ],
    relatedLessonIds: ['db-relational-model-sql-basics'],
  },

  // LESSON 21: CIA TRIAD & CRYPTOGRAPHY
  {
    id: 'sec-cia-triad-cryptography',
    courseId: 'course-cybersecurity',
    categoryId: 'cybersecurity',
    title: 'Cybersecurity Fundamentals: The CIA Triad & Cryptography',
    slug: 'cybersecurity-cia-triad-cryptography',
    summary: 'Understand the foundational pillars of information security: Confidentiality, Integrity, Availability, plus Symmetric vs. Asymmetric encryption.',
    readTimeMinutes: 10,
    difficulty: 'Beginner',
    order: 1,
    objectives: [
      'Evaluate security threats against Confidentiality, Integrity, and Availability.',
      'Contrast Symmetric Encryption (AES) with Asymmetric Public-Key Cryptography (RSA).',
      'Explain Cryptographic Hashing and why passwords must be salted.',
    ],
    contentSections: [
      {
        heading: 'The Core Cornerstone: The CIA Triad',
        paragraphs: [
          'Every security policy, firewall rule, and cryptographic protocol is designed to defend one or more elements of the CIA Triad:',
        ],
        table: {
          headers: ['Pillar', 'Definition', 'Example Attack', 'Defense Mechanism'],
          rows: [
            ['Confidentiality', 'Only authorized parties can read sensitive data.', 'Eavesdropping, packet sniffing, data leaks', 'Strong encryption (AES-256), access control lists'],
            ['Integrity', 'Data cannot be tampered with or modified undetected.', 'Man-in-the-Middle altering bank balances', 'Cryptographic hashes (SHA-256), digital signatures'],
            ['Availability', 'Authorized users can access systems when needed.', 'Distributed Denial of Service (DDoS) attack', 'Redundancy, load balancers, rate limiting, CDN'],
          ],
        },
      },
      {
        heading: 'Symmetric vs. Asymmetric Encryption',
        paragraphs: [
          'Symmetric Encryption uses the same secret key to encrypt and decrypt. It is extremely fast, but requires sharing the secret key securely.',
          'Asymmetric Encryption uses a mathematically linked Key Pair: a Public Key (distributed openly to anyone) and a Private Key (kept strictly confidential). Anyone can encrypt with your public key, but only your private key can decrypt it.',
        ],
      },
    ],
    keyTakeaways: [
      'The CIA Triad stands for Confidentiality, Integrity, and Availability.',
      'Symmetric encryption (AES) is fast; Asymmetric (RSA/ECC) solves the key distribution problem.',
      'Hashes are one-way mathematical functions; you cannot decrypt a hash.',
    ],
    practiceExercises: [
      {
        question: 'If an attacker launches a massive DDoS flood that takes down an online banking portal, which pillar of the CIA Triad is violated?',
        solution: 'Availability',
        explanation: 'A Denial-of-Service attack prevents legitimate users from accessing services, violating Availability.',
      },
    ],
    relatedLessonIds: ['sec-common-vulnerabilities-sqli', 'net-osi-7-layer-model'],
  },

  // LESSON 22: COMMON VULNERABILITIES & SQL INJECTION
  {
    id: 'sec-common-vulnerabilities-sqli',
    courseId: 'course-cybersecurity',
    categoryId: 'cybersecurity',
    title: 'Application Security: SQL Injection & Defense Strategies',
    slug: 'application-security-sql-injection-defense',
    summary: 'Learn how SQL Injection vulnerabilities occur in insecure applications and how prepared statements completely neutralize the attack.',
    readTimeMinutes: 9,
    difficulty: 'Intermediate',
    order: 2,
    objectives: [
      'Understand how unsanitized string concatenation creates injection vulnerabilities.',
      'Walk through the classic 1=1 authentication bypass attack.',
      'Write parameterized queries (prepared statements) to prevent SQLi permanently.',
    ],
    contentSections: [
      {
        heading: 'How SQL Injection (SQLi) Works',
        paragraphs: [
          'SQL Injection happens when untrusted user input is directly concatenated into a SQL statement, tricking the database interpreter into treating input data as executable SQL commands.',
        ],
        code: {
          language: 'sql',
          filename: 'vulnerable_vs_secure.sql',
          code: `-- VULNERABLE CODE (Direct String Concatenation):
-- String query = "SELECT * FROM users WHERE user = '" + inputUser + "' AND pass = '" + inputPass + "'";
-- If attacker enters user: ' OR '1'='1' --
-- The resulting SQL becomes:
SELECT * FROM users WHERE user = '' OR '1'='1' --' AND pass = 'secret';
-- Result: The WHERE clause evaluates to TRUE for all rows, logging the attacker in as admin!

-- SECURE CODE (Parameterized Query / Prepared Statement):
-- Pre-compiles the SQL query structure separately from incoming data variables:
SELECT * FROM users WHERE user = ? AND pass = ?;
-- The database treats the input strictly as literal string values, NEVER as code.`,
          explanation: 'Parameterized queries separate code from data in the database engine, completely eliminating SQL injection.',
        },
      },
    ],
    keyTakeaways: [
      'Never concatenate raw user input into SQL query strings.',
      'Always use Parameterized Queries (Prepared Statements) or modern ORMs.',
      'Input validation and least-privilege database user permissions provide defense-in-depth.',
    ],
    practiceExercises: [
      {
        question: 'What is the single most effective defense against SQL Injection vulnerabilities?',
        solution: 'Using Parameterized Queries (Prepared Statements)',
        explanation: 'Prepared statements pre-compile the SQL template and ensure input is treated strictly as data parameters, never interpreted as executable commands.',
      },
    ],
    relatedLessonIds: ['db-relational-model-sql-basics', 'sec-cia-triad-cryptography'],
  },
];
