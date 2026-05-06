export type HealthStatus = {
  app: string;
  status: 'running';
  timestamp: string;
};

export function getHealthStatus(): HealthStatus {
  return {
    app: 'Aplikasi Booking Ruangan Universitas Siliwangi API',
    status: 'running',
    timestamp: new Date().toISOString()
  };
}
