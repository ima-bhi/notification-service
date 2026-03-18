// SMS consumer
const smsIntegration = require("./sms.integration");

const process = async (event) => {

  console.log("SMS consumer received event");

  await smsIntegration.send(event);

};

module.exports = {
  process
};