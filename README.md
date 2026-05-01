# Tamtakos Bot

A private Discord user app that provides payment information through slash commands. Works as a user-installed app!

## Commands

- `/ltc` - Returns LTC wallet address
- `/paypal` - Returns PayPal email address

## Setup Instructions

### 1. Create a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name
3. Go to the "Bot" section and click "Add Bot"
4. Under the bot's token section, click "Reset Token" and copy it
5. Go back to "General Information" and copy your "Application ID" (this is your CLIENT_ID)

### 2. Configure Bot Permissions

1. In the Developer Portal, go to "Installation"
2. Under "Installation Contexts", enable:
   - **Guild Install** (for server installation)
   - **User Install** (for user app installation) ✓ Important!
3. Under "Default Install Settings", set:
   - Scopes: `applications.commands`
   - Permissions: None needed (or minimal)

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

1. Rename `.env.example` to `.env` (or edit the existing `.env` file)
2. Add your bot token and client ID:

```
DISCORD_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id_here
```

### 5. Run the Bot

```bash
npm start
```

### 6. Install the Bot

**As a User App (Recommended):**
1. Go to your application in the Developer Portal
2. Go to "Installation" → "Install Link"
3. Select "User Install" 
4. Copy the generated URL and open it in your browser
5. Authorize the app for your account

**Or as a Server Bot:**
1. Go to OAuth2 → URL Generator
2. Select scopes: `applications.commands`
3. Copy the generated URL and open it in your browser
4. Select a server to add the bot to

## Usage

Once installed, you can use the commands anywhere:
- In any server where the bot is installed
- In DMs with the bot
- In group DMs

Type `/ltc` or `/paypal` and the bot will respond with the payment information (only visible to you).

## Features

- ✅ User-installed app commands (works across all servers)
- ✅ Ephemeral responses (only you can see the payment info)
- ✅ Works in DMs and servers
- ✅ Simple and lightweight

## Security Note

The responses are set to `ephemeral: true`, meaning only the person who runs the command can see the payment information.
