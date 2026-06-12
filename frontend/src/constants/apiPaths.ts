export const apiPaths = {
  vehicles: '/api/vehicles/',
  drivers: '/api/drivers/',
  dispatch: '/api/dispatch-orders/',
  dispatchAdvance: (id: number): string => `/api/dispatch-orders/${id}/advance/`,
  maintenance: '/api/maintenance-records/',
  fuel: '/api/fuel-records/'
} as const;
