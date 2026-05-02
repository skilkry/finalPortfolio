async function fetchDiscordData() {
    const id = CONFIG.DISCORD_ID;
    const nameEl = document.getElementById('discord-name');
    const tagEl = document.getElementById('discord-tag');
    const avatarEl = document.getElementById('discord-avatar');
    const statusEl = document.getElementById('discord-status');
    const activityEl = document.getElementById('discord-custom-status');

    try {
        const response = await fetch(`https://api.lanyard.rest/v1/users/${id}`);
        const { data } = await response.json();

        if (data) {
            const { discord_user, discord_status, activities } = data;

            nameEl.textContent = discord_user.display_name || discord_user.username;
            tagEl.textContent = `@${discord_user.username}`;

            const avatarHash = discord_user.avatar;
            if (avatarHash) {
                avatarEl.src = `https://cdn.discordapp.com/avatars/${id}/${avatarHash}.png?size=256`;
            } else {
                const isNewUserSystem = !discord_user.discriminator || discord_user.discriminator === "0";
                const defaultAvatarIndex = isNewUserSystem
                    ? Number(BigInt(id) >> 22n) % 6
                    : discord_user.discriminator % 5;
                avatarEl.src = `https://cdn.discordapp.com/embed/avatars/${defaultAvatarIndex}.png`;
            }

            statusEl.className = `status-indicator ${discord_status}`;

            const customStatus = activities.find(a => a.type === 4);
            if (customStatus && customStatus.state) {
                activityEl.textContent = customStatus.state;
            } else {
                const playing = activities.find(a => a.type === 0);
                activityEl.textContent = playing ? `Jugando a ${playing.name}` : 'Durmiendo...';
            }
        }
    } catch (error) {
        nameEl.textContent = 'Error';
        activityEl.textContent = 'No se pudo conectar con Discord';
    }
}

function initDiscord() {
    fetchDiscordData();
    setInterval(fetchDiscordData, 60000);
}
