# API Documentation:

This document provides a detailed overview of the API endpoints for the SafeMate application. All endpoints are prefixed with `/api` and are designed to be accessed via `POST` requests.

## Rewrite Endpoint:

### POST `/api/rewrite`:
This endpoint is used to rewrite or filter offensive text using the SafeText AI feature. It accepts a JSON payload containing the text to be processed and the desired mode of operation.

#### Request Body:
- **text** (string, required): The input text that needs to be rewritten or filtered.
- **mode** (string, required): The operation mode. It can be either `"rewrite"` to transform the text into a polite alternative or `"filter"` to remove harmful content.

#### Example Request:
```json
{
  "text": "Your offensive text here.",
  "mode": "rewrite"
}
```

#### Response:
The endpoint returns a JSON object containing the processed text and any relevant metadata.

![SafeText API Rewrite Example](../visuals/SafeMateSafeTextAIRewriteProfanityTextWithReason.png)

The rewrite endpoint transforms offensive language into respectful alternatives with explanations of the changes made.

## Chat Endpoint:

### POST `/api/chat`:
This endpoint facilitates communication with the AI-Companion. It accepts a user's message, the desired conversational mood, and an optional session ID for maintaining context.

#### Request Body:
- **message** (string, required): The user's message to the AI-Companion.
- **mood** (string, required): The desired mood for the conversation. Supported values are `"empathy"`, `"mindfulness"`, and `"motivation"`.
- **sessionId** (string, optional): An identifier for the chat session, used to maintain conversational history and context.

#### Example Request:
```json
{
  "message": "I'm feeling a bit down today.",
  "mood": "empathy",
  "sessionId": "user123-session456"
}
```

#### Response:
The endpoint returns a JSON object containing the AI's response and the current session ID.

![AI-Companion Chat Examples](../visuals/SafeMateAICompanionEmpathyMode.png)

The chat endpoint supports different mood modes to provide personalized emotional support and guidance to users.

## Story Endpoint:

### POST `/api/story`:
This endpoint is used to generate or continue an interactive story with the StoryShield feature. It can be used to start a new story based on a theme or to advance an existing story by selecting a choice.

#### Request Body:
- **theme** (string, optional): The theme for a new story. This is required when starting a new narrative.
- **nodeId** (string, optional): The ID of the current story node. This is used to identify the user's position in the story.
- **choiceId** (string, optional): The ID of the choice selected by the user. This is used to advance the story to the next node.

#### Example Request (New Story):
```json
{
  "theme": "A story about cyberbullying."
}
```

#### Example Request (Continue Story):
```json
{
  "nodeId": "storyNode-abc",
  "choiceId": "choice-xyz"
}
```

#### Response:
The endpoint returns a JSON object containing the next story node, including the text and available choices.

![StoryShield Interactive Stories](../visuals/SafeMateStorySheildOnlineHarassmentOnRedditStory.png)

The story endpoint generates interactive narratives with branching paths that teach online safety concepts through engaging storytelling and moral lessons.
