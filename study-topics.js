const studyTopics = [
  {
    "title": "OSI and data flow",
    "area": "Networking concepts",
    "notes": [
      "The OSI model separates communication into seven layers. From bottom to top they are physical, data link, network, transport, session, presentation and application.",
      "A sender adds protocol information as data moves down the stack. The receiver interprets that information in reverse.",
      "IP addresses operate at the network layer. TCP and UDP operate at the transport layer."
    ],
    "cards": [
      [
        "What does layer 2 do?",
        "Handles local delivery using frames."
      ],
      [
        "Which layer handles IP routing?",
        "Layer 3, the network layer."
      ],
      [
        "What is encapsulation?",
        "Adding protocol information as data moves down the stack."
      ]
    ],
    "questions": [
      [
        "Which layer carries bits as signals?",
        [
          "Physical",
          "Transport",
          "Application"
        ],
        0,
        "The physical layer represents bits as signals."
      ],
      [
        "A packet moves between IP networks. Which layer describes this?",
        [
          "Data link",
          "Network",
          "Presentation"
        ],
        1,
        "The network layer handles logical addressing and routing."
      ]
    ]
  },
  {
    "title": "IPv4 and subnet sizing",
    "area": "Networking concepts",
    "notes": [
      "An IPv4 address has 32 bits. A /26 prefix uses 26 bits for the network, leaving 6 host bits.",
      "A conventional /26 contains 64 addresses, with 62 usable host addresses. The first address identifies the subnet and the last is its broadcast address.",
      "For 192.0.2.0/26, the usable range is 192.0.2.1 through 192.0.2.62. The next subnet starts at 192.0.2.64. /31 and /32 have special uses."
    ],
    "cards": [
      [
        "How many addresses are in a /27?",
        "32, with 30 usable in a conventional subnet."
      ],
      [
        "What does /24 mean?",
        "The first 24 bits identify the network."
      ],
      [
        "What is the broadcast address of 192.0.2.0/26?",
        "192.0.2.63."
      ]
    ],
    "questions": [
      [
        "How many usable host addresses does a conventional /27 have?",
        [
          "14",
          "30",
          "62"
        ],
        1,
        "Five host bits give 32 addresses, minus two."
      ],
      [
        "Where does the next /26 begin after 192.0.2.0/26?",
        [
          "192.0.2.32",
          "192.0.2.63",
          "192.0.2.64"
        ],
        2,
        "A /26 spans 64 addresses."
      ]
    ]
  },
  {
    "title": "IPv6 fundamentals",
    "area": "Networking concepts",
    "notes": [
      "IPv6 addresses contain 128 bits and are written in hexadecimal groups separated by colons.",
      "Leading zeros in a group may be omitted. One consecutive run of zero groups may be compressed using ::.",
      "IPv6 uses multicast rather than broadcast. A /64 is a common subnet size for local networks."
    ],
    "cards": [
      [
        "How long is an IPv6 address?",
        "128 bits."
      ],
      [
        "How often may :: appear in one address?",
        "Once, so the omitted groups can be determined."
      ],
      [
        "What does IPv6 use instead of broadcast?",
        "Multicast for relevant group delivery."
      ]
    ],
    "questions": [
      [
        "Which representation can shorten consecutive zero groups?",
        [
          "::",
          "//",
          ".."
        ],
        0,
        "A single double colon can replace a run of zero groups."
      ],
      [
        "How many bits are in an IPv6 address?",
        [
          "32",
          "64",
          "128"
        ],
        2,
        "IPv6 addresses are 128 bits long."
      ]
    ]
  },
  {
    "title": "Copper, fiber and wireless",
    "area": "Network implementation",
    "notes": [
      "Copper carries electrical signals, fiber carries light and wireless links use radio waves.",
      "Single-mode fiber commonly supports longer links than multimode fiber. Link reach depends on the optics and standard.",
      "Wireless devices share airtime. Distance, obstacles and interference can affect the experience."
    ],
    "cards": [
      [
        "What carries light?",
        "Optical fiber."
      ],
      [
        "Which fiber is commonly used for long links?",
        "Single-mode fiber."
      ],
      [
        "What do nearby wireless devices share?",
        "Available airtime."
      ]
    ],
    "questions": [
      [
        "Which medium is often appropriate for a long interbuilding link?",
        [
          "Single-mode fiber",
          "Short copper patch cable",
          "A desk cable"
        ],
        0,
        "Single-mode fiber supports long optical links with compatible optics."
      ],
      [
        "What can reduce wireless performance?",
        [
          "Shared airtime and obstacles",
          "The presence of an Ethernet label",
          "A shorter device name"
        ],
        0,
        "Radio conditions and contention affect wireless performance."
      ]
    ]
  },
  {
    "title": "Switching and network layouts",
    "area": "Network implementation",
    "notes": [
      "A switch forwards Ethernet frames within a local network using learned MAC addresses. A router forwards packets between IP networks.",
      "A star layout connects endpoints to a central device. A mesh has multiple connections between nodes.",
      "A VLAN logically separates local broadcast domains. Communication between VLANs requires routing."
    ],
    "cards": [
      [
        "What does a switch learn?",
        "Source MAC addresses and the ports where they arrive."
      ],
      [
        "What is a VLAN?",
        "A logical separation of a local broadcast domain."
      ],
      [
        "What is a star layout?",
        "Endpoints connect to a central device."
      ]
    ],
    "questions": [
      [
        "Which device forwards packets between IP networks?",
        [
          "Router",
          "Patch panel",
          "Unmanaged cable"
        ],
        0,
        "A router forwards packets between networks."
      ],
      [
        "Two VLANs need to exchange IP traffic. What function is needed?",
        [
          "Routing",
          "A longer cable only",
          "Address compression"
        ],
        0,
        "Inter-VLAN traffic requires routing."
      ]
    ]
  },
  {
    "title": "DNS and DHCP",
    "area": "Network operations",
    "notes": [
      "DNS resolves names to records such as IP addresses. A record can hold an IPv4 address and AAAA can hold an IPv6 address.",
      "DHCP can assign address configuration to clients, including a subnet mask and default gateway.",
      "A DHCP lease grants an address for a period of time. A client can request renewal before it expires."
    ],
    "cards": [
      [
        "What is DNS used for?",
        "Resolving names to records such as IP addresses."
      ],
      [
        "What is a DHCP lease?",
        "An address assignment for a period of time."
      ],
      [
        "What does an AAAA record contain?",
        "An IPv6 address."
      ]
    ],
    "questions": [
      [
        "Which service commonly supplies a client with an IP configuration?",
        [
          "DHCP",
          "DNS",
          "NTP"
        ],
        0,
        "DHCP can provide the address, mask and gateway."
      ],
      [
        "Which DNS record commonly holds an IPv4 address?",
        [
          "A",
          "AAAA",
          "MX"
        ],
        0,
        "An A record maps a name to an IPv4 address."
      ]
    ]
  },
  {
    "title": "Cloud and virtualization concepts",
    "area": "Networking concepts",
    "notes": [
      "A hypervisor runs virtual machines on physical hardware. Each VM has virtual hardware and its own operating system.",
      "A virtual switch connects virtual network interfaces. Its connectivity depends on how the virtual network is arranged.",
      "Infrastructure as a service supplies resources such as virtual machines. Software as a service delivers an application to users."
    ],
    "cards": [
      [
        "What is a hypervisor?",
        "Software or a platform that runs virtual machines."
      ],
      [
        "What does a virtual switch connect?",
        "Virtual network interfaces."
      ],
      [
        "What is SaaS?",
        "An application delivered as a service."
      ]
    ],
    "questions": [
      [
        "Which component runs virtual machines?",
        [
          "Hypervisor",
          "Patch panel",
          "DNS record"
        ],
        0,
        "A hypervisor manages virtual machines."
      ],
      [
        "A provider delivers a hosted application to users. Which model fits?",
        [
          "SaaS",
          "IaaS",
          "Physical cabling"
        ],
        0,
        "SaaS delivers application software as a service."
      ]
    ]
  },
  {
    "title": "Documentation and performance",
    "area": "Network operations",
    "notes": [
      "Physical diagrams show equipment locations and cabling. Logical diagrams show network relationships and subnets.",
      "An inventory records equipment details and ownership. Record revisions when the network changes.",
      "Bandwidth is capacity, throughput is the actual data rate, and latency is the time taken for data to travel."
    ],
    "cards": [
      [
        "Which diagram shows cable locations?",
        "A physical diagram."
      ],
      [
        "What is latency?",
        "The time taken for data to travel."
      ],
      [
        "What is throughput?",
        "The actual rate of data transfer."
      ]
    ],
    "questions": [
      [
        "Which measure describes delay?",
        [
          "Latency",
          "Bandwidth",
          "Inventory count"
        ],
        0,
        "Latency measures time delay."
      ],
      [
        "Which document helps locate a cable run?",
        [
          "Physical diagram",
          "Logical subnet diagram",
          "Application list"
        ],
        0,
        "A physical diagram records equipment and cabling."
      ]
    ]
  }
];
