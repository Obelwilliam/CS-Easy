import { ExamNote } from '../types';

export const EXAM_NOTES: ExamNote[] = [
  {
    id: 'exam-os-concurrency',
    title: 'Operating Systems: Concurrency, Deadlocks & Synchronization',
    category: 'operating-systems',
    level: 'University Level / Final Exam',
    summary: 'High-yield revision notes covering critical section problems, semaphores, mutexes, deadlock prevention, and Banker\'s Algorithm calculations.',
    highYieldConcepts: [
      {
        term: 'Critical Section',
        definition: 'A segment of code in which a thread or process accesses shared resources that must not be concurrently accessed by more than one thread.',
        examTrap: 'Remember that any correct solution to the critical section problem MUST satisfy three conditions: 1) Mutual Exclusion, 2) Progress, and 3) Bounded Waiting.',
      },
      {
        term: 'Counting Semaphore vs Binary Semaphore',
        definition: 'A binary semaphore takes values 0 or 1 (acts as a mutex lock). A counting semaphore takes integer values >= 0 to represent available instances of a resource.',
        examTrap: 'Wait (P / down) decrements the counter. If negative/zero, process blocks. Signal (V / up) increments counter and unblocks waiting processes.',
      },
      {
        term: 'The 4 Coffman Deadlock Conditions',
        definition: 'Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. All 4 must hold simultaneously for a deadlock to occur.',
        examTrap: 'Deadlock PREVENTION attacks one of these four conditions directly (e.g. denying Hold & Wait by requesting all resources at once). Deadlock AVOIDANCE (Banker\'s) checks safety before granting requests.',
      },
      {
        term: 'Thrashing',
        definition: 'A state where the operating system spends more CPU time swapping pages in and out of secondary storage than executing user instructions.',
        examTrap: 'Thrashing occurs when the sum of working set sizes across all active processes exceeds available physical memory frames.',
      },
    ],
    modelQuestions: [
      {
        question: 'State the four conditions necessary for a deadlock to occur in an operating system. Explain how an OS can prevent deadlock by eliminating the "Circular Wait" condition.',
        marks: 10,
        modelAnswer: '1. Mutual Exclusion: At least one resource must be held in a non-shareable mode.\n2. Hold and Wait: A process must be holding at least one resource while waiting to acquire additional resources.\n3. No Preemption: Resources cannot be forcibly preempted from a process; they can only be released voluntarily.\n4. Circular Wait: A closed chain of processes exists such that each process holds at least one resource needed by the next.\n\nEliminating Circular Wait:\nThe operating system imposes a strict total global ordering on all resource types (e.g., F: R -> N, where Tape Drive = 1, Disk = 2, Printer = 3). Processes are strictly required to request resources in numerically increasing order of their enumeration. Because no cycle can exist in a strictly increasing sequence of integers, circular wait is mathematically impossible.',
        markingCriteria: [
          '2 marks for correctly naming and defining all 4 Coffman conditions.',
          '4 marks for explaining global linear resource ordering function.',
          '4 marks for explaining why an increasing sequence prevents cycles.',
        ],
      },
      {
        question: 'Compare Paging and Segmentation memory management schemes in terms of fragmentation, hardware support, and programmer visibility.',
        marks: 8,
        modelAnswer: '1. Fragmentation: Paging divides memory into fixed-size chunks (e.g., 4KB), completely eliminating external fragmentation, but causing minor internal fragmentation in the final page. Segmentation divides memory into variable-sized logical modules (code, stack, heap), causing external fragmentation as segments are allocated and freed, but zero internal fragmentation.\n2. Visibility: Paging is invisible to the application programmer; it is handled transparently by the hardware MMU and OS. Segmentation is visible to the programmer/compiler, reflecting logical program boundaries.\n3. Hardware: Paging uses a Page Table (indexed by page number); Segmentation uses a Segment Table (storing base physical address and segment limit length).',
        markingCriteria: [
          '3 marks for internal vs external fragmentation analysis.',
          '3 marks for programmer visibility and logical units.',
          '2 marks for hardware table structures (base/limit vs page frame).',
        ],
      },
    ],
  },
  {
    id: 'exam-networking-protocols',
    title: 'Computer Networking: Transport & Network Layer Protocols',
    category: 'networking',
    level: 'University Level / Certification Exam',
    summary: 'Comprehensive exam summary on IPv4 subnetting, Distance Vector vs Link State routing, TCP flow and congestion control.',
    highYieldConcepts: [
      {
        term: 'TCP Congestion Control States',
        definition: 'Slow Start (exponential window growth), Congestion Avoidance (additive increase linear growth), Fast Retransmit, and Fast Recovery.',
        examTrap: 'During Slow Start, the Congestion Window (cwnd) doubles every Round Trip Time (RTT). Upon reaching ssthresh, it enters Congestion Avoidance.',
      },
      {
        term: 'CIDR Subnet Math Shortcuts',
        definition: 'Total IP count = 2^(32 - prefix). Usable host count = 2^(32 - prefix) - 2.',
        examTrap: 'Remember to always subtract 2 for the Network ID and the Broadcast Address, unless specifically working with /31 point-to-point links (RFC 3021).',
      },
      {
        term: 'Distance Vector vs. Link State Routing',
        definition: 'Distance Vector (e.g. RIP) shares routing tables with immediate neighbors; Link State (e.g. OSPF) floods full topological link state to all routers using Dijkstra\'s algorithm.',
        examTrap: 'Distance Vector algorithms are susceptible to the "Count-to-Infinity" problem, mitigated by Split Horizon and Poison Reverse.',
      },
    ],
    modelQuestions: [
      {
        question: 'An organization is assigned the network block 200.50.10.0/24. They need to divide this network into 4 subnets with equal capacity. Calculate: a) The new subnet mask in dotted-decimal and CIDR notation, b) Number of usable hosts per subnet, c) Network address, usable IP range, and broadcast address for the first two subnets.',
        marks: 12,
        modelAnswer: 'a) To create 4 subnets, we need 2 bits because 2^2 = 4. New prefix = 24 + 2 = /26.\nNew Subnet Mask: 255.255.255.192 (since 128 + 64 = 192).\n\nb) Remaining host bits = 32 - 26 = 6 bits.\nUsable hosts per subnet = 2^6 - 2 = 64 - 2 = 62 usable hosts.\n\nc) Subnet 0:\n- Network Address: 200.50.10.0\n- Usable IP Range: 200.50.10.1 to 200.50.10.62\n- Broadcast Address: 200.50.10.63\n\nSubnet 1:\n- Network Address: 200.50.10.64\n- Usable IP Range: 200.50.10.65 to 200.50.10.126\n- Broadcast Address: 200.50.10.127',
        markingCriteria: [
          '3 marks for CIDR /26 and 255.255.255.192 mask.',
          '3 marks for 62 usable host computation.',
          '3 marks for Subnet 0 details.',
          '3 marks for Subnet 1 details.',
        ],
      },
    ],
  },
  {
    id: 'exam-databases-sql',
    title: 'Databases: Normalization & ACID Transactions',
    category: 'databases',
    level: 'University Level / Technical Interview',
    summary: 'Master functional dependencies, decomposing schemas into BCNF/3NF, and analyzing transaction ACID properties and isolation levels.',
    highYieldConcepts: [
      {
        term: 'ACID Properties',
        definition: 'Atomicity (all-or-nothing), Consistency (preserves database invariants), Isolation (concurrent execution equivalent to serial), Durability (committed data survives crashes).',
        examTrap: 'Atomicity is maintained via write-ahead logging (WAL) and rollback segments. Isolation is achieved via lock protocols (2PL) or Multi-Version Concurrency Control (MVCC).',
      },
      {
        term: 'Lossless-Join Decomposition',
        definition: 'Decomposing table R into R1 and R2 is lossless if and only if the intersection of attributes (R1 ∩ R2) forms a superkey of either R1 or R2.',
        examTrap: 'Never perform database decomposition without verifying that it is both Lossless and Dependency-Preserving.',
      },
    ],
    modelQuestions: [
      {
        question: 'Explain the difference between 3NF and BCNF (Boyce-Codd Normal Form) with a concrete example.',
        marks: 8,
        modelAnswer: 'A relation R is in 3NF if for every non-trivial functional dependency X -> A, either:\n1. X is a superkey, OR\n2. A is a prime attribute (part of a candidate key).\n\nBCNF is stricter: it eliminates condition 2 entirely. In BCNF, for every non-trivial functional dependency X -> A, X MUST be a superkey.\n\nExample:\nConsider a table Teaching(Student, Subject, Professor) with candidate keys (Student, Subject) and (Student, Professor).\nSuppose the dependency Professor -> Subject holds (each professor teaches only one subject).\nIn 3NF, Professor -> Subject is permitted because Subject is a prime attribute (part of candidate key (Student, Subject)).\nHowever, it violates BCNF because Professor is NOT a superkey on its own! To reach BCNF, we decompose into: Teaching(Student, Professor) and Faculty(Professor, Subject).',
        markingCriteria: [
          '3 marks for clear definition difference (superkey requirement vs prime attribute exemption).',
          '3 marks for concrete relation schema example violating BCNF while in 3NF.',
          '2 marks for correct decomposition into BCNF tables.',
        ],
      },
    ],
  },
];
