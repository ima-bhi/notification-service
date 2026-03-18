// Kafka producer implementation
const kafka = require("./kafka");

const producer = kafka.producer();

const connectProducer = async () => {
  await producer.connect();
  console.log("Kafka Producer Connected");
};

const publishEvent = async (topic, event) => {

  await producer.send({
    topic,
    messages: [
      {
        key: event.id,
        value: JSON.stringify(event)
      }
    ]
  });

};

module.exports = {
  connectProducer,
  publishEvent
};