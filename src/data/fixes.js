// Troubleshooting and planning pages.
export const fixes = [
{
  path: '/check-an-iptv-service/', kind: 'fix', crumb: 'Before you pay', kw: 'check an iptv service',
  a: ['how to check an IPTV seller and service', 'checks for an IPTV service you are considering'],
  title: 'Check an IPTV service before paying: eight questions',
  meta: 'Digiwave IPTV: learn how to check an IPTV service before paying, with eight questions on tests, refunds, support and logins. Run them on us or anyone.',
  runner: ['Check an IPTV service: what a good answer sounds like', 'Digiwave IPTV shows how to check an IPTV service in one evening, what a vague reply means and when to walk away. Try the questions today.'],
  h1: 'How to check an IPTV service before you pay it',
  lead: 'You can check an IPTV service in one evening. Ask for a test, send one support question and read the refund rule. The answers tell you more than a channel count.',
  img: 'planner-notebook-checklist-wood',
  body: [
    ['Eight questions to ask', [{ steps: ['Can I test on my own device before paying?', 'What exactly does the refund cover, and for how many days?', 'Which login type will I get: M3U, Xtream or portal?', 'How many screens does the plan allow?', 'Where do I write when it fails, and when?', 'Does the term renew by itself?', 'Which player apps do you support today?', 'What happens to my line if I change TV?'] }]],
    ['Warning signs', [{ cards: [
      ['Proof you cannot check', 'Star ratings and huge user counts with no source.'],
      ['Pressure', 'Countdowns or a price that ends tonight.'],
      ['Vague refund', 'No days, no conditions, no written rule.'],
      ['No test', 'Payment asked before you have seen a picture.'],
    ] }]],
    ['When you check an IPTV service, score it', [{ table: { head: ['Answer', 'Read it as'], rows: [
      ['Fast, specific, written', 'Good sign'],
      ['Copy and paste that skips your question', 'Ask again once'],
      ['Silence past a day', 'Walk away'],
      ['Pay first, explain later', 'Walk away'],
    ] } }, 'Our own answers: a [test line](/free-trial/) comes first, the refund is 5 days for unsolved technical problems, and no term renews on its own.']],
  ],
  rel: ['/free-trial/', '/pricing/', '/iptv-on-two-screens/', '/'],
  close: 'Use this list to check an IPTV service, ours included. A seller who answers it well has nothing to hide from you.',
},
{
  path: '/m3u-xtream-portal-login/', kind: 'fix', crumb: 'Login types', kw: 'm3u xtream or portal login',
  a: ['the difference between M3U, Xtream and portal logins', 'understanding M3U, portal and Xtream login types'],
  title: 'M3U Xtream or portal login: which one did you get?',
  meta: 'Digiwave IPTV: match your M3U Xtream or portal login to the right player, see the fields for each and copy them without errors. Read it, then sign in.',
  runner: ['M3U Xtream or portal login, explained with fields', 'Digiwave IPTV explains the three login types, which players take each and why a copied space breaks them. Check your message and try again.'],
  h1: 'M3U Xtream or portal login: read your message first',
  lead: 'Your message holds an M3U Xtream or portal login. Each looks different. Pick the matching option in your player and the rest is copying.',
  img: 'hand-writing-notepad-desk',
  body: [
    ['How to tell them apart', [{ table: { head: ['Type', 'What you see', 'Where it is used'], rows: [
      ['Xtream Codes', 'Server address, username, password', 'Most TV and phone players'],
      ['M3U', 'One long link', 'VLC and many players'],
      ['Portal', 'One short address plus your MAC', 'MAG and some boxes'],
    ] } }]],
    ['Copy the details safely', [{ steps: ['Press and hold the text in the chat and copy it, do not retype.', 'Paste into one field at a time.', 'Remove any space at the start or end.', 'Keep capital letters as sent.'] }, { img: 'mag-mac-sticker-diagram', cap: 'A portal login also needs the MAC of your box.' }]],
    ['Which M3U Xtream or portal login to prefer', ['If your player offers Xtream Codes, use it. It usually brings the guide and the on demand library with it. M3U works but guide data may need a separate link.', 'A portal login belongs to boxes that read a MAC address. Send us the MAC printed on the sticker. If your player rejects the details, read [the rejected login page](/iptv-invalid-username/).', { list: ['Never share your login publicly.', 'One login, one plan: screens are set by your plan.'] }]],
  ],
  rel: ['/iptv-invalid-username/', '/setup/mag-box-portal-setup/', '/iptv-on-two-screens/', '/setup/'],
  close: 'Once your M3U Xtream or portal login is in, test two channels and one film before closing the chat.',
},
{
  path: '/iptv-on-two-screens/', kind: 'fix', crumb: 'Two screens', kw: 'iptv on two screens',
  a: ['watching IPTV on two separate screens', 'two-screen IPTV viewing at home'],
  title: 'IPTV on two screens: what one login really allows',
  meta: 'Digiwave IPTV: run IPTV on two screens without cut-offs. See how connections count, what 2 and 3 screen plans cost and which to choose. Check yours.',
  runner: ['IPTV on two screens: plans and common cut-offs', 'Digiwave IPTV explains IPTV on two screens: connections, plan sizes and why one stream drops. Compare the plans before you add a second TV.'],
  h1: 'IPTV on two screens: how the connection count works',
  lead: 'IPTV on two screens at once needs a plan with two connections. With one, the second device will stop the first or refuse to play.',
  img: 'child-tablet-video-tiles',
  body: [
    ['One plan, how many streams', [{ table: { head: ['Plan', 'Streams at once', '3 months'], rows: [['1 screen', 'One', 'C$45'], ['2 screens', 'Two', 'C$81'], ['3 screens', 'Three', 'C$135']] } }, 'Longer terms are on the [plans page](/pricing/).']],
    ['Signs you have run out of connections', [{ list: ['The first TV freezes when the second starts.', 'A message says the account is already in use.', 'Both play, then one stops after a minute.'] }]],
    ['Planning IPTV on two screens at home', [{ steps: ['Count how often two people watch different things.', 'Name the devices that would play at the same time.', 'Pick two or three screens before you pay.', 'Close the player fully, not just the TV, when you finish.'] }, 'Signing into the same account on three devices is fine to store. Only the streams that play at once count. If a stream drops with one viewer, check [whether the service is down](/is-iptv-down/).', { img: 'move-device-order-diagram', cap: 'Sign the old device out when you move.' }]],
  ],
  rel: ['/pricing/', '/is-iptv-down/', '/devices/', '/blog/move-iptv-to-a-new-tv/'],
  close: 'For IPTV on two screens, pick the plan for your busiest hour, not your average one.',
},
{
  path: '/game-times-by-time-zone/', kind: 'fix', crumb: 'Game times', kw: 'game times by time zone',
  a: ['Canadian game times for each time zone', 'what time games start in your time zone'],
  title: 'Game times by time zone: Canada after the 2026 changes',
  meta: 'Digiwave IPTV: check game times by time zone across Canada, with the 2026 clock changes in Alberta, B.C. and Manitoba. Read your line, then tune in.',
  runner: ['Game times by time zone, coast to coast', 'Digiwave IPTV maps game times by time zone for Canadian viewers and notes which provinces stopped changing clocks in 2026. Check yours.'],
  h1: 'Canadian game times by time zone, after the clock changes',
  lead: 'Knowing game times by time zone matters more in 2026: Alberta, British Columbia and Manitoba stopped changing their clocks, so offsets now differ across the year.',
  img: 'black-wall-clock-noon',
  body: [
    ['What changed in 2026', [{ list: ['British Columbia stays on UTC-7 from 8 March 2026. Some north-east communities differ.', 'Manitoba stays on daylight time, UTC-5.', 'Alberta stays on UTC-6 from 1 November 2026.', 'Ontario, Quebec and the Atlantic provinces still change clocks. The next change forward is 14 March 2027.'] }]],
    ['A 7:00 p.m. Eastern start, winter', [{ table: { head: ['Where you are', 'Winter local time'], rows: [['Newfoundland', '8:30 p.m.'], ['Atlantic', '8:00 p.m.'], ['Ontario and Quebec', '7:00 p.m.'], ['Manitoba', '7:00 p.m.'], ['Saskatchewan', '6:00 p.m.'], ['Alberta', '6:00 p.m.'], ['British Columbia', '5:00 p.m.']] } }]],
    ['Check game times by time zone before a big night', ['In summer the gap closes again for some provinces, so look up the date of the match. In 2026-27 the national NHL slots are with Sportsnet on Monday and Saturday, Prime Video on Wednesdays, and regional games on TSN and RDS. TVA Sports carries French national games. CBC no longer carries NHL games.', { steps: ['Set your device to your own time zone.', 'Refresh the guide.', 'Compare a known start time.', 'If it is off, read [the guide clock fix](/blog/iptv-tv-guide-wrong-time/).'] }]],
  ],
  rel: ['/channels/', '/blog/iptv-tv-guide-wrong-time/', '/iptv-epg-not-loading/'],
  close: 'Save your own game times by time zone once, then trust the guide after you check it.',
},
{
  path: '/iptv-black-screen/', kind: 'fix', crumb: 'Black screen', kw: 'iptv black screen',
  a: ['fixing a black screen on IPTV', 'IPTV picture that stays black'],
  title: 'IPTV black screen? Change the decoder before anything',
  meta: 'Digiwave IPTV: fix an IPTV black screen in order, from decoder and player to the channel itself. Follow the steps and send us the result if it stays.',
  runner: ['IPTV black screen: sound but no picture, fixed', 'Digiwave IPTV walks through an IPTV black screen: one channel or all, decoder, app cache, restart. Try the steps and ask us if it stays dark.'],
  h1: 'IPTV black screen with sound? Start with the decoder',
  lead: 'An IPTV black screen with sound usually means the player cannot draw the picture, not that your line is dead. Change the decoder before you reinstall anything.',
  img: 'yellow-retro-tv-static',
  body: [
    ['First, narrow it down', [{ table: { head: ['What you see', 'Likely cause', 'Try'], rows: [['One channel black', 'That source', 'Wait or pick another'], ['All channels black, sound on', 'Decoder', 'Switch decoder'], ['All black, no sound', 'Network or login', 'Check account and internet'], ['Films black, live fine', 'Player', 'Update or try another player']] } }]],
    ['Fix an IPTV black screen step by step', [{ steps: ['Open the player settings and find decoder or playback engine.', 'Switch from hardware to software, or the other way.', 'Close the player, restart the device and open one channel.', 'Clear the app cache: on Google TV go to Settings, Apps, See all apps, your player, Clear cache.', 'Try a second player if the screen stays dark.'] }, { img: 'signal-check-order-diagram', cap: 'Stop as soon as the picture returns.' }]],
    ['When it is not your device', ['If another device on the same login shows the same darkness on many channels, the fault is likely the line. Note the channel names and time, then [message support](/support/). If only the picture stutters instead of going black, see [the stutter page](/4k-iptv-stutters/).']],
  ],
  rel: ['/support/', '/4k-iptv-stutters/', '/iptv-app-keeps-crashing/', '/iptv-channels-not-loading/'],
  close: 'Write down which step ended your IPTV black screen, so next time takes one minute.',
},
{
  path: '/iptv-invalid-username/', kind: 'fix', crumb: 'Login rejected', kw: 'iptv invalid username',
  a: ['the invalid username error in IPTV apps', 'IPTV login saying username is invalid'],
  title: 'IPTV invalid username? Four causes to rule out first',
  meta: 'Digiwave IPTV: clear the IPTV invalid username error by checking spaces, dates, server address and capitals. Follow the list, then message us.',
  runner: ['IPTV invalid username or password: the fix', 'Digiwave IPTV explains the IPTV invalid username message: copy errors, expired terms, wrong server. Check each cause and try the login again.'],
  h1: 'IPTV invalid username: what the message really means',
  lead: 'The IPTV invalid username error means the server did not accept what it received. Most of the time it received a space, a wrong capital or an old address.',
  img: 'phone-glow-dark-typing',
  body: [
    ['The four usual causes', [{ cards: [
      ['A hidden space', 'Copying from a chat can add one at the end.'],
      ['Capital letters', 'The password is case sensitive.'],
      ['Old server address', 'Use the one in your latest message.'],
      ['Term ended', 'Check the date in your confirmation.'],
    ] }]],
    ['Fix it in order', [{ steps: ['Delete the saved account in the player.', 'Copy the server, username and password one at a time.', 'Turn on show password if the field allows it and compare.', 'Check the date and time on the device.', 'Try the same details in a second player.'] }, { img: 'fire-stick-login-form-diagram', cap: 'Three fields, three separate copies.' }]],
    ['If the IPTV invalid username message stays', ['Send us a screenshot of the login screen with the password hidden. We check the line and confirm the address. Also read [the three login types](/m3u-xtream-portal-login/): a portal line has no username at all.']],
  ],
  rel: ['/m3u-xtream-portal-login/', '/support/', '/iptv-channels-not-loading/'],
  close: 'An IPTV invalid username error is usually a typing issue. Fix the copy first, then ask us.',
},
{
  path: '/iptv-channels-not-loading/', kind: 'fix', crumb: 'Channels empty', kw: 'iptv channels not loading',
  a: ['channels that are not loading on IPTV', 'IPTV list not loading channels'],
  title: 'IPTV channels not loading? Refresh the list, then date',
  meta: 'Digiwave IPTV: solve IPTV channels not loading, from an empty list to one dead channel. Check your network, list and dates, then send us the details.',
  runner: ['IPTV channels not loading: empty list or one dead', 'Digiwave IPTV sorts IPTV channels not loading by symptom: empty list, one channel, endless wheel. Follow the fix and ask if it remains.'],
  h1: 'IPTV channels not loading: empty list or one dead channel?',
  lead: 'IPTV channels not loading can mean two things. Either the whole list is empty, or one channel spins forever. They have different fixes.',
  img: 'red-room-static-television',
  body: [
    ['Match the symptom', [{ table: { head: ['Symptom', 'First move'], rows: [['List empty after login', 'Refresh playlist, check account dates'], ['Some groups missing', 'Check group filters and hidden categories'], ['One channel spins', 'Try it later; try a sister channel'], ['All channels spin', 'Test internet on the same device']] } }]],
    ['Steps for IPTV channels not loading', [{ steps: ['Open a web page or another video app on the same device.', 'In the player, use refresh or update playlist.', 'Look for the account expiry date in the player info screen.', 'Restart the router, then the device.', 'Delete and add the account again.'] }, { img: 'fire-storage-cleanup-diagram', cap: 'A full device can also stop a list from saving.' }]],
    ['When to stop fiddling', ['If two devices show the same empty list and your internet is fine, the problem is on the line. Send us the time it started. Read [is it down or my internet](/is-iptv-down/) for the test order, or [the storage note](/blog/fire-tv-stick-storage-full/) if your stick is full.']],
  ],
  rel: ['/is-iptv-down/', '/support/', '/blog/fire-tv-stick-storage-full/', '/iptv-invalid-username/'],
  close: 'When IPTV channels not loading is fixed by a refresh, set the player to update the list on start.',
},
{
  path: '/iptv-epg-not-loading/', kind: 'fix', crumb: 'Guide empty', kw: 'iptv epg not loading',
  a: ['guide data not loading in an IPTV EPG', 'the EPG that keeps not loading in IPTV'],
  title: 'IPTV EPG not loading? Set the clock, then refresh',
  meta: 'Digiwave IPTV: fix an IPTV EPG not loading or showing no information. Check the clock, guide source and refresh setting, then ask us if it stays blank.',
  runner: ['IPTV EPG not loading: the guide fix in order', 'Digiwave IPTV helps with an IPTV EPG not loading: time zone, refresh, login type and cache. Work through it and send us what you see.'],
  h1: 'IPTV EPG not loading or showing no information',
  lead: 'If you see an IPTV EPG not loading, note that the channels often play fine. The guide is separate data that the player downloads, and it can fail on its own.',
  img: 'roman-clock-face-shadow',
  body: [
    ['Check these first', [{ list: ['Device clock set automatically, correct time zone.', 'Guide refresh run at least once after adding the account.', 'Login type: Xtream usually carries the guide, an M3U link may not.', 'Enough free space for guide files.'] }]],
    ['Steps for an IPTV EPG not loading at all', [{ steps: ['Open player settings, then EPG or guide.', 'Run a manual update and wait two minutes.', 'Clear the app cache and open again.', 'Add the guide link if your player asks for one.', 'Ask us for the current guide address.'] }, { img: 'guide-refresh-fields-diagram', cap: 'Three settings solve most empty guides.' }]],
    ['Wrong hours are a different fault', ['A guide that loads is not the same as an IPTV EPG not loading. One that shows the wrong time needs a time shift, not a refresh. See [the wrong time article](/blog/iptv-tv-guide-wrong-time/). Some channels simply have no listing; that is not a fault on your side. For replay, see [how catch up works](/features/).']],
  ],
  rel: ['/blog/iptv-tv-guide-wrong-time/', '/features/', '/support/'],
  close: 'After fixing an IPTV EPG not loading, turn on automatic guide updates so it does not return.',
},
{
  path: '/iptv-audio-out-of-sync/', kind: 'fix', crumb: 'Audio delay', kw: 'iptv audio out of sync',
  a: ['audio that drifts out of sync on IPTV', 'IPTV audio that runs out of sync'],
  title: 'IPTV audio out of sync? Try the decoder, then delay',
  meta: 'Digiwave IPTV: correct IPTV audio out of sync with the decoder switch, the player delay setting and your soundbar check. Follow it, then tell us.',
  runner: ['IPTV audio out of sync: lip delay fixes', 'Digiwave IPTV shows how to fix IPTV audio out of sync on TVs and boxes, including soundbar delay. Test the steps and ask if it remains.'],
  h1: 'IPTV audio out of sync: find where the delay starts',
  lead: 'IPTV audio out of sync comes from one of three places: the player, the device or the sound system after it. Change one thing at a time.',
  img: 'white-headphones-beside-receiver',
  body: [
    ['Find the source of the delay', [{ table: { head: ['Test', 'If it now matches'], rows: [['Play through TV speakers only', 'The soundbar adds delay'], ['Try another channel', 'The source was off'], ['Switch decoder', 'The player was the cause'], ['Try another device', 'The first device was the cause']] } }]],
    ['Fix IPTV audio out of sync', [{ steps: ['In the player, open audio or playback settings.', 'Switch the decoder, then restart the channel.', 'Use the audio delay control and move in small steps.', 'On a soundbar, find lip sync and set it to automatic or add delay.', 'Turn off surround passthrough and test again.'] }, { img: 'shield-playlist-fields-diagram', cap: 'Check your player settings screen for delay.' }]],
    ['When one channel is the only problem', ['Some sources arrive with their own delay. Note the channel and time and send them to us. Films from the library can differ from live channels, so test both. If the picture also stutters, read [the 4K stutter fixes](/4k-iptv-stutters/).']],
  ],
  rel: ['/4k-iptv-stutters/', '/support/', '/iptv-black-screen/'],
  close: 'Fix IPTV audio out of sync once on your loudest device, then copy the setting to the others.',
},
{
  path: '/is-iptv-down/', kind: 'fix', crumb: 'Down or internet', kw: 'is iptv down',
  a: ['working out if IPTV is down for you', 'test whether your IPTV service is down'],
  title: 'Is IPTV down or is it your internet? Test in order',
  meta: 'Digiwave IPTV: ask is IPTV down the right way. Test your internet, a second device and one channel in order, then send us exact times and names.',
  runner: ['Is IPTV down? A test order for Canadian homes', 'Digiwave IPTV shows how to tell if is IPTV down or your network is weak, with a short test order. Follow it before you message us.'],
  h1: 'Is IPTV down, or is your own network the problem?',
  lead: 'Before you ask is IPTV down, spend two minutes on your own network. Most stops start at home, and a short test settles it.',
  img: 'blue-yellow-network-cables',
  body: [
    ['Test in this order', [{ steps: ['Open another streaming app on the same device.', 'Run a speed test on that device or one next to it.', 'Restart the router and wait for it to settle.', 'Try the same login on a phone using mobile data.', 'Open three channels from three groups.'] }]],
    ['Read the results', [{ table: { head: ['Result', 'Meaning'], rows: [['Nothing streams anywhere', 'Internet fault: call your provider'], ['Other apps fine, IPTV fails on every device', 'The line may be down'], ['Fails on TV, works on phone data', 'Home network or device'], ['One group only fails', 'Those sources only']] } }]],
    ['If the answer to is IPTV down is yes', ['Send us the time it began, the three channel names and what each device showed. Our uptime target is 99.9%, and short faults still happen. Rogers gateways use band steering, and the faster 5 GHz network shows a -5G suffix when split, so try it if your TV sits near the router.', { img: 'computer-vlc-windows-diagram', cap: 'A laptop makes a good second test screen.' }]],
  ],
  rel: ['/iptv-channels-not-loading/', '/4k-iptv-stutters/', '/support/', '/setup/iptv-on-a-laptop/'],
  close: 'Keep this order handy. Next time the question is IPTV down takes two minutes to answer.',
},
{
  path: '/iptv-app-keeps-crashing/', kind: 'fix', crumb: 'App crashing', kw: 'iptv app keeps crashing',
  a: ['a player app that keeps crashing with IPTV', 'what to do when an IPTV app is crashing'],
  title: 'IPTV app keeps crashing? Clear cache, then storage',
  meta: 'Digiwave IPTV: when your IPTV app keeps crashing, work through cache, storage and updates by device. Follow the menu paths and ask us if it goes on.',
  runner: ['IPTV app keeps crashing: the device by device fix', 'Digiwave IPTV shows what to do when an IPTV app keeps crashing on Fire TV or Google TV. Try the steps in order and send us the model.'],
  h1: 'IPTV app keeps crashing: give it space and a clean start',
  lead: 'When an IPTV app keeps crashing, the usual cause is a full device or a damaged cache. Both take a few minutes to fix.',
  img: 'woman-head-down-laptop',
  body: [
    ['Menu paths by device', [{ cards: [
      ['Fire TV', 'Settings, Applications, Manage Installed Applications, your player, Clear cache.'],
      ['Google TV', 'Settings, Apps, See all apps, your player, Force stop then Clear cache.'],
      ['Phone', 'Press and hold the app, open App info, then Storage.'],
    ] }]],
    ['Order to follow when your IPTV app keeps crashing', [{ steps: ['Force stop the player, then reopen it.', 'Clear the cache, not the data.', 'Free storage by removing unused apps.', 'Update the player and the device.', 'Reinstall last, after noting your login.'] }, { img: 'storage-numbers-diagram', cap: 'These three use the most space.' }]],
    ['Player no longer in the store', ['Several player apps left Google Play and the App Store in 2026. An installed copy may keep working but not update. If yours will not open again, move to a player that is still listed, and see [the storage article](/blog/fire-tv-stick-storage-full/) if your stick is full.']],
  ],
  rel: ['/blog/fire-tv-stick-storage-full/', '/setup/iptv-on-google-tv-streamer/', '/support/'],
  close: 'If your IPTV app keeps crashing after all five steps, send us the device model and the player name.',
},
{
  path: '/4k-iptv-stutters/', kind: 'fix', crumb: 'Stutter in 4K', kw: '4k iptv stutters',
  a: ['stutters in 4K IPTV streams', 'why IPTV in 4K stutters'],
  title: '4K IPTV stutters? Wire the box before blaming the line',
  meta: 'Digiwave IPTV: stop 4K IPTV stutters by testing speed, cabling, frame rate and player. Read the order, try each fix and tell us what still stutters.',
  runner: ['4K IPTV stutters: speed, cable and frame rate', 'Digiwave IPTV explains why 4K IPTV stutters and the order to fix it at home. Test the steps before you change your internet plan.'],
  h1: '4K IPTV stutters: find the weak link first',
  lead: 'When 4K IPTV stutters, the weak link is usually Wi-Fi, not the stream. A cable or the right Wi-Fi band often ends it.',
  img: 'green-ethernet-server-ports',
  body: [
    ['What 4K asks of a connection', ['Video services commonly suggest 15 Mbps or more for 4K, 5 Mbps for Full HD and 3 Mbps for HD. Test on the device that stutters, not on your phone in another room.']],
    ['Fix 4K IPTV stutters in order', [{ steps: ['Drop the channel to FHD and see if it smooths out.', 'Use an Ethernet cable, or move to the 5 GHz band.', 'Stop other heavy downloads in the house.', 'Turn on match frame rate if your device offers it.', 'Raise the buffer a little in the player settings.'] }, { img: 'shield-wired-setup-diagram', cap: 'A wired box removes most Wi-Fi surprises.' }]],
    ['When the stream itself is at fault', ['If FHD stutters too, on a wired device with good speed, send us the channel and time. One source can be weak while the rest are fine. A sound that drifts is [a different fault](/iptv-audio-out-of-sync/), and a frozen dark picture belongs on [the black screen page](/iptv-black-screen/).']],
  ],
  rel: ['/iptv-audio-out-of-sync/', '/is-iptv-down/', '/iptv-black-screen/'],
  close: 'If 4K IPTV stutters only at night, test the same channel in the morning and compare.',
},
];

// One short closing section per fault page.
const notes = {
  "/4k-iptv-stutters/": [
    "Note these before you write",
    [
      "The channel name, the time, and whether FHD also stutters.",
      "Cable or Wi-Fi, and the speed test result from that device.",
      "Which decoder and buffer settings you already tried, so we do not repeat them."
    ]
  ],
  "/iptv-app-keeps-crashing/": [
    "Note when the crash happens",
    [
      "On opening the app: suspect cache or a damaged update.",
      "While the list loads: suspect free space or a very long list.",
      "Only on one channel: suspect the decoder, so switch it.",
      "After a system update: check for a newer player version."
    ]
  ],
  "/iptv-audio-out-of-sync/": [
    "Keep a record of what matched",
    [
      "The decoder that worked and the delay value you set.",
      "Whether the television speakers or the soundbar were in use.",
      "The channel used for the test, so you can compare after an update."
    ]
  ],
  "/iptv-channels-not-loading/": [
    "What to send if the list stays empty",
    [
      "A photo of the player screen with the password hidden.",
      "The end date shown in the account or info screen.",
      "Whether a second device shows the same empty list.",
      "The time the list last loaded normally."
    ]
  ],
  "/iptv-epg-not-loading/": [
    "Signs the guide is only slow",
    [
      "Listings appear for some channels after a few minutes.",
      "The first load after adding an account takes longest.",
      "A full device delays the download, so free some space first."
    ]
  ],
  "/iptv-invalid-username/": [
    "Things that do not cause it",
    [
      "Internet speed: a slow line times out, it does not reject a name.",
      "The television brand: the same details work across devices.",
      "A full channel list: that only happens after a successful login."
    ]
  ],
  "/iptv-on-two-screens/": [
    "Households that usually need two",
    [
      "A match in the living room while a film plays upstairs.",
      "Children watching cartoons while an adult follows the news.",
      "A second person who watches on a phone away from home."
    ]
  ],
  "/is-iptv-down/": [
    "Keep these three facts",
    [
      "The minute it stopped and the minute it returned.",
      "Which devices failed and which kept playing.",
      "Whether your other streaming apps were affected at the same time."
    ]
  ],
  "/iptv-black-screen/": [
    "Keep the winning setting",
    [
      "Note the decoder that brought the picture back.",
      "Set the same one on your other devices if they behave alike.",
      "Recheck after a player update, which can reset it."
    ]
  ]
};
for (const page of fixes) if (notes[page.path]) page.body.push([notes[page.path][0], [{ list: notes[page.path][1] }]]);
