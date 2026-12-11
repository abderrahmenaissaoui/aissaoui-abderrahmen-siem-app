export type Severity = 'low' | 'medium' | 'high' | 'critical';

export type AlertStatus = 'open' | 'investigating' | 'resolved';

export type AttackType = 'Brute Force' | 'SQL Injection' | 'Suspicious Login';

export interface IAlert {
  id: number;
  attackType: AttackType;
  severity: Severity;
  status: AlertStatus;
  ip: string;
  timestamp: string;
  description: string;
  notes: string[];
}