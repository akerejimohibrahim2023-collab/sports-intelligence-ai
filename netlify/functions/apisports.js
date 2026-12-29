exports.handler = async function () {
  const apiKey = process.env.API_SPORTS_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        message: "API key is missing."
      })
    };
  }

  try {
    const response = await fetch(
      "https://v3.football.api-sports.io/status",
      {
        headers: {
          "x-apisports-key": apiKey
        }
      }
    );

    const data = await response.json();

    return {
      statusCode: response.status,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        success: response.ok,
        message: response.ok
          ? "API-SPORTS connected successfully!"
          : "API connection failed.",
        data
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        message: "Could not reach API-SPORTS."
      })
    };
  }
};
