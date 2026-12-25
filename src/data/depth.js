// Detailed menu paths, checks and support notes. Sources: research-notes (checked 2026-12-25).
const table = (head, rows) => ({ table: { head, rows } });
const send = (list, extra) => [{ list }, extra || 'Send these in one message. It lets us skip the first round of questions.'];

export const depth = {
'/setup/sideload-iptv-on-fire-stick/': [
  ['Which Fire TV model you own', [table(['Model', 'System', 'What it means here'], [
    ['Fire TV Stick HD (2026)', 'Vega OS', 'No outside apps. 8 GB of storage.'],
    ['Fire TV Stick 4K Select', 'Vega OS', 'No outside apps.'],
    ['Fire TV Stick 4K, 3rd generation', 'Vega OS', 'No outside apps. 8 GB of storage.'],
    ['Fire TV Stick 4K Plus', 'Fire OS', 'Downloader works. 8 GB of storage.'],
    ['4K Max, Cube and Fire TV sets', 'Fire OS', 'Downloader works.'],
  ]), 'The box art can look alike, so trust the version line on the About screen over the name on the carton.']],
  ['Settings worth knowing after install', [table(['Job', 'Menu path on Fire OS'], [
    ['Clear the player cache', 'Settings, Applications, Manage Installed Applications, the player'],
    ['See free space', 'Settings, My Fire TV, About, Storage'],
    ['Match the video frame rate', 'Settings, Display & Sounds, Display, Match Original Frame Rate'],
    ['Fix lip delay', 'Settings, Display & Sounds, Audio, AV Sync Tuning'],
  ]), 'Frame rate matching needs the video resolution set to Auto. If a menu is missing, check for a system update first.']],
  ['What to send us about a Fire Stick', send(['The model name from the About screen.', 'The software version line, so we know if it is Vega OS.', 'The step where the install stopped, with the words on screen.'])],
],
'/setup/iptv-on-google-tv-streamer/': [
  ['What the Streamer gives a player', ['Google lists 32 GB of storage and a built-in Ethernet port for this box. That leaves room for a long guide, and a cable avoids most Wi-Fi drops.']],
  ['Menu paths you will reuse', [table(['Job', 'Menu path'], [
    ['Clear cache', 'Settings, Apps, See all apps, your player, Clear cache'],
    ['Stop a frozen player', 'Settings, Apps, See all apps, your player, Force stop'],
    ['Check storage', 'Settings, System, Storage'],
    ['Frame rate matching', 'Settings, Display and sound, Match content frame rate'],
  ]), 'If the picture stutters after you turn frame rate matching on, set it back and compare the same channel.']],
  ['What to send us about a Streamer', send(['The player name and version.', 'Cable or Wi-Fi.', 'Whether other video apps play normally on the same box.'])],
],
'/setup/iptv-on-nvidia-shield/': [
  ['Frame rate matching on a Shield', ['NVIDIA labels this option as a beta, and not every app supports it. Set it up once so it is a button away.', { steps: [
    'Open Settings, Device preferences, System, Customize Quick Settings.',
    'Add Match frame rate to the Quick settings panel.',
    'Start a channel, open Quick settings and switch it on.',
    'Switch it on again after you stop playback, since the screen goes back to its usual rate.',
  ] }, 'You can also give the job to the remote: Settings, Remotes & Accessories, Customize Settings button.']],
  ['Shield checks before blaming the stream', [table(['Check', 'Pass looks like'], [
    ['Network', 'Wired connection shown in the network screen'],
    ['System', 'Latest Shield update installed'],
    ['Player', 'Opens without a crash and loads the guide'],
    ['Upscaling', 'Off and on give the same stability, only the sharpness changes'],
  ]), 'NVIDIA notes that AI upscaling does not apply to video above 30 frames a second, so do not expect a change on fast sport.']],
  ['What to send us about a Shield', send(['Shield model and update number.', 'Cable or Wi-Fi.', 'Player name, and whether frame rate matching was on.'])],
],
'/setup/samsung-tv-iptv-player/': [
  ['Repair a Samsung player without starting over', [table(['Job', 'Path or action'], [
    ['Clear cache or data', 'Settings, Support, Device Care, Manage Storage, the app, View Details'],
    ['Delete and reinstall', 'Apps, Settings, choose the app, Delete or Reinstall'],
    ['Cold start the TV', 'Hold the power button until the logo shows, or unplug for 30 seconds'],
    ['Check the network', 'Settings, Network, Network Status'],
    ['Audio delay', 'Settings, All Settings, Sound, Expert Settings, Digital Output Audio Delay'],
  ]), 'Menus differ by year, and some sets lack the storage screen or the delay line. Deleting a player signs you out, so note your playlist first. The Frame does not take the power button cold start.']],
  ['What to send us about a Samsung TV', send(['The model code from the label or the support screen.', 'The player name.', 'A photo of the player screen with any password hidden.'])],
],
'/setup/lg-tv-iptv-player/': [
  ['LG menu paths by webOS version', [table(['Job', 'webOS 6 and newer'], [
    ['Wi-Fi and network', 'Settings, All Settings, General, Network'],
    ['On webOS 26 and newer', 'The same, under System instead of General'],
    ['Delete an app', 'Highlight it, hold OK, then choose the trash icon'],
    ['Audio delay', 'Settings, All Settings, Sound, Advanced Settings, Match Screen and Sound'],
  ]), 'Older sets use an AV Sync Adjustment line under Sound. Menu names also differ between countries.']],
  ['Order to repair an LG player', [{ steps: [
    'Restart the TV.',
    'Check the network screen shows a connection.',
    'Confirm the MAC registered with the player matches that connection.',
    'Delete the player, install it again and reload the list.',
  ] }]],
  ['What to send us about an LG TV', send(['Model and webOS version from TV Information.', 'Cable or Wi-Fi.', 'The message the player shows, word for word.'])],
],
'/setup/apple-tv-iptv-app/': [
  ['Picture settings for Apple TV', ['Apple keeps these under Settings, Video and Audio, Match Content.', { list: [
    'Match Frame Rate lets the box follow the source, such as 24, 25, 30, 50 or 60 frames a second.',
    'Match Dynamic Range does the same for HDR material.',
    'A short blank screen while the format changes can be normal on some televisions.',
  ] }]],
  ['Fix a player that will not load', [table(['Symptom', 'Order to try'], [
    ['Spinning list', 'Close the app, restart the box, open it again'],
    ['Empty list', 'Check the fields, then the end date of your term'],
    ['Phone casting fails', 'Same Wi-Fi on both, then restart both'],
    ['AirPlay not offered', 'On Apple TV: Settings, General, AirPlay, turned on'],
  ]), 'Keep tvOS updated before you decide the line is at fault.']],
  ['What to send us about Apple TV', send(['The Apple TV model and tvOS version.', 'Player name.', 'What you see after pressing play.'])],
],
'/setup/iphone-iptv-app/': [
  ['iPhone settings that stop a player', [table(['Job', 'Path'], [
    ['Let the app find your TV', 'Settings, Privacy & Security, Local Network, turn the app on'],
    ['Free space', 'Settings, General, iPhone Storage'],
    ['Keep data but remove the app', 'In iPhone Storage, open the app and choose offload'],
    ['Mirror to a TV', 'Swipe down from the top right for Control Center, then Screen Mirroring'],
  ]), 'A VPN can block devices on your home network. Turn it off for one test if casting fails.']],
  ['When AirPlay drops', [{ steps: [
    'Update the phone and the receiving device.',
    'Put both on the same Wi-Fi.',
    'Restart both.',
    'Try one minute of video before the match starts.',
  ] }]],
  ['What to send us about an iPhone', send(['iPhone model and iOS version.', 'Wi-Fi or mobile data.', 'Whether the fault is on the phone, the TV or both.'])],
],
'/setup/android-phone-iptv-app/': [
  ['Android menu paths for a player', [table(['Job', 'Path on most phones'], [
    ['Clear cache', 'Settings, Apps, See all apps, the player, Storage and cache, Clear cache'],
    ['Stop the app', 'The same app screen, Force stop'],
    ['Wipe saved data', 'Clear storage, which also removes your login'],
    ['Update the app', 'Play Store, your profile picture, manage apps'],
  ]), 'Phone makers rename some of these. Searching Settings for the app name usually lands on the same screen.']],
  ['Cache or storage on Android', [{ list: [
    'Clear cache removes temporary files and keeps your account.',
    'Clear storage removes everything the app saved.',
    'Use the second only after you have copied your login.',
  ] }]],
  ['What to send us about an Android phone', send(['Phone model and Android version.', 'Player name and where you got it.', 'Wi-Fi or mobile data when it failed.'])],
],
'/setup/iptv-on-a-laptop/': [
  ['VLC settings that help a stream', [table(['Problem', 'Where to change it'], [
    ['Black picture or blocks', 'Tools, Preferences, Input & Codecs, Hardware-accelerated decoding'],
    ['Short freezes', 'Show settings: All, Input / Codecs, Advanced, File caching (ms)'],
    ['Changes do nothing', 'Press Save, close VLC and open it again'],
  ]), 'Try Disable for hardware decoding, then go back to Automatic if nothing improves. Raise the caching value in small steps, for example from 300 to 1000.']],
  ['Laptop test in five minutes', [{ steps: [
    'Plug in the charger and close heavy programs.',
    'Open the playlist in VLC.',
    'Play the channel that fails on your TV.',
    'Play one film.',
    'Note which of the two failed, if either.',
  ] }]],
  ['What to send us about a laptop test', send(['Windows or Mac, and the VLC version.', 'Whether the same channel fails on the TV.', 'Cable or Wi-Fi.'])],
],
'/setup/mag-box-portal-setup/': [
  ['Check the portal before the box', [{ steps: [
    'Copy the portal address from your message.',
    'Open it in a web browser on a phone or laptop.',
    'If the browser cannot reach it, check your internet and the spelling.',
    'If it answers, the fault is more likely on the box.',
  ] }]],
  ['MAG fault table', [table(['Screen shows', 'Likely cause', 'Next step'], [
    ['Loading portal, then nothing', 'Address typed wrong', 'Retype it under Servers, Portals'],
    ['Message about access', 'MAC not on the line', 'Send the sticker value again'],
    ['List loads, channels black', 'One source or the network', 'Try another group, then restart'],
    ['Settings will not save', 'Save not confirmed', 'Save, then restart the portal'],
  ])]],
  ['What to send us about a MAG box', send(['The MAC from the sticker.', 'The box model printed on the label.', 'A photo of the message on screen.'])],
],
'/setup/formuler-box-iptv-setup/': [
  ['Formuler settings after the source', [table(['Job', 'Path in MYTVOnline 3'], [
    ['Update the guide', 'Data Sync, then the EPG actions'],
    ['Schedule guide refresh', 'Data Sync, Schedule Refresh'],
    ['Refresh channels and films', 'Contents Data, Refresh, then Refresh Contents or restart the app'],
    ['Change the buffer', 'Menu, Settings, Player Options, Buffer time'],
    ['Clear cache on Z12, Z11 and Z mini', 'Home, Settings, Apps, MYTVOnline 3, Clear cache'],
  ]), 'Formuler says there is no single best buffer value. A lower one suits a weak or delayed connection, a higher one favours steadiness. Clearing the guide data removes what was saved.']],
  ['What to send us about a Formuler box', send(['Box model and MYTVOnline version.', 'Source type: MAC portal, Xtream or M3U.', 'Buffer value and whether the guide was refreshed.'])],
],
'/iptv-black-screen/': [
  ['Where to find the decoder setting', [table(['Device', 'Where to look'], [
    ['VLC on a laptop', 'Tools, Preferences, Input & Codecs, Hardware-accelerated decoding'],
    ['TV and stick players', 'Player settings, under playback or decoder'],
    ['Formuler', 'Menu, Settings, Player Options'],
  ]), 'Names differ between players. The pair you want to swap is hardware and software decoding.']],
  ['What to send us about a black picture', send(['Which channels are dark: one, a group or all.', 'Whether you hear sound.', 'Device, player and the decoder setting you tried.'])],
],
'/iptv-invalid-username/': [
  ['Check the fields one by one', [table(['Field', 'Common slip', 'How to check'], [
    ['Server address', 'Missing port or a typo', 'Paste it again from the newest message'],
    ['Username', 'A space at the end', 'Delete the last character and retype it'],
    ['Password', 'Wrong capital or O for zero', 'Show the password, compare slowly'],
    ['Login type', 'M3U link pasted into Xtream fields', 'Pick the type that matches your message'],
  ])]],
  ['What to send us about a rejected login', send(['A screenshot with the password covered.', 'The player and device.', 'The date of your confirmation message.'])],
],
'/iptv-channels-not-loading/': [
  ['Refresh paths that reload a list', [table(['Where', 'Action'], [
    ['Formuler MYTVOnline 3', 'Contents Data, Refresh, then Refresh Contents'],
    ['Fire TV', 'Manage Installed Applications, the player, Force stop, reopen'],
    ['Google TV', 'Apps, See all apps, the player, Force stop, reopen'],
    ['Phone or laptop', 'Close the player fully and open the playlist again'],
  ]), 'Inside most players a refresh or update playlist button sits near the account screen.']],
  ['Read the account screen', ['Look for three things: the status word, the end date and the number of connections allowed. An ended term or a used-up connection gives an empty or stubborn list even when the internet is fine.']],
],
'/iptv-epg-not-loading/': [
  ['Guide update paths', [table(['Device', 'Path'], [
    ['Formuler MYTVOnline 3', 'Data Sync, then update the EPG for all portals'],
    ['Other players', 'Player settings, then the EPG or guide screen'],
    ['Any device', 'Set date and time to automatic before the update'],
  ]), 'After an update, give the player a few minutes. Large guides arrive in pieces.']],
  ['What to send us about an empty guide', send(['Which channels show no listings.', 'Your province and the time the device shows.', 'The login type you use.'])],
],
'/iptv-audio-out-of-sync/': [
  ['Delay controls by device', [table(['Device', 'Path'], [
    ['Fire TV', 'Settings, Display & Sounds, Audio, AV Sync Tuning'],
    ['Samsung TV', 'Settings, All Settings, Sound, Expert Settings, Digital Output Audio Delay'],
    ['LG webOS 6 and newer', 'Settings, All Settings, Sound, Advanced Settings, Match Screen and Sound'],
    ['Home theatre on Fire TV', 'Lip Sync Tuning rather than AV Sync Tuning'],
  ]), 'On Fire TV, move the slider right if the beep comes before the flash, left if it comes after. It applies to the whole device, so it cannot repair a single app. On LG, turning Bypass on or adjusting TV speaker delay are the two controls.']],
  ['What to send us about lip delay', send(['Speakers, soundbar or receiver.', 'Live channel or film.', 'Sound early or sound late.'])],
],
'/is-iptv-down/': [
  ['Network screens to check', [table(['Device', 'Path'], [
    ['Samsung TV', 'Settings, Network, Network Status'],
    ['LG webOS 6 and newer', 'Settings, All Settings, General or System, Network'],
    ['Phone', 'Wi-Fi settings, then try mobile data for one test'],
  ]), 'A connected status does not prove speed, so run the speed test as well.']],
  ['Note to copy and fill in', [{ list: ['Stopped at:', 'Devices affected:', 'Other apps working: yes or no', 'Three channels tried:', 'Speed test result:'] }]],
],
'/iptv-app-keeps-crashing/': [
  ['Samsung, LG and Apple repair paths', [table(['Device', 'Path'], [
    ['Samsung TV', 'Settings, Support, Device Care, Manage Storage, the app, View Details'],
    ['LG TV', 'Delete the app from the home bar, then install it again from the Content Store'],
    ['iPhone', 'Settings, General, iPhone Storage, the app, offload'],
    ['Formuler Z12, Z11, Z mini', 'Home, Settings, Apps, MYTVOnline 3, Clear cache'],
  ]), 'Reinstalling signs you out on many devices. Copy your login before you start.']],
  ['What to send us about a crash', send(['Device model and free storage.', 'Player name and version.', 'The action that triggers the crash.'])],
],
'/4k-iptv-stutters/': [
  ['Frame rate and buffer settings', [table(['Device', 'Path'], [
    ['Fire TV', 'Settings, Display & Sounds, Display, Match Original Frame Rate'],
    ['Apple TV', 'Settings, Video and Audio, Match Content'],
    ['Google TV', 'Display and sound, Match content frame rate'],
    ['Shield', 'Quick settings, Match frame rate, during playback'],
    ['Formuler', 'Menu, Settings, Player Options, Buffer time'],
  ]), 'Change one setting at a time and watch the same programme for a few minutes each time.']],
],
'/m3u-xtream-portal-login/': [
  ['Which login your device expects', [table(['Device or player', 'Usual choice'], [
    ['TV and phone players', 'Xtream Codes first, M3U second'],
    ['VLC on a laptop', 'M3U link'],
    ['MAG box', 'Portal address with MAC'],
    ['Formuler MYTVOnline', 'MAC portal, Xtream or M3U'],
  ])]],
  ['Before you ask for a different type', send(['The device and player name.', 'The type you were sent.', 'The field or message that stops you.'], 'We can usually issue the form your player takes.')],
],
'/iptv-on-two-screens/': [
  ['Test two streams before you rely on them', [{ steps: [
    'Start a live channel on the first device.',
    'Start a different one on the second.',
    'Watch both for five minutes.',
    'Note which one stops, and any message.',
    'Run a speed test, because two 4K streams need roughly twice the bandwidth of one.',
  ] }]],
  ['Stopped stream or slow network', [table(['What happens', 'Likely cause'], [
    ['Second device shows an account message', 'Plan has one connection'],
    ['Both stutter together', 'Home bandwidth'],
    ['Only the Wi-Fi device stutters', 'Signal at that spot'],
  ])]],
],
'/game-times-by-time-zone/': [
  ['Plan a match night in four lines', [{ list: [
    'Write the announced start time and its zone.',
    'Convert it to your zone for that date.',
    'Open the channel ten minutes early.',
    'Keep a second channel in mind in case of a late change.',
  ] }, 'Rights holders decide what airs and where, so check the channel on the day.']],
],
'/check-an-iptv-service/': [
  ['Record sheet for your test evening', [table(['Item', 'Your note'], [
    ['Device and player', ''], ['Login type received', ''], ['Busiest hour tested', ''], ['Channels that failed', ''], ['Support reply time', ''], ['Refund rule in writing', ''],
  ])]],
],
'/blog/iptv-tv-guide-wrong-time/': [
  ['Offsets at a glance after the 2026 changes', [table(['Place', 'Winter', 'Summer'], [
    ['Newfoundland (most)', 'UTC-3:30', 'UTC-2:30'], ['Maritimes', 'UTC-4', 'UTC-3'], ['Ontario and Quebec (most)', 'UTC-5', 'UTC-4'],
    ['Manitoba', 'UTC-5', 'UTC-5'], ['Saskatchewan (most)', 'UTC-6', 'UTC-6'], ['Alberta', 'UTC-6', 'UTC-6'], ['British Columbia (most)', 'UTC-7', 'UTC-7'], ['Yukon', 'UTC-7', 'UTC-7'],
  ]), 'Some communities near provincial borders follow their neighbour. If yours does, pick the zone you actually live by.']],
  ['Three cases and their fix', [{ h3: 'A Calgary stick set up years ago' }, 'The device may hold the old Mountain rule and drop an hour in November. Update the system, then choose a zone that stays on UTC-6 if the update is not offered.', { h3: 'A Winnipeg TV in November' }, 'Manitoba now stays on UTC-5. A set that falls back to UTC-6 will print every show one hour early. Check the clock on the TV against your phone.', { h3: 'A Toronto box after a trip' }, 'Ontario still changes clocks, so the usual Toronto zone is right. Look for a manual shift left over from the trip and set it to zero.']],
  ['A log that settles arguments with the guide', [table(['Write down', 'Example'], [
    ['Channel', 'The one you watch at supper'], ['Programme', 'The evening news'], ['Guide start', '6:00 p.m.'], ['Real start', '7:00 p.m.'], ['Device clock at that moment', 'Read it from the settings screen'], ['Player shift', 'Zero, plus one or minus one'],
  ]), 'Two entries on two channels show whether the whole guide is off or only one source. That single fact decides which fix applies.', { list: [
    'Both off by the same hour: device or player.',
    'One off, one right: that channel.',
    'Both right today, wrong last week: a clock change in between.',
  ] }]],
],
'/blog/fire-tv-stick-storage-full/': [
  ['How much room each stick starts with', [table(['Model', 'Storage', 'System'], [
    ['Fire TV Stick HD (2026)', '8 GB', 'Vega OS'], ['Fire TV Stick 4K, 3rd generation', '8 GB', 'Vega OS'], ['Fire TV Stick 4K Plus', '8 GB', 'Fire OS'],
  ]), 'The figure on the box is not all free. The system takes part of it, so a few large apps can fill what is left. Read your own free figure on the Storage screen.', { list: [
    'Note the free figure before you clean.',
    'Clean one item.',
    'Note it again, so you know what helped.',
  ] }]],
  ['Which app to clean first', [table(['You find', 'Do this'], [
    ['A player with a large cache', 'Clear cache, then reopen and let the guide load'],
    ['A player with large data', 'Lower guide days or hide groups before touching data'],
    ['A game you no longer play', 'Uninstall it'],
    ['Old installer files in Downloader', 'Delete them from the Files section'],
    ['Many streaming trials', 'Keep the two you use'],
  ]), 'Work from the largest entry down. Three removals usually matter more than twenty small ones.']],
  ['After the clean-up, test the player', [{ steps: [
    'Restart the stick.', 'Open the player and wait for the list.', 'Run one guide update.', 'Play a live channel for a few minutes.', 'Play a film and skip forward.',
  ] }, 'If all five work, the space was the cause. If the player still closes with plenty free, stop cleaning and follow the crash order instead.', { h3: 'When a bigger box makes sense' }, 'If you clean every few weeks, a box with more room saves time. Google lists 32 GB for its TV Streamer, four times the 8 GB on the sticks above.']],
],
'/blog/move-iptv-to-a-new-tv/': [
  ['The note to make before moving', [table(['Item', 'Where to find it'], [
    ['Server, username, password', 'Your first confirmation message'], ['Login type', 'The same message: link, three fields or portal'], ['MAC address', 'The player screen or the box sticker'], ['Term end date', 'The account screen in the player'], ['Favourite channels', 'Your player list, photographed'], ['Picture settings you liked', 'The TV picture menu'],
  ]), 'Photograph each screen. It takes two minutes and saves typing from memory later.']],
  ['Find the network and MAC on the new set', [table(['TV', 'Path'], [
    ['Samsung', 'Settings, Network, Network Status'], ['LG, webOS 23 and newer', 'Settings, All Settings, Support, TV Information'], ['Google TV', 'Settings, then the network screen'], ['Fire TV', 'Settings, My Fire TV, About'],
  ]), 'A new television has a new MAC, and a cable has a different one from Wi-Fi. Decide how you will connect before you register it.']],
  ['First week with the new set', [{ h3: 'Day one' }, 'Watch at your busiest hour. A new TV may sit farther from the router than the old one.', { h3: 'Day two or three' }, 'Test sound with the soundbar, if you have one, and set the audio delay once. Check a film as well as a live match.', { h3: 'End of the week' }, { list: [
    'Old set signed out or reset.',
    'Guide hours right on three channels.',
    'Favourites rebuilt in the order you like.',
    'Login note stored somewhere you will find next year.',
  ] }]],
],
};

// Extra article sections (added after the review).
depth['/blog/fire-tv-stick-storage-full/'].push(
  ['Storage fault or something else', [table(['What you notice', 'Probably storage', 'Look instead at'], [
    ['Low storage notice on the home screen', 'Yes', 'Nothing else yet'],
    ['Player update fails', 'Often', 'Whether the player is still listed'],
    ['Picture stutters, app stays open', 'No', 'Wi-Fi, cable and frame rate'],
    ['Login rejected', 'No', 'The three login fields and your end date'],
    ['Sound arrives late', 'No', 'AV Sync Tuning under Display & Sounds, Audio'],
    ['One channel dead, others fine', 'No', 'That source; try it later'],
  ]), 'Cleaning cannot repair the last four. If your symptom sits there, keep your files and go to the matching page.', { h3: 'A player that left the store' }, 'Player apps were removed from the big stores in 2026, and TiviMate was reported gone from Google Play in late July. On a Fire OS stick you may have a sideloaded copy that still runs. Before you uninstall anything to make room, ask whether you could install it again. If the answer is no, remove other things first.', { h3: 'Sideloaded installer files' }, 'Downloader keeps the files you fetched until you delete them. Once a player is installed you no longer need its installer. Open Downloader, go to its Files section, and delete old entries. This removes nothing from the installed app.']],
  ['If someone else uses the stick', [{ list: [
    'Tell them before you uninstall games or trial apps.',
    'Check whether any app holds purchases or saved profiles tied to it.',
    'Write down which account each app signs into.',
    'Agree on one player, so two guides are not stored side by side.',
  ] }, 'Two video players with two full guides take twice the room. Keeping one is often the simplest saving of all.', { h3: 'What to send support if it returns' }, { steps: [
    'Model name from the About screen.',
    'Free storage figure before and after cleaning.',
    'Player name and version.',
    'What you were doing when it closed.',
  ] }]],
);
depth['/blog/move-iptv-to-a-new-tv/'].push(
  ['Faults that show up right after a move', [table(['What happens', 'Likely reason', 'First thing to try'], [
    ['List stays empty on a MAC player', 'The new MAC is not on the line', 'Send the address the player shows'],
    ['Login rejected', 'A typing slip on the TV keyboard', 'Retype each field, check capitals'],
    ['Second screen stops the first', 'Both sets are playing on a one screen plan', 'Close the old player fully'],
    ['Guide one hour off', 'New TV has the wrong time zone', 'Set the clock and zone, then refresh'],
    ['Lips do not match', 'New speakers or soundbar', 'Set the audio delay on the new set'],
    ['4K stutters', 'Weaker Wi-Fi at the new spot', 'Run a speed test beside the TV'],
  ]), 'Work from the top of the table. The first two cause most of the trouble on day one, and both are fixed without touching the network.']],
  ['Audio and picture paths for the new screen', [table(['TV or box', 'Where to set audio delay', 'Where to match frame rate'], [
    ['Fire TV', 'Display & Sounds, Audio, AV Sync Tuning', 'Display & Sounds, Display, Match Original Frame Rate'],
    ['Samsung', 'Sound, Expert Settings, Digital Output Audio Delay', 'Depends on the model and player'],
    ['LG webOS 6 and newer', 'Sound, Advanced Settings, Match Screen and Sound', 'Depends on the model and player'],
    ['Google TV', 'Player audio settings', 'Display and sound, Match content frame rate'],
    ['Apple TV', 'Video and Audio settings', 'Video and Audio, Match Content'],
  ]), 'Change one thing, watch a few minutes, then decide. A new set often arrives with several processing options on at once.']],
  ['Moving house at the same time', [{ h3: 'A new province' }, 'Alberta, British Columbia and Manitoba stopped changing their clocks in 2026, while Ontario, Quebec and the Atlantic provinces still do. Set the zone for the new address on every device, then check the guide on two channels.', { h3: 'A new internet provider' }, 'Run a speed test beside the television before the first big match. Plan on roughly 15 Mbps or more for 4K. If the router now sits far from the screen, a cable or a mesh point will help more than any player setting.', { h3: 'Old set stays with family' }, 'Remove your account from it, or keep it only if your plan has two screens. A factory reset is the clean way to hand a TV on.']],
);
