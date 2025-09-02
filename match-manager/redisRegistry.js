const redis = require('redis');

const redisUrl = process.env.REDIS_URL || 'redis://redis:6379';
const client = redis.createClient({
  url: redisUrl
});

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
