// ✅ Fix for node-fetch in CommonJS
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

exports.handler = async () => {
  const { ONESIGNAL_APP_ID, ONESIGNAL_REST_API_KEY, WORDPRESS_URL, DEFAULT_THUMBNAIL_URL } = process.env;

  if (!ONESIGNAL_APP_ID || !ONESIGNAL_REST_API_KEY || !WORDPRESS_URL) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Missing environment variables" }),
    };
  }

  try {
    // 1️⃣ Fetch posts from WordPress
    const response = await fetch(`${WORDPRESS_URL}/wp-json/wp/v2/posts?_embed&per_page=100`);
    const posts = await response.json();

    if (!Array.isArray(posts) || posts.length === 0) {
      return { statusCode: 404, body: JSON.stringify({ error: "No posts found" }) };
    }

    // 2️⃣ Pick a random post
    const post = posts[Math.floor(Math.random() * posts.length)];
    const title = post.title?.rendered?.replace(/<[^>]+>/g, "") || "Untitled";
    const excerpt = post.excerpt?.rendered?.replace(/<[^>]+>/g, "") || "Check out our latest post!";
    const url = post.link;
    const image =
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      DEFAULT_THUMBNAIL_URL ||
      "https://via.placeholder.com/512x512.png?text=New+Post";

    // 3️⃣ Send notification through OneSignal
    const payload = {
      app_id: ONESIGNAL_APP_ID,
      included_segments: ["All"],
      headings: { en: title },
      contents: { en: excerpt },
      url,
      big_picture: image,
      chrome_web_image: image,
    };

    const oneSignalRes = await fetch("https://onesignal.com/api/v1/notifications", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${ONESIGNAL_REST_API_KEY}`,
      },
      body: JSON.stringify(payload),
    });

    const result = await oneSignalRes.json();

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Notification sent successfully",
        post: { title, url, image },
        onesignal: result,
      }),
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
  }
};
