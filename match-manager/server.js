const express = require('express');
const cors = require('cors');
const { launchMatch } = require('./matchManager');
const { Kafka } = require('kafkajs');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
const kafkaBrokers = process.env.KAFKA_BROKERS || 'kafka:9092'; 

app.post('/start-match', async (req, res) => {
    console.log('Received request to start match');
  const { matchId } = req.body;
  if (!matchId) return res.status(400).json({ error: 'matchId is required' });

  try {
    const result = await launchMatch(matchId);
    res.status(201).json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to start match' });
  }
});

app.post('/send-update', async (req, res) => {
  const { matchId, message } = req.body;
  if (!matchId || !message) return res.status(400).json({ error: 'matchId and message required' });

  const kafka = new Kafka({ brokers: [kafkaBrokers] });
  const producer = kafka.producer();

  await producer.connect();
  await producer.send({
    topic: `match.${matchId}`,
    messages: [{ value: message }],
  });
  await producer.disconnect();

  res.status(200).json({ status: 'Message sent' });
});

app.listen(PORT, () => {
  console.log(`🧠 Match Manager API listening on port ${PORT}`);
});