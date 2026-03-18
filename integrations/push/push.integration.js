// Push notification integration logic
const send = async (event) => {

  console.log("Sending PUSH to:", event.recipients.deviceToken);

};

module.exports = {
  send
};