## SafeMate Project Overview:

SafeMate is a comprehensive MERN stack application designed to promote online safety, empathy, and mindful communication through a suite of AI-powered tools. The project integrates three distinct features, each targeting a specific aspect of digital well-being. SafeText AI focuses on transforming potentially harmful text into respectful and polite communication. The AI-Companion serves as an empathetic chatbot, offering emotional support and mindfulness guidance. StoryShield provides an interactive learning experience, teaching users about online safety and digital citizenship through branching narratives. The application is built with a modern technology stack, ensuring a responsive and secure user experience.

## Core Features:

### SafeText AI:
SafeText AI is a sophisticated tool that rewrites offensive or inappropriate text into polite and respectful alternatives. It includes a filtering mode to remove harmful content and provides a word-level diff to highlight changes, making it an effective aid for mindful communication. The system incorporates pre and post-moderation checks to ensure the safety and appropriateness of the generated content.

![SafeText AI Rewrite Mode](../visuals/SafeMateSafeTextAIRewriteProfanityTextWithReason.png)

SafeText AI transforms offensive text into respectful communication with detailed explanations. The system highlights changes and provides reasoning for the transformation.

![SafeText AI Filter Mode](../visuals/SafeMateSafeTextAIFilterForProfanityTextWithReason.png)

The filtering mode removes harmful content while maintaining the core message, making it useful for cleaning up text before sharing.

### AI-Companion:
The AI-Companion is an empathetic chatbot designed to provide emotional support and mindfulness guidance. Users can select a mood, such as empathy, mindfulness, or motivation, to tailor the conversation to their needs. The chatbot features a real-time chat interface and includes crisis detection capabilities, automatically displaying resources if it detects high-risk content. Quick action buttons for common needs enhance the user experience, making it easy to access support.

![AI-Companion Empathy Mode](../visuals/SafeMateAICompanionEmpathyMode.png)

The empathy mode provides compassionate responses to emotional concerns and validates the user's feelings. This mode is ideal for users seeking understanding and support during difficult times.

![AI-Companion Motivation Mode](../visuals/SafeMateAICompanionMotivationMode.png)

The motivation mode offers encouraging messages and actionable advice to help users feel more positive and energized about their goals and challenges.

### StoryShield:
StoryShield is an interactive tool that generates branching stories about online safety and digital citizenship. Users are presented with multiple-choice scenarios that have tangible consequences, allowing them to learn in a safe and engaging environment. The application tracks story history and provides educational content, making it a powerful tool for teaching empathy and responsible online behavior.

![StoryShield Online Harassment Story](../visuals/SafeMateStorySheildOnlineHarassmentOnRedditStory.png)

StoryShield presents realistic scenarios about online challenges such as harassment and cyberbullying. Players make choices that demonstrate the consequences of different actions in digital spaces.

![StoryShield Moral Section](../visuals/SafeMateStoryShieldEndMoralSection.png)

The moral section at the end of each story reinforces key lessons about online safety and empathy. It provides reflection on the player's choices and their impact in the narrative.

## Technology Stack:

### Frontend:
The frontend is built using React 18 with Vite, ensuring a fast and efficient development experience. Styling is handled by Tailwind CSS, with a distinctive blue and yellow theme that creates a visually appealing and user-friendly interface. The frontend communicates with the backend via a secure API, with Axios used for making HTTP requests.

### Backend:
The backend is powered by Node.js and Express, providing a robust and scalable foundation for the application. MongoDB is used for data persistence, although the application is designed to function without it, offering an in-memory fallback for key features. The Google Gemini API is integrated for all AI-powered functionalities, with a secure client for handling API requests.

### Security:
Security is a key focus of the project, with multiple layers of protection implemented. Helmet.js is used to secure the application with various HTTP headers, while CORS is configured to allow requests only from trusted origins. Rate limiting is in place to prevent abuse, and a comprehensive content moderation system, including crisis detection, ensures a safe user experience. All AI-related API calls are handled on the server-side, preventing the exposure of sensitive keys to the client.
