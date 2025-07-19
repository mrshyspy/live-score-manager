require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { Kafka } = require('kafkajs');

const app = express();

const MATCH_ID='12345';

const PORT = process.env.PORT || 3000;
const GROUP_ID = `match-${MATCH_ID}-group`;

const clients = new Set();
app.use(cors({
    origin: 'http://localhost:3000/live-score'
}));

app.get('/live-score', (req, res) => {
  if (req.query.matchId !== MATCH_ID) return res.status(403).end();

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  clients.add(res);
  req.on('close', () => clients.delete(res));
});

const kafka = new Kafka({ brokers: ['localhost:39092'] });
const consumer = kafka.consumer({ groupId: GROUP_ID });

async function startKafka() {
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
}

app.listen(PORT, () => {
  console.log(`🚀 Match ${MATCH_ID} server listening on port ${PORT}`);
  startKafka();
});
