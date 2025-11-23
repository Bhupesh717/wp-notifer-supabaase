const fs = require("fs");
const path = require("path");

const filePath = path.resolve("/tmp/schedule-settings.json");

exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers };
  }

  if (event.httpMethod === "GET") {
    try {
      if (!fs.existsSync(filePath)) {
        return { statusCode: 200, headers, body: JSON.stringify({ scheduleTime: "10:00" }) };
      }
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
      return { statusCode: 200, headers, body: JSON.stringify(data) };
    } catch (err) {
      return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
    }
  }

  if (event.httpMethod === "POST") {
    try {
      const body = JSON.parse(event.body || "{}");
      const { time } = body;
      if (!time) {
        return { statusCode: 400, headers, body: JSON.stringify({ error: "Missing 'time'" }) };
      }

      fs.writeFileSync(filePath, JSON.stringify({ scheduleTime: time }));
      return { statusCode: 200, headers, body: JSON.stringify({ message: `Schedule updated to ${time}` }) };
    } catch (err) {
      return { statusCode: 500, headers, body: JSON.stringify({ error: err.message }) };
    }
  }

  return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
};
