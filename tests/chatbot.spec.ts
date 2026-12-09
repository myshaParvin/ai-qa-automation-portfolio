import { test, expect } from "@playwright/test";

// Import Playwright's test runner and check functions.
import { resolve } from "node:path";

// Import a helper that builds a full file path.
import { pathToFileURL } from "node:url";

// Import a helper that converts a file path into a browser URL.

test("user can send a message and receive a reply", async ({ page }) => {
  // Define a test and give it a browser page to use.
  const chatbotFile = pathToFileURL(
    resolve(process.cwd(), "test-app/chatbot.html"),
  ).href;

  // Build a browser-friendly URL for chatbot.html in this project.

  await page.goto(chatbotFile);

  // Open the local chatbot page in the browser.

  const messageBox = page.getByRole("textbox", { name: "Message" }); // Find the text box using its label.
  const conversation = page.getByRole("region", { name: "Conversation" }); // Find the conversation area using its accessible name.

  await messageBox.fill("Hello"); // Type Hello into the message box.
  await page.getByRole("button", { name: "Send" }).click(); // Find and click the Send button.

  await expect(conversation).toContainText("You: Hello"); // Check that the conversation shows the message you sent.
  await expect(conversation).toContainText("Chatbot: Thanks for chatting!"); // Check that the chatbot's reply appears.
  await expect(messageBox).toHaveValue(""); // Check that the message box was cleared after sending.
}); // End the test.
