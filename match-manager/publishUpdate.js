// match-manager/publishUpdate.js
const { Kafka } = require('kafkajs');

const kafkaBrokers = process.env.KAFKA_BROKERS || 'kafka:9092';

const kafka = new Kafka({ brokers: [kafkaBrokers] });

async function publishUpdate(matchId, message) {
  const topic = `match.${matchId}`;
  const producer = kafka.producer();

  try {
    await producer.connect();
    await producer.send({
      topic,
      messages: [{ value: message }],
    });
    console.log(`✅ Message sent to ${topic}: "${message}"`);
  } catch (err) {
    console.error('❌ Error publishing message:', err.message);
  } finally {
    await producer.disconnect();
  }
}

// CLI usage: node publishUpdate.js <matchId> <message>
if (require.main === module) {
  const [matchId, ...rest] = process.argv.slice(2);
  const message = rest.join(' ');

  if (!matchId || !message) {
    console.error('Usage: node publishUpdate.js <matchId> <message>');
    process.exit(1);
  }

  publishUpdate(matchId, message);
}

module.exports = { publishUpdate };
