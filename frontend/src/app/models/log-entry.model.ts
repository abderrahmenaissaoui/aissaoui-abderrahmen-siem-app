export type LogAction = 'LOGIN_SUCCESS' | 'LOGIN_FAILED' | 'REQUEST';

export interface ILogEntry {
  timestamp: string;
  action: LogAction;
  ip: string;
  username?: string;
  url?: string;
}