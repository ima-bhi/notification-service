// Kafka initialization
const { connectProducer } = require("./producer");
const { startRouterConsumer } = require("./routerConsumer");

const initKafka = async () => {

  await connectProducer();

  await startRouterConsumer();

  console.log("Kafka Initialized");

};

module.exports = initKafka;