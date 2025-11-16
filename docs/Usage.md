# Usage Guide:

This guide provides instructions on how to set up, install, and run the SafeMate application. It is intended for developers who wish to run the project in a local environment.

## Prerequisites:

Before you begin, ensure you have the following installed on your system:
- **Node.js**: Version 18 or higher is required.
- **MongoDB**: This is optional. The application can run without a database connection, but for data persistence, a local or cloud-based MongoDB instance is recommended.
- **Google Gemini API Key**: You will need a valid API key from Google AI Studio to use the AI-powered features. You can obtain one from the official Google AI website.

## Installation:

### Server Setup:
1. Navigate to the `server` directory in your terminal.
2. Run `npm install` to install all the required dependencies for the backend.
3. Create a `.env` file in the `server` directory and add the following environment variables:
   - `MONGO_URI`: Your MongoDB connection string.
   - `GEMINI_API_KEY`: Your Google Gemini API key.
   - `PORT`: The port on which the server will run (e.g., 4000).
   - `CLIENT_ORIGIN`: The URL of the client application (e.g., http://localhost:5173).

### Client Setup:
1. Navigate to the `client` directory in your terminal.
2. Run `npm install` to install all the required dependencies for the frontend.

## Running the Application:

### Start the Server:
1. Open a terminal and navigate to the `server` directory.
2. Run the command `npm run dev` to start the backend server in development mode.
3. The server will be running on the port specified in your `.env` file (e.g., `http://localhost:4000`).

### Start the Client:
1. Open a second terminal and navigate to the `client` directory.
2. Run the command `npm run dev` to start the frontend development server.
3. The client application will be accessible at `http://localhost:5173`.

## Important Notes:

- **Prototype Status**: This application is a prototype and is intended for demonstration purposes only. It should not be used for medical, legal, or crisis support.
- **Moderation System**: The content moderation system is basic and should not be considered a comprehensive safety solution.
- **Crisis Support**: If you or someone you know is experiencing a mental health emergency, please contact a qualified professional or a crisis hotline.

## Security Features:

- **Server-Side API Calls**: The Google Gemini API key is stored securely on the server and is never exposed to the client.
- **Rate Limiting**: The API includes rate limiting to prevent abuse and ensure fair usage.
- **Content Moderation**: The system performs pre and post-generation checks to moderate content.
- **CORS Protection**: Cross-Origin Resource Sharing is configured to allow requests only from the specified client origin.
- **Helmet.js**: The application uses Helmet.js to set various security-related HTTP headers.

## Visual Demonstrations:

![SafeText Rewrite](../visuals/SafeMateSafeTextAIRewriteProfanityTextWithReason.png)

This screenshot shows how a rewritten text is presented in the client interface.

![SafeText Filter](../visuals/SafeMateSafeTextAIFilterForProfanityTextWithReason.png)

This screenshot shows the SafeText filter removing or masking harmful content.

![AI Companion Empathy Mode](../visuals/SafeMateAICompanionEmpathyMode.png)

This screenshot shows a sample empathetic reply from the AI-Companion.

![AI Companion Motivation Mode](../visuals/SafeMateAICompanionMotivationMode.png)

This screenshot shows the AI-Companion in motivation mode with suggested replies.

![StoryShield Example](../visuals/SafeMateStorySheildOnlineHarassmentOnRedditStory.png)

This screenshot shows a StoryShield scenario with choices for the user.

![StoryShield End Moral](../visuals/SafeMateStoryShieldEndMoralSection.png)

This screenshot shows the StoryShield end node with the moral and educational notes.

