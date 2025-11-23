// ✅ Fix for node-fetch in CommonJS
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

exports.handler = async () => {
  const SITE_URL = process.env.SITE_URL || process.env.URL;

  if (!SITE_URL) {
    console.error("Error: Missing SITE_URL or URL environment variable");
    return { statusCode: 500, body: JSON.stringify({ error: "Missing SITE_URL" }) };
  }

  try {
    console.log(`Attempting to trigger notification at: ${SITE_URL}/.netlify/functions/sendNotification`);
    const res = await fetch(`${SITE_URL}/.netlify/functions/sendNotification`);
    const data = await res.json();

    console.log("Scheduled notification sent:", data.post?.title);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Scheduled notification executed successfully.",
        postSent: data.post,
      }),
    };
  } catch (err) {
    console.error("Error triggering notification:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
};

// ✅ Schedule — every day at 10:00 AM IST (4:30 AM UTC)
exports.config = {
  schedule: "30 4 * * *",
};
