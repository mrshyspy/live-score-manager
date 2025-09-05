require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Kafka } = require('kafkajs');
const app = express();
const Redis = require('ioredis');

const redisUrl = process.env.REDIS_URL || 'redis://redis:6379';
const redis = new Redis(redisUrl);

// Example match ID; in a real scenario, this could be dynamic or come from config
const MATCH_ID='12345';

const PORT = process.env.PORT || 3000;
const GROUP_ID = `match-${MATCH_ID}-group`;

const clients = new Set();
app.use(cors());

app.get('/live-score', (req, res) => {
  
  if (req.query.matchId !== MATCH_ID) return res.status(403).end();

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  clients.add(res);
  req.on('close', () => clients.delete(res));
});

const kafkaBrokers = (process.env.KAFKA_BROKERS || 'kafka:9092')
  .split(',')
  .map(b => b.trim());

const kafka = new Kafka({ brokers: kafkaBrokers });
const consumer = kafka.consumer({ groupId: GROUP_ID });

async function startKafka(retries = 10, delay = 3000) {
  let attempt = 0;
  while (attempt < retries) {
    try {
      await consumer.connect();
      await consumer.subscribe({ topic: `match.${MATCH_ID}`, fromBeginning: false });

      await consumer.run({
        eachMessage: async ({ message }) => {
          const data = message.value.toString();
          for (const client of clients) {
            client.write(`data: ${data}\n\n`);
          }
        },
      });
      console.log('✅ Kafka consumer started');
      break;
    } catch (err) {
      attempt++;
      console.error(`❌ Kafka connection failed (attempt ${attempt}/${retries}):`, err.message);
      if (attempt >= retries) {
        console.error('❌ Max retries reached. Exiting.');
        process.exit(1);
      }
      await new Promise(res => setTimeout(res, delay));
    }
  }
}

app.listen(PORT, () => {
  console.log(`🚀 Match ${MATCH_ID} server listening on port ${PORT}`);
  startKafka();
});
