// Email consumer
const emailIntegration = require("./email.integration");

const process = async (event) => {

  console.log("Email consumer received event");

  await emailIntegration.send(event);

};

module.exports = {
  process
};