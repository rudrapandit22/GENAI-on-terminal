# GENAI-on-Terminal

A command-line AI assistant built with Node.js that allows users to interact with an AI model directly from the terminal. The project integrates Mistral AI for conversational capabilities and Gmail API support for email-related automation.

## Features

* Chat with AI directly from the terminal
* Interactive command-line interface
* Mistral AI integration
* Gmail API integration
* OAuth 2.0 authentication
* Environment variable support for secure credential management
* Lightweight and easy to set up

## Tech Stack

* Node.js
* JavaScript
* Mistral AI
* Gmail API
* Google OAuth 2.0
* dotenv

## Project Structure

```text
GENAI-on-Terminal/
│
├── generateToken.js
├── index.js
├── mail.service.js
├── package.json
├── package-lock.json
├── .gitignore
└── .env
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/rudrapandit22/GENAI-on-terminal.git
cd GENAI-on-terminal
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory and add your credentials:

```env
MISTRAL_API_KEY=your_api_key
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REFRESH_TOKEN=your_refresh_token
GOOGLE_USER=your_email@gmail.com
```

## Generate Gmail OAuth Token

Run:

```bash
node generateToken.js
```

Complete the authentication process and save the generated refresh token.

## Start the Application

```bash
node index.js
```

## Example Usage

```text
You: Send an email to john@example.com

AI: Email drafted and sent successfully.
```

## Learning Objectives

This project helped in understanding:

* API Integration
* OAuth Authentication
* Environment Variables
* AI Model Integration
* Command Line Applications
* Asynchronous JavaScript

## Future Improvements

* Support for multiple AI providers
* Chat history storage
* Voice input support
* File attachment support
* Web dashboard
* Better error handling

## Author

Rudra Pandit

GitHub: https://github.com/rudrapandit22
