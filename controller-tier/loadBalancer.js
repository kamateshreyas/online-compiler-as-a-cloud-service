export const servers = [
  "http://localhost:6001/execute",
  "http://localhost:6002/execute"
];

let index = 0;
export const pickServer = () => {
  const server = servers[index];
  index = (index + 1) % servers.length; // Round-robin balancing
  return server;
};
