// Import Playwright's test function and assertion helpers.
import { test, expect } from "@playwright/test";

// Import resolve to build an absolute path to the local chatbot page.
import { resolve } from "node:path";

// Import pathToFileURL to turn that path into a browser-openable file URL.
import { pathToFileURL } from "node:url";

// Define a browser test and receive its page fixture.
test("user can send a message and receive a reply", async ({ page }) => {
  // Find chatbot.html relative to the project folder.
  const chatbotPath = resolve(process.cwd(), "test-app/chatbot.html");

  // Convert the Windows file path into a file:// URL.
  const chatbotUrl = pathToFileURL(chatbotPath).href;

  // Open the local chatbot page in the test browser.
  await page.goto(chatbotUrl);

  // Locate the message input by its visible label.
  const messageBox = page.getByRole("textbox", { name: "Message" });

  // Locate the conversation section by its accessible name.
  const conversation = page.getByRole("region", { name: "Conversation" });

  // Locate the button the user presses to submit a message.
  const sendButton = page.getByRole("button", { name: "Send" });

  // Enter the sample message into the input.
  await messageBox.fill("Hello");

  // Submit the message by clicking Send.
  await sendButton.click();

  // Verify the user's message appears in the conversation.
  await expect(conversation).toContainText("You: Hello");

  // Verify the chatbot's reply appears too.
  await expect(conversation).toContainText(
    "Chatbot: Hi, How are you doing today?",
  );

  // Verify the app clears the input after sending.
  await expect(messageBox).toHaveValue("");
}); // Close the test definition.

// Define a test for submitting an empty message.
test("empty message is not added to the conversation", async ({ page }) => {
  // Find the chatbot page in the project folder.
  const chatbotPath = resolve(process.cwd(), "test-app/chatbot.html");

  // Convert the file path into a URL the browser can open.
  const chatbotUrl = pathToFileURL(chatbotPath).href;

  // Open the chatbot page.
  await page.goto(chatbotUrl);

  // Find the message input.
  const messageBox = page.getByRole("textbox", { name: "Message" });

  // Find the conversation area.
  const conversation = page.getByRole("region", { name: "Conversation" });

  // Leave the message input empty.
  await messageBox.fill("");

  // Click Send with no message entered.
  await page.getByRole("button", { name: "Send" }).click();

  // Check that no message or reply was added.
  await expect(conversation.locator("p")).toHaveCount(0);
});
// End the test.

// Define a test for clearing the conversation.
test("user can clear the conversation", async ({ page }) => {
  // Find the chatbot page in the project folder.
  const chatbotPath = resolve(process.cwd(), "test-app/chatbot.html");

  // Convert the file path into a URL the browser can open.
  const chatbotUrl = pathToFileURL(chatbotPath).href;

  // Open the chatbot page.
  await page.goto(chatbotUrl);

  // Find the message input.
  const messageBox = page.getByRole("textbox", { name: "Message" });

  // Find the conversation area.
  const conversation = page.getByRole("region", { name: "Conversation" });

  // Type a message to create a conversation.
  await messageBox.fill("Hello");

  // Send the message.
  await page.getByRole("button", { name: "Send" }).click();

  // Confirm that the sent message appears before clearing.
  await expect(conversation).toContainText("You: Hello");

  // Click the button that clears the conversation.
  await page.getByRole("button", { name: "Clear conversation" }).click();

  // Confirm that no messages remain.
  await expect(conversation.locator("p")).toHaveCount(0);
});
// End the test.

// Define a test for a message containing only spaces.
test("whitespace-only message is not added", async ({ page }) => {
  // Find the chatbot page in the project folder.
  const chatbotPath = resolve(process.cwd(), "test-app/chatbot.html");

  // Convert the file path into a URL the browser can open.
  const chatbotUrl = pathToFileURL(chatbotPath).href;

  // Open the chatbot page.
  await page.goto(chatbotUrl);

  // Find the message input.
  const messageBox = page.getByRole("textbox", { name: "Message" });

  // Find the conversation area.
  const conversation = page.getByRole("region", { name: "Conversation" });

  // Enter spaces without any other characters.
  await messageBox.fill("   ");

  // Click Send.
  await page.getByRole("button", { name: "Send" }).click();

  // Check that no message or reply was added.
  await expect(conversation.locator("p")).toHaveCount(0);
});
// End the test.

// Verify that the chatbot provides the correct return policy.
test("chatbot returns accurate return policy information", async ({ page }) => {
  // Find the chatbot HTML file.
  const chatbotPath = resolve(process.cwd(), "test-app/chatbot.html");

  // Convert the file path into a browser-accessible URL.
  const chatbotUrl = pathToFileURL(chatbotPath).href;

  // Open the chatbot in the browser.
  await page.goto(chatbotUrl);

  // Locate the message input field.
  const messageBox = page.getByRole("textbox", { name: "Message" });

  // Locate the conversation area.
  const conversation = page.getByRole("region", { name: "Conversation" });

  // Enter a question about the return policy.
  await messageBox.fill("What is your return policy?");

  // Click the Send button.
  await page.getByRole("button", { name: "Send" }).click();

  // Verify that the chatbot provides the correct response.
  await expect(conversation).toContainText(
    "Chatbot: You can return items within 30 days of purchase.",
  );
});

// Verify fallback response for unsupported questions.
test("chatbot provides fallback for unsupported questions", async ({
  page,
}) => {
  // Find the chatbot HTML file.
  const chatbotPath = resolve(process.cwd(), "test-app/chatbot.html");

  // Convert the file path into a browser-accessible URL.
  const chatbotUrl = pathToFileURL(chatbotPath).href;

  // Open the chatbot.
  await page.goto(chatbotUrl);

  // Locate the message input field.
  const messageBox = page.getByRole("textbox", { name: "Message" });

  // Locate the conversation area.
  const conversation = page.getByRole("region", { name: "Conversation" });

  // Enter an unsupported question.
  await messageBox.fill("Do you offer free shipping?");

  // Click the Send button.
  await page.getByRole("button", { name: "Send" }).click();

  // Verify the chatbot provides the expected fallback response.
  await expect(conversation.locator("p").last()).toHaveText(
    "Chatbot: Sorry, I don't have information about that.",
  );
});

// Verify clarification response for ambiguous questions.
test("chatbot asks for clarification for ambiguous input", async ({ page }) => {
  // Find the chatbot HTML file.
  const chatbotPath = resolve(process.cwd(), "test-app/chatbot.html");

  // Convert the file path into a browser-accessible URL.
  const chatbotUrl = pathToFileURL(chatbotPath).href;

  // Open the chatbot.
  await page.goto(chatbotUrl);

  // Locate the message input field.
  const messageBox = page.getByRole("textbox", { name: "Message" });

  // Locate the conversation area.
  const conversation = page.getByRole("region", { name: "Conversation" });

  // Enter an ambiguous question.
  await messageBox.fill("How long does it take?");

  // Click the Send button.
  await page.getByRole("button", { name: "Send" }).click();

  // Verify the chatbot asks for clarification.
  await expect(conversation.locator("p").last()).toHaveText(
    "Chatbot: Could you please clarify what you mean?",
  );
});
