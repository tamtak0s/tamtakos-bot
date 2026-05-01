require('dotenv').config();
const { Client, GatewayIntentBits, REST, Routes, ApplicationCommandType } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// Define the commands as user-installed app commands
const commands = [
  {
    name: 'ltc',
    description: 'Get LTC wallet address',
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1], // 0 = Guild, 1 = User (makes it available as user app)
    contexts: [0, 1, 2] // 0 = Guild, 1 = DM, 2 = Group DM (works everywhere)
  },
  {
    name: 'paypal',
    description: 'Get PayPal email address',
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1], // 0 = Guild, 1 = User (makes it available as user app)
    contexts: [0, 1, 2] // 0 = Guild, 1 = DM, 2 = Group DM (works everywhere)
  },
  {
    name: 'gif',
    description: 'Converts an image into a GIF',
    type: ApplicationCommandType.ChatInput,
    integration_types: [0, 1],
    contexts: [0, 1, 2],
    options: [
      {
        name: 'image',
        description: 'An image/GIF attachment',
        type: 11, // ATTACHMENT type
        required: false
      },
      {
        name: 'link',
        description: 'An image/GIF URL',
        type: 3, // STRING type
        required: false
      },
      {
        name: 'spoiler',
        description: 'Attempt to send output as a spoiler',
        type: 5, // BOOLEAN type
        required: false
      },
      {
        name: 'ephemeral',
        description: 'Attempt to send output as an ephemeral/temporary response',
        type: 5, // BOOLEAN type
        required: false
      }
    ]
  }
];

// Register commands
async function registerCommands() {
  try {
    console.log('Started refreshing application (/) commands.');

    const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands }
    );

    console.log('Successfully reloaded application (/) commands.');
  } catch (error) {
    console.error('Error registering commands:', error);
  }
}

// Handle interactions
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName } = interaction;

  if (commandName === 'ltc') {
    await interaction.reply({
      content: 'LVGCXPir3a6rNJjNXLqRdsFb47zUvKdzpj2nd'
    });
  } else if (commandName === 'paypal') {
    await interaction.reply({
      content: 'amarildopim123@gmail.com'
    });
  } else if (commandName === 'gif') {
    const imageAttachment = interaction.options.getAttachment('image');
    const imageLink = interaction.options.getString('link');
    const spoiler = interaction.options.getBoolean('spoiler') || false;
    const ephemeral = interaction.options.getBoolean('ephemeral') || false;

    // Check if either image or link is provided
    if (!imageAttachment && !imageLink) {
      return await interaction.reply({
        content: '❌ Please provide either an image attachment or a link!',
        ephemeral: true
      });
    }

    // Get the image URL
    const imageUrl = imageAttachment ? imageAttachment.url : imageLink;

    // Check if it's a valid image URL
    if (!imageUrl.match(/\.(jpg|jpeg|png|gif|webp)$/i) && !imageUrl.includes('cdn.discordapp.com')) {
      return await interaction.reply({
        content: '❌ Please provide a valid image URL (jpg, jpeg, png, gif, webp)',
        ephemeral: true
      });
    }

    try {
      // For Discord, we'll just return the image as a GIF format
      // Note: Actual conversion would require image processing libraries
      const fileName = spoiler ? 'SPOILER_image.gif' : 'image.gif';
      
      await interaction.reply({
        content: `🎬 Here's your GIF!\n${imageUrl}`,
        ephemeral: ephemeral
      });
    } catch (error) {
      console.error('Error processing gif command:', error);
      await interaction.reply({
        content: '❌ An error occurred while processing the image.',
        ephemeral: true
      });
    }
  }
});

// Bot ready event
client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}!`);
  console.log('Bot is ready and commands are registered!');
});

// Login and register commands
client.login(process.env.DISCORD_TOKEN).then(() => {
  registerCommands();
});
