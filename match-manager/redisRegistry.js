const redis = require('redis');
const client = redis.createClient({ url: 'redis://redis.default.svc.cluster.local:6379' });

client.connect().catch(console.error);

async function registerMatchInstance(matchId, url) {
  await client.set(`match:${matchId}`, url);
  console.log(`✅ Registered match ${matchId} with URL ${url}`);
}

async function getMatchUrl(matchId) {
  return await client.get(`match:${matchId}`);
}

module.exports = {
  registerMatchInstance,
  getMatchUrl,
};
