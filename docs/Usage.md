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

## Using the Application:

### SafeText AI Feature:
SafeText AI helps users communicate more respectfully by rewriting or filtering offensive text. Simply enter your text, choose between rewrite or filter mode, and the AI will process it accordingly.

![SafeText AI Rewrite Feature](../visuals/SafeMateSafeTextAIRewriteProfanityTextWithReason.png)

The rewrite mode transforms offensive language into respectful communication while explaining the reasoning behind each change.

### AI-Companion Feature:
The AI-Companion offers emotional support through different mood modes. Select empathy, mindfulness, or motivation mode and chat with the AI for personalized guidance.

![AI-Companion Empathy Mode](../visuals/SafeMateAICompanionEmpathyMode.png)

The empathy mode provides compassionate responses to help users feel understood and supported during emotional challenges.

![AI-Companion Motivation Mode](../visuals/SafeMateAICompanionMotivationMode.png)

The motivation mode offers encouraging messages and practical advice to inspire positive action and personal growth.

### StoryShield Feature:
StoryShield creates interactive stories that teach online safety through engaging narratives. Make choices throughout the story and learn about the consequences of different actions.

![StoryShield Interactive Story](../visuals/SafeMateStorySheildOnlineHarassmentOnRedditStory.png)

StoryShield presents realistic scenarios about online challenges such as cyberbullying and harassment to build awareness and empathy.

![StoryShield Moral Lesson](../visuals/SafeMateStoryShieldEndMoralSection.png)

Each story concludes with a moral section that reinforces key lessons about online safety and the importance of respectful digital citizenship.
