import { Article } from '../types';

export const ARTICLES: Article[] = [
  {
    id: 'art-think-like-a-programmer',
    title: 'How to Think Like a Programmer: The Mental Model of Memory',
    slug: 'think-like-a-programmer-memory-model',
    author: 'Obel William Dak',
    date: 'Nov 2026',
    readTime: '6 min read',
    category: 'programming',
    summary: 'Why beginners struggle with programming and how visualizing computer memory as labeled mailboxes transforms your ability to debug code.',
    content: [
      'When students begin their programming journey, the most common hurdle is not typing code syntax—it is understanding the invisible state machine running inside the computer.',
      'A human brain is accustomed to continuous, intuitive reasoning. A computer processor, in contrast, executes instructions deterministically, one discrete step at a time, strictly obeying memory addresses.',
      'The Mailbox Analogy: Imagine your computer RAM as an enormous wall of numbered mailboxes. Each box has a numerical address (e.g., 0x7FFE). When you write "int count = 5;", you are merely sticking a label called "count" onto mailbox #42 and placing the number 5 inside it.',
      'When you learn to visualize the stack frame growing and shrinking as functions are called, and heap objects floating with pointer references connecting them, programming stops feeling like magic and starts feeling like engineering.',
    ],
    keyPoints: [
      'Variables are named pointers or slots in physical hardware memory.',
      'Trace code execution on paper using variable state tables before touching the keyboard.',
      'Deterministic mental models eliminate guessing while debugging.',
    ],
  },
  {
    id: 'art-tcp-vs-udp-history',
    title: 'The Great Protocol War: Why TCP and UDP Both Survived',
    slug: 'tcp-vs-udp-protocol-war-history',
    author: 'Elena Rostova',
    date: 'Oct 2026',
    readTime: '5 min read',
    category: 'networking',
    summary: 'A historical and architectural deep dive into why neither protocol could replace the other in modern internet infrastructure.',
    content: [
      'In the early days of ARPANET and Internet protocol design in the 1970s, engineers initially debated having a single unified transport protocol. Vint Cerf and Bob Kahn realized that a single protocol could never fulfill competing requirements.',
      'If you are transferring a financial spreadsheet or medical record, losing a single byte corrupts the entire document. You demand 100% guarantee of in-order receipt, even if retransmissions add a few hundred milliseconds of latency. This gave birth to TCP.',
      'Conversely, if you are on a live voice call over Discord or streaming a football match, waiting 300ms for a retransmitted lost voice syllable disrupts the conversation. You would rather drop the lost packet and play the latest incoming audio sample immediately. This gave birth to UDP.',
      'Modern web protocols like HTTP/3 and QUIC now run on top of UDP to combine the speed of packet multiplexing with userspace encryption.',
    ],
    keyPoints: [
      'TCP trades speed for guaranteed in-order reliability via ACKs and retransmissions.',
      'UDP trades reliability for minimal header overhead (8 bytes vs 20-60 bytes) and lowest latency.',
      'HTTP/3 (QUIC) builds user-space reliability atop UDP to avoid TCP head-of-line blocking.',
    ],
  },
  {
    id: 'art-deadlocks-in-real-life',
    title: 'Understanding Deadlocks Through Real-Life Traffic Grids',
    slug: 'deadlocks-traffic-grid-explanation',
    author: 'Dr. Sarah Al-Sayed',
    date: 'Sep 2026',
    readTime: '5 min read',
    category: 'operating-systems',
    summary: 'How an intersection gridlock mirrors operating system deadlocks and why the Banker\'s algorithm prevents disasters.',
    content: [
      'Picture a crowded 4-way street intersection with no traffic light. Car North moves into the junction blocking Car West. Car West moves in blocking Car South. Car South moves in blocking Car East. Car East moves in blocking Car North.',
      'Every driver refuses to back up (No Preemption). Every driver occupies half the intersection (Hold) while waiting for the next lane to clear (Wait). The lanes are single-car width (Mutual Exclusion). And they form a closed loop (Circular Wait).',
      'The result is total, permanent paralysis. This is the exact same phenomenon that freezes operating systems or multi-threaded database transactions.',
      'By studying how civil engineers solve traffic (one-way streets, traffic circles, dynamic lights), computer scientists developed semaphore locks and safe sequence allocation algorithms.',
    ],
    keyPoints: [
      'Deadlocks require all 4 Coffman conditions to happen simultaneously.',
      'Breaking even a single condition makes deadlock mathematically impossible.',
      'Resource ordering and timeout preemption are standard defenses in enterprise software.',
    ],
  },
];
