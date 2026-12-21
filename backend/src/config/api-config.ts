interface ApiConfig {
  name: string;
  version: string;
}

// Subscribed APIs, lowercased, e.g. { name: 'citizen', version: '3.0' }.
// The health check calls the gateway's own version endpoint, so it needs no entry here.
const SUBSCRIBED_APIS = [] as const satisfies readonly ApiConfig[];

type ApiName = (typeof SUBSCRIBED_APIS)[number]['name'];

export const APIS: readonly ApiConfig[] = SUBSCRIBED_APIS;

/** @public */
export const getApiBase = (name: ApiName) => {
  const api = APIS.find(api => api.name === name);
  return `${api?.name}/${api?.version}`;
};
