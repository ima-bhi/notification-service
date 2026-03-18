// Email integration logic
const send = async (event) => {

  console.log("Sending EMAIL to:", event.recipients.email);
  console.log("Subject:", event.subject);
  console.log("Message:", event.message);

};

module.exports = {
  send
};