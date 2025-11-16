# Installation and Setup Guide:

This guide provides detailed instructions on how to install, configure, and run the SafeMate application on your local machine. Following these steps will help you set up a complete development environment.

## Prerequisites:

Before you begin the installation process, please ensure that your system meets the following requirements:

- **Node.js**: You must have Node.js version 18 or a more recent version installed. This is essential for running both the client and server.
- **MongoDB**: While this is an optional component, it is recommended for enabling data persistence. You can use a local installation of MongoDB or a cloud-based service like MongoDB Atlas. The application is designed to function without a database connection by using an in-memory fallback.
- **Google Gemini API Key**: A valid API key from Google is required to use the AI-powered features of the application. You can obtain a key by visiting the Google AI Studio website.

## Installation Steps:

The installation process is divided into two main parts: setting up the server and setting up the client.

### Server Setup:
1.  **Navigate to the Server Directory**: Open your terminal and change your current directory to the `server` folder within the project.
2.  **Install Dependencies**: Run the command `npm install` to download and install all the necessary packages and libraries for the backend.
3.  **Configure Environment Variables**: Create a new file named `.env` in the `server` directory. This file will store your sensitive configuration details. Add the following variables to it:
    -   `MONGO_URI`: Your MongoDB connection string (e.g., `mongodb://localhost:27017/safemate`).
    -   `GEMINI_API_KEY`: Your Google Gemini API key.
    -   `PORT`: The port number on which the server will listen for requests (e.g., `4000`).
    -   `CLIENT_ORIGIN`: The URL of the client application to be granted access (e.g., `http://localhost:5173`).

### Client Setup:
1.  **Navigate to the Client Directory**: In your terminal, change your current directory to the `client` folder.
2.  **Install Dependencies**: Run the command `npm install` to install all the required packages for the frontend application.

## Running the Application:

To run the application, you will need to start both the backend server and the frontend client in separate terminal sessions.

### Starting the Server:
1.  **Open a Terminal**: Launch a new terminal window.
2.  **Navigate to the Server Directory**: Change your directory to the `server` folder.
3.  **Start the Server**: Execute the command `npm run dev`. This will start the server in development mode with automatic reloading.
4.  **Verify Server Status**: The server should now be running and accessible at the address specified by your `PORT` variable (e.g., `http://localhost:4000`).

### Starting the Client:
1.  **Open a Second Terminal**: Launch another terminal window.
2.  **Navigate to the Client Directory**: Change your directory to the `client` folder.
3.  **Start the Client**: Execute the command `npm run dev`. This will start the Vite development server for the client application.
4.  **Access the Application**: You can now open your web browser and navigate to `http://localhost:5173` to use the SafeMate application.

## Visual Demonstrations:

![SafeText Rewrite](../visuals/SafeMateSafeTextAIRewriteProfanityTextWithReason.png)

This screenshot shows the SafeText rewrite screen used during development and testing.

![AI Companion Conversation](../visuals/SafeMateAICompanionEmpathyMode.png)

This screenshot shows the AI-Companion chat UI as seen during local development.
