export const scenarios = [
  {
    id: 1,
    title: "Phishing Email Campaign",
    severity: "medium",
    logLines: [
      "[MAIL-GW] Suspicious email detected from external sender",
      "[SIEM] Multiple users reporting suspicious attachments",
      "[EDR] Macro execution attempt blocked on WS-042"
    ],
    options: [
      "Block sender domain and quarantine all related emails",
      "Ignore - likely false positive",
      "Reset passwords for all users company-wide",
      "Shut down the entire email server"
    ],
    correctIndex: 0,
    explanation: "Phishing emails should be contained by blocking the sender and quarantining related messages. Mass password resets are excessive unless credentials were confirmed compromised.",
    damageWrong: 15,
    damageTimeout: 8
  },
  {
    id: 2,
    title: "Ransomware on File Server",
    severity: "critical",
    logLines: [
      "[EDR] Rapid file encryption detected on FS-NYC-01",
      "[NET] SMB traffic anomaly - possible lateral movement",
      "[SIEM] Ransom note creation alert triggered"
    ],
    options: [
      "Immediately isolate the server from the network",
      "Pay the ransom demand to recover files",
      "Reboot the server to stop the encryption",
      "Wait for backup team to arrive"
    ],
    correctIndex: 0,
    explanation: "Network isolation is the FIRST step in ransomware response. This prevents lateral movement. Never pay ransoms - it funds criminals and doesn't guarantee recovery.",
    damageWrong: 30,
    damageTimeout: 15
  },
  {
    id: 3,
    title: "DDoS Flood Attack",
    severity: "high",
    logLines: [
      "[FIREWALL] Inbound traffic spike: 50Gbps on edge routers",
      "[WAF] Rate limiting triggered on web tier",
      "[MONITORING] Service degradation reported by users"
    ],
    options: [
      "Enable DDoS mitigation and traffic scrubbing",
      "Shut down public-facing services entirely",
      "Block all incoming traffic at the firewall",
      "Increase server capacity to handle the load"
    ],
    correctIndex: 0,
    explanation: "DDoS mitigation through traffic scrubbing filters malicious traffic while allowing legitimate users. Complete shutdown causes unnecessary downtime.",
    damageWrong: 20,
    damageTimeout: 10
  },
  {
    id: 4,
    title: "Brute Force Login Attempts",
    severity: "medium",
    logLines: [
      "[IAM] 500+ failed login attempts on admin account",
      "[SIEM] Source IP traced to known botnet",
      "[AD] Account lockout threshold approaching"
    ],
    options: [
      "Temporarily lock the targeted account and block source IPs",
      "Disable all user accounts as precaution",
      "Change the admin password immediately",
      "Ignore - automated attacks are common"
    ],
    correctIndex: 0,
    explanation: "Locking the targeted account and blocking attacking IPs stops the brute force. Changing passwords during an active attack may not help if the attacker has other access.",
    damageWrong: 12,
    damageTimeout: 6
  },
  {
    id: 5,
    title: "SQL Injection on Web App",
    severity: "high",
    logLines: [
      "[WAF] SQL injection pattern detected in request params",
      "[DB] Unusual query patterns on customer database",
      "[APP] Error messages leaking database structure"
    ],
    options: [
      "Block the attacking IP and patch the vulnerable endpoint",
      "Take the entire application offline permanently",
      "Delete the customer database to prevent data theft",
      "Send a warning email to all customers"
    ],
    correctIndex: 0,
    explanation: "Immediate blocking of the attacker and patching the vulnerability contains the threat. Database deletion would cause catastrophic data loss.",
    damageWrong: 25,
    damageTimeout: 12
  },
  {
    id: 6,
    title: "XSS Vulnerability Report",
    severity: "low",
    logLines: [
      "[BUG-BOUNTY] Researcher reports stored XSS in comment field",
      "[SCAN] JavaScript execution possible in user profiles",
      "[SEC] No active exploitation detected yet"
    ],
    options: [
      "Schedule patch deployment and sanitize input fields",
      "Immediately shut down the affected application",
      "Notify all users their data may be compromised",
      "Ignore - XSS is low risk"
    ],
    correctIndex: 0,
    explanation: "Stored XSS should be patched promptly but doesn't require emergency shutdown. Input sanitization is the proper fix for XSS vulnerabilities.",
    damageWrong: 8,
    damageTimeout: 4
  },
  {
    id: 7,
    title: "Insider Data Exfiltration",
    severity: "critical",
    logLines: [
      "[DLP] Large data transfer to personal cloud storage",
      "[HR] Employee submitted resignation last week",
      "[NET] Unusual after-hours network activity"
    ],
    options: [
      "Preserve evidence, revoke access, and notify legal/HR",
      "Confront the employee directly via phone call",
      "Publicly announce the incident on company channels",
      "Ignore - they're leaving anyway"
    ],
    correctIndex: 0,
    explanation: "Insider threats require careful handling. Preserve forensic evidence, quietly revoke access, and involve legal/HR for proper procedures.",
    damageWrong: 35,
    damageTimeout: 18
  },
  {
    id: 8,
    title: "Infected USB Device",
    severity: "medium",
    logLines: [
      "[EDR] Autorun malware detected on inserted USB",
      "[USER] Employee plugged in found USB drive in lobby",
      "[AV] Quarantine failed - manual intervention needed"
    ],
    options: [
      "Isolate the workstation, remove USB, run full scan",
      "Eject the USB and continue normal operations",
      "Destroy the USB drive with physical force",
      "Scan only the USB drive and return to employee"
    ],
    correctIndex: 0,
    explanation: "USB-borne malware requires workstation isolation and full system scanning. The infected device should be preserved for analysis, not destroyed.",
    damageWrong: 15,
    damageTimeout: 8
  },
  {
    id: 9,
    title: "Man-in-the-Middle on Public WiFi",
    severity: "high",
    logLines: [
      "[SEC] Executive traveling, connected to airport WiFi",
      "[CERT] SSL certificate anomaly detected",
      "[MONITOR] Credential transmission intercepted"
    ],
    options: [
      "Force session termination and credential reset",
      "Tell them to disconnect and use cellular instead",
      "Block all airport WiFi ranges at corporate firewall",
      "Nothing - they should know better"
    ],
    correctIndex: 0,
    explanation: "Active MITM attacks require immediate session termination and credential rotation. Prevention training is important but reactive measures come first.",
    damageWrong: 22,
    damageTimeout: 11
  },
  {
    id: 10,
    title: "Cloud Storage Bucket Misconfiguration",
    severity: "medium",
    logLines: [
      "[CLOUD] S3 bucket discovered with public read access",
      "[SCAN] Contains sensitive customer documents",
      "[AUDIT] No access logs enabled on the bucket"
    ],
    options: [
      "Immediately set bucket to private and enable logging",
      "Delete the entire bucket and its contents",
      "Leave it - no breach has been confirmed yet",
      "Move data to a different cloud provider"
    ],
    correctIndex: 0,
    explanation: "Public cloud storage must be secured immediately. Enable proper access controls and logging for compliance and future monitoring.",
    damageWrong: 18,
    damageTimeout: 9
  },
  {
    id: 11,
    title: "Credential Stuffing Attack",
    severity: "high",
    logLines: [
      "[IAM] Spike in login attempts using leaked credential lists",
      "[SIEM] Multiple accounts showing successful suspicious logins",
      "[THREAT-INTEL] Corporate emails found in recent breach dump"
    ],
    options: [
      "Enforce MFA, flag suspicious sessions, notify affected users",
      "Lock all user accounts until investigation completes",
      "Change all passwords automatically",
      "Monitor silently to gather attacker intelligence"
    ],
    correctIndex: 0,
    explanation: "Credential stuffing requires layered response: MFA enforcement blocks attackers, session flagging catches active compromises, user notification enables vigilance.",
    damageWrong: 20,
    damageTimeout: 10
  },
  {
    id: 12,
    title: "Vishing/Social Engineering Call",
    severity: "medium",
    logLines: [
      "[HELPDESK] Caller claiming to be CEO requesting urgent wire transfer",
      "[VOICE] Caller ID spoofing detected",
      "[FINANCE] Employee questioning unusual request"
    ],
    options: [
      "Verify identity through established callback procedure",
      "Transfer the call to finance immediately",
      "Hang up and report to FBI",
      "Follow the request - it's the CEO"
    ],
    correctIndex: 0,
    explanation: "Vishing attacks exploit urgency and authority. Always verify through pre-established callbacks to known numbers, never trust caller ID alone.",
    damageWrong: 25,
    damageTimeout: 12
  }
];

export const getSeverityColor = (severity) => {
  switch(severity) {
    case 'critical': return 'danger';
    case 'high': return 'warning';
    case 'medium': return 'info';
    default: return 'neon';
  }
};

export const getDefconLevel = (score) => {
  if (score >= 5000) return 1;
  if (score >= 3500) return 2;
  if (score >= 2000) return 3;
  if (score >= 1000) return 4;
  return 5;
};

export const getRankTitle = (score) => {
  if (score >= 5000) return 'CISO';
  if (score >= 3500) return 'SOC Lead';
  if (score >= 2000) return 'Threat Hunter';
  if (score >= 1000) return 'Junior Analyst';
  return 'Script Kiddie';
};
