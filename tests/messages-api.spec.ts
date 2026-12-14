// Import Playwright's test function and its assertion helper.
import { test, expect } from "@playwright/test";

// Keep the local exercise out of normal runs when the practice API is off.
test.skip(
  !process.env.CHAT_API_URL,
  "Set CHAT_API_URL to run the local exercise.",
);

// Use request to send HTTP calls directly, just as page controlled the browser yesterday.
test("GET /messages/1 returns the correct conversation", async ({
  request,
}) => {
  // Ask the practice API for message 1.
  const response = await request.get(`${process.env.CHAT_API_URL}/messages/1`);

  // Verify that the request succeeded.
  expect(response.status()).toBe(200);

  // Convert the JSON body into an object so we can check its fields.
  const body = await response.json();

  // Check that we received the record we asked for.
  expect(body.id).toBe(1);

  // Compare the original message with the value we saw in SQLite.
  expect(body.message).toBe("Hello");

  // Compare the reply with the value we saw in SQLite.
  expect(body.reply).toBe("Thanks for chatting!");
});

// Define a test to verify message ID 3.
test("GET /messages/3 returns the message and its creator", async ({
  request,
}) => {
  // Send a GET request for message ID 3.
  const response = await request.get(`${process.env.CHAT_API_URL}/messages/3`);

  // Verify that the API returns 200 OK.
  expect(response.status()).toBe(200);

  // Convert the JSON response into a JavaScript object.
  const body = await response.json();

  // Verify the message ID.
  expect(body.id).toBe(3);

  // Verify the message content.
  expect(body.message).toBe("Good night");

  // Verify the chatbot reply.
  expect(body.reply).toBe("Thanks for chatting!");

  // Verify who created the message.
  expect(body.created_by).toBe("Mysha");
});

// Define a negative test for a nonexistent message.
test("GET /messages/999 returns 404", async ({ request }) => {
  // Send a GET request using a nonexistent message ID.
  const response = await request.get(
    `${process.env.CHAT_API_URL}/messages/999`,
  );

  // Verify that the API returns 404 Not Found.
  expect(response.status()).toBe(404);

  // Convert the JSON response into a JavaScript object.
  const body = await response.json();

  // Verify that the correct error message is returned.
  expect(body.error).toBe("Message not found");
});
