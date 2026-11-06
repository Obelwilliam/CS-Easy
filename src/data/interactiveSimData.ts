export interface OsiLayerDetail {
  layerNumber: number;
  name: string;
  pdu: string;
  responsibilities: string[];
  protocols: string[];
  devices: string[];
  example: string;
}

export const OSI_LAYERS_DATA: OsiLayerDetail[] = [
  {
    layerNumber: 7,
    name: 'Application',
    pdu: 'Data',
    responsibilities: [
      'Provides user interface and network service abstraction directly to client applications.',
      'Handles authentication, service advertisements, and application protocol negotiations.',
    ],
    protocols: ['HTTP/HTTPS', 'DNS', 'DHCP', 'SSH', 'FTP', 'SMTP', 'WebSocket'],
    devices: ['Web Browsers', 'REST API Gateways', 'Email Clients'],
    example: 'A browser initiates a GET /index.html request formatted as an HTTP payload.',
  },
  {
    layerNumber: 6,
    name: 'Presentation',
    pdu: 'Data',
    responsibilities: [
      'Translates between application representations and standardized network formats.',
      'Handles cryptographic encryption/decryption (TLS/SSL) and data compression.',
    ],
    protocols: ['TLS / SSL', 'JSON', 'XML', 'JPEG', 'MIME', 'ASCII / UTF-8'],
    devices: ['Operating System Cryptographic Libraries', 'Format Encoders'],
    example: 'TLS encrypts your HTTP payload into an unreadable ciphertext stream.',
  },
  {
    layerNumber: 5,
    name: 'Session',
    pdu: 'Data',
    responsibilities: [
      'Establishes, maintains, synchronizes, and terminates communication sessions between applications.',
      'Sets checkpoint tokens to allow resuming interrupted file streams.',
    ],
    protocols: ['NetBIOS', 'RPC (Remote Procedure Calls)', 'Sockets API', 'SIP'],
    devices: ['OS Socket Subsystems'],
    example: 'Maintains your active authenticated session token with a remote database server.',
  },
  {
    layerNumber: 4,
    name: 'Transport',
    pdu: 'Segment (TCP) / Datagram (UDP)',
    responsibilities: [
      'End-to-end host communication with port numbers (0 to 65535).',
      'Segmentation, sequence numbering, acknowledgment packets, flow control, and error recovery (TCP).',
    ],
    protocols: ['TCP', 'UDP', 'QUIC', 'SCTP'],
    devices: ['Layer 4 Load Balancers', 'Stateful Firewalls'],
    example: 'Splits 1 MB file into 1460-byte segments with sequential sequence numbers (seq=1, seq=1461).',
  },
  {
    layerNumber: 3,
    name: 'Network',
    pdu: 'Packet',
    responsibilities: [
      'Logical host-to-host addressing using globally unique IP addresses.',
      'Routing packets across multiple interconnected networks and subnets.',
    ],
    protocols: ['IPv4', 'IPv6', 'ICMP (Ping)', 'IPsec', 'OSPF', 'BGP'],
    devices: ['Routers', 'Layer 3 Switches'],
    example: 'Prepends Source IP (192.168.1.10) and Destination IP (142.250.190.46) to the header.',
  },
  {
    layerNumber: 2,
    name: 'Data Link',
    pdu: 'Frame',
    responsibilities: [
      'Physical node-to-node frame transfer within the immediate local area network (LAN).',
      'MAC addressing and error checking via Cyclic Redundancy Check (CRC trailer).',
    ],
    protocols: ['Ethernet (IEEE 802.3)', 'Wi-Fi (802.11)', 'ARP', 'PPP'],
    devices: ['Network Switches', 'Wireless Access Points', 'NIC (Network Interface Card)'],
    example: 'Wraps the IP packet inside an Ethernet frame with Source MAC and Gateway Router MAC.',
  },
  {
    layerNumber: 1,
    name: 'Physical',
    pdu: 'Bits (0s and 1s)',
    responsibilities: [
      'Transmission of raw unstructured binary bits over physical physical transmission media.',
      'Electrical voltages, light pulses, or RF radio frequencies.',
    ],
    protocols: ['1000BASE-T', 'DOCSIS', 'Fiber Optic specs', 'Bluetooth RF'],
    devices: ['Cat6 Twisted Pair Cables', 'Fiber Transceivers', 'Hubs', 'Repeaters'],
    example: 'Transmits high/low voltage pulses down an Ethernet copper cable at 1 Gbps.',
  },
];

// SQL SANDBOX DEFAULT DATA
export interface StudentRecord {
  id: number;
  name: string;
  major: string;
  gpa: number;
  credits: number;
}

export const DEFAULT_SQL_STUDENTS: StudentRecord[] = [
  { id: 101, name: 'Alice Chen', major: 'Computer Science', gpa: 3.92, credits: 48 },
  { id: 102, name: 'Marcus Johnson', major: 'Software Engineering', gpa: 3.65, credits: 62 },
  { id: 103, name: 'Sophia Rodriguez', major: 'Computer Science', gpa: 3.88, credits: 36 },
  { id: 104, name: 'David Kim', major: 'Cybersecurity', gpa: 3.40, credits: 74 },
  { id: 105, name: 'Emma Watson', major: 'Data Science', gpa: 3.78, credits: 50 },
  { id: 106, name: 'Tariq Al-Mansoor', major: 'Computer Science', gpa: 3.95, credits: 90 },
];
