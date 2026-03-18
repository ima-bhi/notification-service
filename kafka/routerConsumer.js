// Kafka consumer router
const kafka = require("./kafka");

const emailConsumer = require("../integrations/email/email.consumer");
const smsConsumer = require("../integrations/sms/sms.consumer");
const pushConsumer = require("../integrations/push/push.consumer");
const webConsumer = require("../integrations/web/web.consumer");

const consumer = kafka.consumer({
  groupId: "notification-router-group"
});

const startRouterConsumer = async () => {

  await consumer.connect();

  await consumer.subscribe({
    topic: "notification-events",
    fromBeginning: false
  });

  console.log("Router Consumer Started");

  await consumer.run({

    eachMessage: async ({ message }) => {

      const event = JSON.parse(message.value.toString());

      for (const channel of event.channels) {

        switch (channel) {

          case "email":
            await emailConsumer.process(event);
            break;

          case "sms":
            await smsConsumer.process(event);
            break;

          case "push":
            await pushConsumer.process(event);
            break;

          case "web":
            await webConsumer.process(event);
            break;

        }

      }

    }

  });

};

module.exports = {
  startRouterConsumer
};