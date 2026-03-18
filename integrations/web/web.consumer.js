// Web notification consumer
const webIntegration = require("./web.integration");

const process = async (event) => {

  console.log("Web consumer received event");

  await webIntegration.send(event);

};

module.exports = {
  process
};