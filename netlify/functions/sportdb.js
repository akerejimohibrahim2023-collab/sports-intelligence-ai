exports.handler = async function () {
  const apiKey = process.env.SPORTDB_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        message: "API key is not configured."
      })
    };
  }

  try {
    const response = await fetch(
      "https://sportdb.io/v1/me",
      {
        headers: {
          "X-API-Key": apiKey
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: response.status,
        body: JSON.stringify({
          success: false,
          message: "SportDB authentication failed.",
          details: data.errors || data.message || "Check API account."
        })
      };
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        success: true,
        message: "SportDB connected successfully!",
        account: data.response || data.data || data
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        message: "Could not reach SportDB."
      })
    };
  }
};
