export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(200).send("OK");
  }

  try {
    const update = req.body;

    if (!update.channel_post) {
      return res.status(200).send("OK");
    }

    const post = update.channel_post;

    const telegramUrl =
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/editMessageReplyMarkup`;

    const replyMarkup = {
      inline_keyboard: [
        [
          {
            text: "🚀 BIZ BILAN HOZIRQOQ BOG‘LANING",
            url: "https://t.me/Defast_cargo"
          }
        ]
      ]
    };

    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: post.chat.id,
        message_id: post.message_id,
        reply_markup: replyMarkup
      })
    });

    const result = await response.json();

    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: error.message
    });
  }
}
