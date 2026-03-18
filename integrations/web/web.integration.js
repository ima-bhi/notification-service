// Web notification integration logic
const send = async (event) => {

  console.log("Sending WEB notification to user:", event.recipients.userId);

};

module.exports = {
  send
};