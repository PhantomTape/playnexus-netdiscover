export interface NetdiscoverResult {
  id: string;
  network: string;
  mode: 'passive' | 'active';
  startTime: Date;
  endTime?: Date;
  duration?: number;
  hosts: DiscoveredHost[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface DiscoveredHost {
  id: string;
  ip: string;
  mac?: string;
  hostname?: string;
  vendor?: string;
  lastSeen: Date;
}

export interface NetdiscoverOptions {
  network?: string;
  interface?: string;
  mode?: 'passive' | 'active';
  timeout?: number;
  verbose?: boolean;
}

