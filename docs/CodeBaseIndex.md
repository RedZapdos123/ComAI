# Codebase Index:

## Project Structure:

The ComAI project is organized into two main directories: `server` and `client`. This separation ensures a clean and maintainable codebase, with a clear distinction between backend and frontend logic.

### Server Directory:
The `server` directory contains all backend-related files, including the Express application entry point, API routes, database models, and utility libraries.

- **index.js**: This is the main entry point for the Express server. It initializes the application, sets up middleware, establishes database connections, and defines the API routes.
- **package.json**: This file lists all dependencies and scripts required for the server, including Express, Mongoose, and the Google Gemini API client.
- **routes/**: This directory contains the API route handlers for the different features of the application.
  - **rewrite.js**: Handles requests for the SafeText AI, processing text for rewriting or filtering.
  - **chat.js**: Manages the AI-Companion chat functionality, including mood selection and session management.
  - **story.js**: Powers the StoryShield feature, generating and advancing interactive stories.
- **models/**: This directory defines the Mongoose schemas for the database.
  - **Conversation.js**: Stores chat and SafeText interaction history for persistence.
  - **StoryNode.js**: Represents a node in a branching story, including text and choices.
- **lib/**: This directory contains utility libraries and clients for external services.
  - **geminiClient.js**: Integrates with the Google Gemini API, handling all AI-related requests.
  - **moderation.js**: Implements content safety checks and crisis detection.
  - **diffUtil.js**: Provides functionality for highlighting differences between text strings.
- **middleware/**: This directory contains custom middleware for the Express application.
  - **rateLimiter.js**: Implements rate limiting to protect the API from abuse.
  - **errorHandler.js**: Provides a centralized error-handling mechanism for the application.

### Client Directory:
The `client` directory contains all frontend-related files, including the main application component, UI components, and API client.

- **index.html**: The main HTML file that serves as the entry point for the React application.
- **package.json**: This file lists all dependencies and scripts for the client, including React, Vite, and Tailwind CSS.
- **vite.config.js**: The configuration file for Vite, which is used for frontend development and bundling.
- **tailwind.config.js**: The configuration file for Tailwind CSS, defining the application's color theme and styling.
- **src/**: This directory contains the source code for the React application.
  - **main.jsx**: The main entry point for the React application, where the root component is rendered.
  - **App.jsx**: The main application component, which routes to the different feature components.
  - **components/**: This directory contains the reusable UI components for the application.
    - **SafeText.jsx**: The component for the SafeText AI feature.
    - **Companion.jsx**: The component for the AI-Companion chat interface.
    - **StoryShield.jsx**: The component for the StoryShield interactive story feature.
  - **api/**: This directory contains the API client for making requests to the backend.
    - **apiClient.js**: An Axios instance configured for communicating with the server.
  - **styles/**: This directory contains the global CSS styles for the application.
    - **globals.css**: The main stylesheet, which includes Tailwind CSS imports and custom styles.

  ## Visual Demonstrations:

![SafeText Rewrite](../visuals/SafeMateSafeTextAIRewriteProfanityTextWithReason.png)

This screenshot shows the SafeText rewrite output with the reasoning provided by the AI.

![SafeText Filter](../visuals/SafeMateSafeTextAIFilterForProfanityTextWithReason.png)

This screenshot shows the SafeText filter removing or masking harmful content.

![AI Companion Empathy Mode](../visuals/SafeMateAICompanionEmpathyMode.png)

This screenshot shows the AI-Companion in empathy mode with a sample conversation.

![AI Companion Motivation Mode](../visuals/SafeMateAICompanionMotivationMode.png)

This screenshot shows the AI-Companion in motivation mode with suggested replies.

![StoryShield Example](../visuals/SafeMateStorySheildOnlineHarassmentOnRedditStory.png)

This screenshot shows a StoryShield branching scenario about online harassment.

![StoryShield End Moral](../visuals/SafeMateStoryShieldEndMoralSection.png)

This screenshot shows the StoryShield end node with the moral and educational notes.

