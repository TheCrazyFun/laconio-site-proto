export interface ServerStatusState {
  online: number;
  max: number;
  isLive: boolean;
  isOffline: boolean;
  version: string;
  ip: string;
  loading: boolean;
}
