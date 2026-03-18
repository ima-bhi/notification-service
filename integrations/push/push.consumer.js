// Push notification consumer
const pushIntegration = require("./push.integration");

const process = async (event) => {

  console.log("Push consumer received event");

  await pushIntegration.send(event);

};

module.exports = {
  process
};