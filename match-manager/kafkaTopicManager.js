const { Kafka } = require('kafkajs');

const kafkaBrokers = process.env.KAFKA_BROKERS || 'kafka:9092';

const kafka = new Kafka({
  brokers: [kafkaBrokers],
});

const admin = kafka.admin();

async function createMatchTopic(matchId) {
  await admin.connect();
  const topic = `match.${matchId}`;
  const topics = await admin.listTopics();

  if (!topics.includes(topic)) {
    await admin.createTopics({
      topics: [{ topic, numPartitions: 3, replicationFactor: 1 }],
    });
    console.log(`✅ Created Kafka topic: ${topic}`);
  } else {
    console.log(`ℹ️ Kafka topic already exists: ${topic}`);
  }

  await admin.disconnect();
}

module.exports = { createMatchTopic };
