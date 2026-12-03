
export const createContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, email and message are required."
      });
    }

    const result = await req.db.prepare(`
      INSERT INTO contact_messages (name, email, subject, message)
      VALUES (?, ?, ?, ?)
    `).bind(
      name.trim(),
      email.trim(),
      typeof subject === "string" ? subject.trim() || null : null,
      message.trim()
    ).run();

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully!",
      id: result.meta.last_row_id
    });

  } catch (error) {
    console.error("Contact form error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send message."
    });
  }
};


// GET ALL CONTACT MESSAGES
export const getContactMessages = async (req, res) => {
  try {
    const result = await req.db.prepare(`
      SELECT id, name, email, subject, message, status, created_at
      FROM contact_messages
      ORDER BY created_at DESC
    `).all();

    const messages = result.results.map((item) => ({
      ...item,
      read: item.status === "read",
      date: item.created_at
    }));

    return res.json({
      success: true,
      messages
    });

  } catch (error) {
    console.error("Fetch messages error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch messages."
    });
  }
};


// MARK MESSAGE AS READ
export const markContactMessageRead = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID."
      });
    }

    const result = await req.db.prepare(`
      UPDATE contact_messages
      SET status = 'read'
      WHERE id = ?
    `).bind(id).run();

    if (!result.meta.changes) {
      return res.status(404).json({
        success: false,
        message: "Message not found."
      });
    }

    return res.json({
      success: true,
      message: "Message marked as read."
    });

  } catch (error) {
    console.error("Mark read error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update message."
    });
  }
};


// DELETE CONTACT MESSAGE
export const deleteContactMessage = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID."
      });
    }

    const result = await req.db.prepare(`
      DELETE FROM contact_messages
      WHERE id = ?
    `).bind(id).run();

    if (!result.meta.changes) {
      return res.status(404).json({
        success: false,
        message: "Message not found."
      });
    }

    return res.json({
      success: true,
      message: "Message deleted successfully."
    });

  } catch (error) {
    console.error("Delete message error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete message."
    });
  }
};
