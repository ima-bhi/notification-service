// Notification controller logic
const { publishEvent } = require("../kafka/producer");

const publishNotification = async (req, res) => {

  const event = req.body;

  await publishEvent("notification-events", event);

  res.json({
    status: "Notification event published"
  });

};

module.exports = {
  publishNotification
};