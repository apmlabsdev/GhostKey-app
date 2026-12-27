// More screens for "Spot the Leak", loaded after play-rounds.js, which explains the items. Here: 15 screens, the leak pools of all screens, and the story lines.
const titled = (title, text, make = line, note) => make(`<b>${title}</b><br>${text}`, note);
const said = (text, make = line, note) => make(`<b>${pickOne(PEOPLE)}</b> ${text}`, note);
const mailed = (from, subject, text, make = line, note) => make(`<b>${from}</b> ${subject}<small>${text}</small>`, note);
const thing = (pic, text, make = line, note) => make(`<span class="ico">${pic}</span>${text}`, note);
const pin = (n) => rnd(n, "0123456789");
const eyJ = () => `eyJhbGciOiJIUzI1NiJ9.${rnd(10)}.${rnd(9)}`;

// A phone on the desk, in front of the camera
const LOCK_LEAKS = [
  () => titled("Messages", `Your login code is ${pin(3)} ${pin(3)}`, leak, "Login codes show up on a locked phone. Hide the previews in the settings."),
  () => titled("Mom", `the wifi password is ${word()}, tell grandpa`, leak, "Moms do not know about screen sharing."),
  () => titled("Parcel box", `Open box 14 with code ${pin(6)}`, leak, "First one at the box gets the parcel."),
  () => titled("Rental host", `Welcome! The front door code is ${pin(4)}#`, leak, "It opens the house. That counts."),
  () => titled("Bank", `Your new card PIN is ${pin(4)}`, leak, "A PIN on a lock screen, for everyone at the table."),
  () => titled("Work chat", `new admin login: root / ${word()}`, leak, "The phone is locked. The message is not."),
  () => titled("Sign-in link", `acme.example/magic/${rnd(14)}`, leak, "A magic link signs in whoever opens it first."),
];
const LOCK_SAFE = [
  () => titled("Security", "New sign-in from London", safe, "It says that something happened. It opens nothing."), () => titled("Bank", "You spent $4.20 at Coffee", safe, "Private, maybe. Not a leak."),
  () => titled("Messages", "Your login code has expired", safe, "The code is not there, and it is too old anyway."), () => titled("Mom", "what is my password again??", safe, "A question. The answer is not on the screen."),
  () => titled("Hidden message", "Unlock to read", safe, "That is how all of them should look."), () => titled("Parcel", `Tracking ${rnd(10).toUpperCase()}`, safe, "A tracking number only says where the parcel is."),
  () => titled("Password app", "3 passwords are weak", safe, "It tells you how many, not which."),
];
const LOCK_PLAIN = [["Weather", "Rain. Again."], ["Games", "Your farm misses you"], ["Clock", "Alarm in 11 hours"], ["Gym", "It has been 94 days"], ["Photos", "On this day: a sandwich"]];

const TEAM_LEAKS = [
  () => said(`staging is back, login is boss / ${word()}`, leak, "Everyone in the channel can read it. So can everyone on this call."),
  () => said(`use my key until yours works: ak_${rnd(16)}`, leak, "Kind, but a shared key is a leaked key."),
  () => said(`the bot token is xoxb-${pin(10)}-${rnd(12)}`, leak, "With a bot token, anyone can write in this chat as the bot."),
  () => said(`vpn is down, take my code: ${pin(6)}`, leak, "A login code is only for the person who asked for it."),
  () => said(`here is the .env ${code(`PAY_SECRET=${rnd(16)}`)}`, leak, "Chat keeps it forever, and search finds it."),
  () => said(`big door code changed to ${pin(4)}#, don't tell sales`, leak, "It opens the office. Sales is on this call, by the way."),
  () => said(`company card is 4929 ${pin(4)} ${pin(4)} ${pin(4)}, order pizza`, leak, "A full card number. That will be a lot of pizza."),
];
const TEAM_SAFE = [
  () => said("who has the admin password?", safe, "A question. Nobody answered yet."), () => said("sent you the key in the password app", safe, "The right place for it."), () => said("I rotated the token, all good", safe, "It says that it was changed. It does not show it."),
  () => said(`ticket ACME-${pin(4)} is about the login page`, safe, "A ticket number."), () => said("my password is ************ lol does it hide it for you too?", safe, "Only stars. An old joke."), () => said(`build ${hex(8)} is live`, safe, "A build number names a version."),
  () => said("please never paste keys here again", safe, "Good advice. No key in it."),
];
const TEAM_PLAIN = ["lunch?", "who ate my yogurt", "the build is red", "the build is green, I touched nothing", "friday deploy? friday deploy.", "brb, cat on keyboard"];

const MAIL_LEAKS = [
  () => mailed("Acme Bank", "Your new PIN", `Your PIN is ${pin(4)}. Please keep it secret.`, leak, "The preview shows what the email asks you to hide."),
  () => mailed("Shop", "Reset your password", `shop.example/reset?code=${rnd(16)}`, leak, "A reset link that was not used yet. First one to type it wins."),
  () => mailed("IT Support", "Welcome on board", `Your first password is ${word()}`, leak, "Everyone keeps the first password. Everyone."),
  () => mailed("Cloud", "Your access keys", `Secret key: ${rnd(24)}`, leak, "Keys in an inbox stay there for years."),
  () => mailed("Grace", "Fwd: Fwd: login", `it's grace / ${word()}, please delete this`, leak, "'Please delete this' never worked for anyone."),
  () => mailed("Team app", "You are invited as OWNER", `team.example/join/${rnd(16)}`, leak, "The link makes anyone an owner."),
];
const MAIL_SAFE = [
  () => mailed("Security", "Your password was changed", "If this was not you, contact us", safe, "It says that something happened. It does not show the new password."), () => mailed("Shop", `Order ${pin(8)}`, "Your rubber ducks are on the way", safe, "An order number."),
  () => mailed("Prince of Somewhere", "SECRET FORTUNE", "Send me your password", safe, "A scam, but not your leak. Do not answer."), () => mailed("Cloud", "Rotate your keys", "One key is 400 days old", safe, "It gives the age of the key, not the key."),
  () => mailed("Password app", "Monthly report", "You reused 1 password 14 times", safe, "Embarrassing. Not a leak."), () => mailed("Code host", "A new public key was added", `SHA256:${rnd(16)}`, safe, "The fingerprint of a public key. Both are public."),
];
const MAIL_PLAIN = [["Newsletter", "10 tips you did not ask for", "Number 7 is also bad"], ["HR", "Fun survey", "It takes 45 minutes"], ["Gym", "We miss you", "Do you miss us?"], ["Leo", "cake in the kitchen", "it is gone, sorry"], ["Calendar", "Moved: the meeting about meetings", "New time: later"]];

const CALL_LEAKS = [
  () => said(`sorry, wrong window: ${word()}`, leak, "A password, typed into the wrong window. It happens to everyone once."),
  () => said(`demo login for all: guest / ${word()}`, leak, "'For all' now includes the recording."),
  () => said(`my screen is locked, can someone type ${pin(6)} for me`, leak, "The PIN of a laptop, in a chat with strangers."),
  () => said(`join the other call: meet.example/j/77?pwd=${rnd(9)}`, leak, "The link carries the password of the other call."),
  () => said(`curl -H "X-Api-Key: ak_${rnd(14)}" works for me`, leak, "The command works for everyone now."),
  () => said(`wifi for the guests here: ${word()}`, leak, "The guests are in the room. The chat is not."),
];
const CALL_SAFE = [
  () => said("is the password on the slide real??", safe, "Somebody pays attention. The chat itself shows no password."), () => said("you are sharing the wrong screen", safe, "True, and helpful."), () => said("meeting ID 482 119 003", safe, "An ID without the password. The host still lets you in."),
  () => said("I can see your bookmarks", safe, "Awkward, but not a leak."), () => said("please send the key later, not here", safe, "The best message in this chat."), () => said("the secret is more butter", safe, "The only secret here worth sharing."), () => said("slides: acme.example/slides", safe, "A plain address. Nothing in it lets you in."),
];
const CALL_PLAIN = ["you are on mute", "still on mute", "👍", "hi from the train", "can everyone see this?", "I have a hard stop at noon"];

const STREAM_LEAKS = [
  () => card("Stream key", `live_${pin(9)}_${rnd(14)}`, leak, "With the stream key, anyone can go live on your channel."),
  () => card("Chat bot", `oauth:${rnd(18).toLowerCase()}`, leak, "A token after 'oauth:' lets anyone write as your bot."),
  () => card("Alert box address", `alerts.example/w?token=${rnd(12)}`, leak, "The address holds a token. Anyone can send alerts to your stream."),
  () => card("Game server", `join: ${word()}`, leak, "The server password. In two minutes the server is full."),
  () => card("Donation page", `me / ${word()}`, leak, "The page that receives your money. Its password should not be on the stream."),
  () => card("Backup server", `rtmp://live.example/app/${rnd(16)}`, leak, "The part after /app/ is the stream key. Same key, another label."),
];
const STREAM_SAFE = [
  () => card("Stream key", "••••••••••••••••", safe, "Hidden, as it should be."), () => card("Server", "rtmp://live.example/app", safe, "The address is the same for everyone. The key is missing."), () => card("Command !password", "answers: nice try", safe, "A joke for the chat."),
  () => card("Channel ID", `UC${rnd(12)}`, safe, "It is in the address of the channel. Public."), () => card("Scene", "My secret base", safe, "Only the name of a scene."), () => card("Bot token", "Saved. Click to change", safe, "It says that there is a token. It does not show it."),
];
const STREAM_PLAIN = [["Bitrate", "6000 kbps"], ["Viewers", "3 (hi mom)"], ["Webcam", "On, sadly"], ["Dropped frames", "0.4%"], ["Microphone", "Too loud"]];

const HOME_LEAKS = [
  () => thing("🚪", `Front door<br>code ${pin(4)}#`, leak, "The code of the front door, on a public screen."),
  () => thing("🚨", `Alarm off<br>PIN ${pin(4)}`, leak, "The alarm works best when only you can turn it off."),
  () => thing("📶", `Home wifi<br>${word()}`, leak, "Whoever is on your wifi can reach everything in the house."),
  () => thing("📷", `Share camera<br>cam.example/v/${rnd(8)}`, leak, "Anyone with this link looks into your living room."),
  () => thing("🏠", `Garage<br>opens with ${pin(5)}`, leak, "Goodbye, bicycle."),
  () => thing("🔑", "Note for guests<br>key is under the blue pot", leak, "Not digital, still a leak. Move the key."),
];
const HOME_SAFE = [
  () => thing("🔒", "Back door<br>locked", safe, "It is locked. No code here."), () => thing("🔢", "Door code<br>changed today", safe, "It was changed. The new one is not shown."), () => thing("🤖", "Vacuum<br>stuck on a sock", safe, "Sad, but not a leak."),
  () => thing("🎂", "Secret scene<br>party mode", safe, "The name of a light scene."), () => thing("🛎️", "Doorbell<br>somebody was here", safe, "It does not say how to get in."), () => thing("📶", "Guest wifi<br>off", safe, "It is off, and there is no password here."),
];
const HOME_PLAIN = [["💡", "Kitchen<br>on"], ["🌡️", "Bedroom<br>19.5°"], ["🧺", "Washer<br>done since Tuesday"], ["📺", "TV<br>are you still watching?"], ["🪴", "Plant<br>thirsty"]];

const TICKET_LEAKS = [
  () => titled("Booking code", rnd(6, "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"), leak, "With this code and your last name, anyone can change or cancel the flight."),
  () => titled("Scan at the gate", qrCode(), leak, "The square on a boarding pass holds the booking code and your name. Do not post it."),
  () => titled("Passport no.", `X${pin(8)}`, leak, "Enough for somebody to pretend to be you."),
  () => titled("Lounge login", `room ${pin(3)}, pass ${rnd(6)}`, leak, "Free snacks for the whole internet."),
  () => titled("Paid with", `4929 ${pin(4)} ${pin(4)} ${pin(4)}`, leak, "The full card number. A receipt should show only the end."),
  () => titled("Bag locker", `no. 12, code ${pin(5)}`, leak, "Goodbye, bag."),
];
const TICKET_SAFE = [
  () => titled("Flight", `ZZ ${pin(4)}`, safe, "Everyone on the plane has the same flight number."), () => titled("Gate", `B${pin(2)}`, safe, "It is on every screen in the airport."), () => titled("Paid with", "•••• 4242", safe, "Only the last four digits. That is safe."),
  () => titled("Passport", "checked ✓", safe, "It was checked. The number is not here."), () => titled("Security", "Lane 3, take off your shoes", safe, "Another kind of security."), () => titled("Sequence", `SEQ ${pin(3)}`, safe, "It only says that you were number that-many to check in."),
];
const TICKET_PLAIN = [["Seat", "31B, the middle one"], ["Meal", "Pasta or pasta"], ["Boarding", "06:10"], ["Bags", "1, too heavy"], ["From", "London"]];

const FRIDGE_LEAKS = [
  () => line(`wifi<br><b>${word()}</b>`), () => line(`alarm<br><b>${pin(4)}</b>`), () => line(`for the babysitter:<br>door <b>${pin(4)}#</b>`), () => line(`movies login<br>pass: <b>${word()}</b>`), () => line(`kids tablet<br>PIN <b>${pin(6)}</b>`), () => line(`dad's bank card<br>PIN <b>${pin(4)}</b>`),
].map((f, i) => () => ({ ...f(), kind: "leak", note: ["The wifi password, held by a pineapple magnet.", "The code of the alarm. The camera sees the fridge too.", "The babysitter knows it. Now the call does as well.", "Everyone on the call has movies tonight.", "Now anyone can order 400 cartoons.", "A bank card PIN between the shopping list and a drawing of a horse."][i] }));
const FRIDGE_SAFE = [
  () => safe("secret ingredient:<br>cinnamon", "A real secret, but not that kind."), () => safe("password for cookies:<br>say please", "It works on parents only."), () => safe("call the<br>locksmith!", "It says that there is a problem with a lock. No code."),
  () => safe("KEY lime pie<br>Sunday", "A pie."), () => safe("new wifi code:<br>ask dad", "It says who knows it. The code is not there."), () => safe("PIN this photo<br>somewhere", "Another kind of pin."),
];
const FRIDGE_PLAIN = ["milk<br>eggs<br>more milk", "a horse,<br>by Zoe, age 5", "do not eat<br>my cheese", "vet, 15:00", "I ♥ pizza"];

const BADGE_LEAKS = [
  () => thing("🪪", `Badge ${pin(8)}<br>▌▌▍▌▍▍▌▌▍`, leak, "People print the barcode of a badge and walk in. Never post your badge."),
  () => thing("💻", `Laptop sticker<br>login: ${word()}`, leak, "The first password, on a sticker, in a photo with 212 likes."),
  () => thing("🚪", `Back of the badge<br>door ${pin(4)}#`, leak, "Somebody wrote the door code on the badge. Convenient, for everyone."),
  () => thing("🖥️", `Monitor note<br>root / ${word()}`, leak, "Look at what is behind you before you smile."),
  () => thing("📱", `Scan to sign in${qrCode()}`, leak, "A sign-in code on the screen behind you. Whoever scans it is you."),
  () => thing("🗄️", `Locker 9<br>code ${pin(4)}`, leak, "Goodbye, lunch."),
];
const BADGE_SAFE = [
  () => thing("🙂", "Name tag<br>Hello, I am new", safe, "Your name is already on the post."), () => thing("🎖️", "Access level<br>cookies", safe, "A joke on a badge."), () => thing("🧢", "Cap<br>TOP SECRET", safe, "A hat."),
  () => thing("🪪", "Badge number<br>blurred", safe, "Well done. That is how to post it."), () => thing("🧦", "Socks<br>sudo rm -rf", safe, "Strong socks. Not a leak."), () => thing("🏢", "Sign<br>Floor 4, Security", safe, "It says where security sits. They would like a word."),
];
const BADGE_PLAIN = [["☕", "Mug<br>World's OK-est dev"], ["🪴", "Plant<br>plastic"], ["🎉", "Balloon<br>Welcome!"], ["🍩", "Donut<br>half"], ["🎧", "Headphones<br>do not talk to me"]];

const HOTEL_LEAKS = [
  () => thing("🧳", `Note on the bag<br>lock ${pin(3)}`, leak, "Three digits between a stranger and your socks."),
  () => thing("🗝️", `Key card sleeve<br>room 412, PIN ${pin(4)}`, leak, "Room number and PIN together. That opens the door."),
  () => thing("📶", `Hotel wifi<br>room 412 / ${rnd(7)}`, leak, "It is your login, and it goes on your bill."),
  () => thing("🔐", `Safe<br>today's code ${pin(6)}`, leak, "The code of the safe, written on a note, on the safe."),
  () => thing("🪞", `Mirror shows laptop:<br>pass ${word()}`, leak, "Mirrors are part of the video too."),
  () => thing("📺", `TV: phone login<br>code ${pin(6)}`, leak, "The code on the TV lets any phone take over the account."),
];
const HOTEL_SAFE = [
  () => thing("🚫", "Door sign<br>do not disturb", safe, "Polite. Not a leak."), () => thing("📶", "Lobby wifi<br>free, no password", safe, "A free network has no password to leak."), () => thing("🔐", "Safe<br>closed", safe, "Closed, and no code on it."),
  () => thing("🗝️", "Key card<br>plain white", safe, "Nothing is written on it. Good."), () => thing("🧯", "Emergency plan<br>exit left", safe, "Everyone should know it."), () => thing("📞", "Reception<br>dial 9", safe, "The same in every room."),
];
const HOTEL_PLAIN = [["🍫", "Mini bar<br>$14 peanuts"], ["🛏️", "Bed<br>6 pillows, why"], ["🖼️", "Painting<br>a sad boat"], ["🧴", "Tiny shampoo<br>going home with me"], ["☕", "Kettle<br>do not ask"]];

const login = (site, who, pass, make = line, note) => make(`<b>${site}</b> ${who}<small>${pass}</small>`, note);
const VAULT_LEAKS = [
  () => login("Acme admin", "root", word(), leak, "One entry is still open. Close it before you share the app."),
  () => login("Crypto wallet", "note", some(["ocean", "tiger", "maple", "robot", "candle", "orbit", "velvet", "pepper", "anchor", "comet", "window", "lemon"], 12).join(" "), leak, "Twelve words are the wallet. Whoever reads them owns the money."),
  () => login("Two-step setup", "key", rnd(16, "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"), leak, "The setup key makes all future login codes. It is worse than one code."),
  () => login(`Bank (${word()})`, "mia@acme.example", "••••••••••••", leak, "The password field is hidden. The name of the entry is not."),
  () => login("Password hint", "main account", `it is ${word()} but with a 7`, leak, "That is not a hint. That is the password with extra steps."),
  () => login("Share link", "everyone", `vault.example/s/${rnd(16)}`, leak, "A share link opens the entry for anyone who has it."),
];
const VAULT_SAFE = [
  () => login("Mail", "sam@acme.example", "••••••••••••", safe, "Hidden, as it should be."), () => login("Shop", "sam", "Weak password", safe, "It says that it is weak, not what it is."), () => login("Old forum", "sam_2009", "Used on 14 sites", safe, "A bad habit. Not a leak."),
  () => login("Work laptop", "passkey", "Stored on this device", safe, "It says that a passkey exists. It does not show it."), () => login("Password hint", "bank", "the usual one", safe, "It helps only the owner."), () => login("Wifi", "home", "Click to show", safe, "Do not click it now."),
];
const VAULT_PLAIN = [["Music", "sam", "Last used today"], ["Recipes", "sam", "Added in 2019"], ["Games", "xX_sam_Xx", "Last used: too often"]];

const TAB_LEAKS = [
  () => leak(`admin:${word()}@router.example/setup`, "A name and a password can sit in front of the @ in an address."),
  () => leak(`acme.example/invite/admin?key=${rnd(12)}`, "An invite link that makes anyone an admin."),
  () => leak(`docs.example/d/salaries?share=${rnd(14)}`, "Anyone with the link can read it. Everyone now has the link."),
  () => leak(`mail.example/magic?login=${rnd(16)}`, "A sign-in link works like a password that you can click."),
  () => leak(`bank.example/export?session=${hex(20)}`, "The session is in the address. Copy the address, and you are in."),
  () => leak(`app.example/callback#access_token=${rnd(16)}`, "After a login, the token can stay in the address bar."),
];
const TAB_SAFE = [
  () => safe("how to change my password - Search", "A question. Not a password."), () => safe("API keys: an introduction - Docs", "The title of a help page."), () => safe("localhost:3000/secret-page", "It only works on this computer."), () => safe("strong password generator", "It shows that somebody needs one."),
  () => safe(`code.example/acme/commit/${hex(12)}`, "A commit hash. It names a version of the code."), () => safe("search?q=is+password123+bad", "Yes. Yes, it is."), () => safe(`shop.example/item/${pin(9)}?color=orange`, "A product and a color."),
];
const TAB_PLAIN = ["cat falls off table (10 hours)", "Inbox (214)", "how to exit vim", "how to look busy", "pizza near me", "New tab", "New tab", "is it Friday"];

const CLOUD_LEAKS = [
  () => row("startup script", `mysql -u root -p${rnd(9)}`, leak, "Startup scripts are readable for everyone in the account. The password follows -p."),
  () => row("secret access key", rnd(26), leak, "The secret half of a cloud key. Anyone can rent 400 servers on your bill."),
  () => row("PAYMENTS_TOKEN", `tok_live_${rnd(14)}`, leak, "The settings of a function show its values in plain text."),
  () => row("first password", `${word()} (new user)`, leak, "The first password of a new user, before the new user has seen it."),
  () => row("connection", `mongodb://ops:${rnd(9)}@db.example`, leak, "The password sits inside the address, before the @."),
  () => row("private_key", `"-----BEGIN PRIVATE KEY----- ${rnd(10)}..."`, leak, "BEGIN PRIVATE KEY is the one line that should never be on a call."),
];
const CLOUD_SAFE = [
  () => row("secret", "payments-prod (value hidden)", safe, "The name of a secret. The value is hidden."), () => row("access key ID", `AKIA${rnd(8).toUpperCase()}`, safe, "The ID is the public half. Without the secret half it opens nothing."), () => row("instance", `i-${hex(12)}`, safe, "The name of a server."),
  () => row("key rotation", "every 90 days", safe, "A good setting."), () => row("public_key", `"ssh-ed25519 AAAA${rnd(10)}"`, safe, "Public keys are public."), () => row("password policy", "12 characters or more", safe, "A rule, not a password."),
];
const CLOUD_PLAIN = [["region", "eu-central"], ["status", "running (nobody knows why)"], ["cost today", "$1,204"], ["owner", "left in 2022"], ["size", "xxxlarge"]];

const NET_LEAKS = [
  () => row("authorization", `Bearer ${eyJ()}`, leak, "Text that starts with eyJ is a login token. The browser tools show all of it."),
  () => row("cookie", `theme=dark; session=${hex(20)}`, leak, "A session cookie. Copy it, and you are logged in as that person."),
  () => row("x-api-key", `ak_${rnd(18)}`, leak, "The page sends its key with every request. Here it is."),
  () => row("form data", `user=mia&amp;password=${word()}`, leak, "The tools show what you typed, also when the page shows dots."),
  () => row("response", `{"user":"mia","reset_code":"${pin(6)}"}`, leak, "The server sent the code to the browser. That is a leak and a bug."),
  () => row("set-cookie", `remember_me=${rnd(22)}`, leak, "'Remember me' cookies work for weeks."),
];
const NET_SAFE = [
  () => row("x-request-id", hex(20), safe, "A request ID only helps you find one line in the logs."), () => row("etag", `"${hex(14)}"`, safe, "A version label for the browser cache."), () => row("allow-headers", "Authorization, X-Api-Key", safe, "Only the names of headers."),
  () => row("script-src", `'nonce-${rnd(12)}'`, safe, "It is new for every page, and everyone can see it."), () => row("integrity", `sha384-${rnd(18)}`, safe, "A checksum. It is in the page for everyone."), () => row("authorization", "(hidden by the browser)", safe, "The browser did its job."),
];
const NET_PLAIN = [["status", "200 OK"], ["content-type", "text/html"], ["content-length", "48213"], ["server", "a potato"], ["cache-control", "max-age=60"]];

const BOOK_LEAKS = [
  () => leak(`client = AI(api_key='sk-proj-${rnd(14)}')`, "Notebooks get shared with their keys inside."),
  () => leak(`db = connect('postgres://ml:${rnd(8)}@db.example/users')`, "The password sits inside the address, before the @."),
  () => leak(`${dim("Out:")} {'user': 'root', 'password': '${rnd(9)}'}`, "The code is clean. The result under it is not."),
  () => leak(`login(token='hf_${rnd(16)}')`, "One pasted token, saved with the notebook."),
  () => leak(`!pip install app --index-url https://bot:${rnd(12)}@pkg.example`, "The token is in the address, before the @."),
  () => leak(`df = read_csv('https://files.example/a.csv?sig=${rnd(14)}')`, "The 'sig' in the address opens the file for anyone."),
];
const BOOK_SAFE = [
  () => safe("key = os.environ['AI_KEY']", "It reads the key from outside. No value here."), () => safe("password = getpass()", "It asks for the password and does not show it."), () => safe("max_tokens = 4096", "How long an answer may be. Another kind of token."),
  () => safe(`${dim("Out:")} tokens: 18, 402, 7, 2291`, "Numbers for pieces of text. Not login tokens."), () => safe("secret_santa = names.sample(1)", "The only fun secret in this office."), () => safe("print(len(password))&nbsp; # 12", "It prints a length. Not the password."),
];
const BOOK_PLAIN = ["import pandas as pd", "df.head()", "# it works, do not touch", "plt.show()", `${dim("Out:")} 0.51 accuracy (a coin)`, "for i in range(10):"];

const list = (safes, plains, build, n, L, total = 8) => shuffle([...make(safes, Math.min(safes.length, hard ? 6 : 5)), ...some(plains, Math.max(0, total - (hard ? 6 : 5) - n)).map((x) => build(...[x].flat())), ...L]);
Object.assign(MAKERS, {
  lock: (n, L) => ({ who: "holds the phone up to the camera", view: "lock", items: list(LOCK_SAFE, LOCK_PLAIN, titled, n, L, 6) }),
  team: (n, L) => ({ who: "is sharing the team chat", view: "team", items: list(TEAM_SAFE, TEAM_PLAIN, (t) => said(t), n, L) }),
  mail: (n, L) => ({ who: "is sharing the inbox", view: "mail", items: list(MAIL_SAFE, MAIL_PLAIN, mailed, n, L, 7) }),
  callchat: (n, L) => ({ who: "opened the meeting chat", view: "callchat", items: list(CALL_SAFE, CALL_PLAIN, (t) => said(t), n, L, 7) }),
  stream: (n, L) => ({ who: "is setting up a live stream", view: "stream", items: list(STREAM_SAFE, STREAM_PLAIN, card, n, L) }),
  home: (n, L) => ({ who: "is showing the smart home app", view: "home", items: list(HOME_SAFE, HOME_PLAIN, thing, n, L, 9) }),
  ticket: (n, L) => ({ who: "posted a boarding pass", view: "ticket", items: list(TICKET_SAFE, TICKET_PLAIN, titled, n, L, 9) }),
  fridge: (n, L) => ({ who: "is calling from the kitchen", view: "fridge", items: list(FRIDGE_SAFE, FRIDGE_PLAIN, (t) => line(t), n, L, 9) }),
  badge: (n, L) => ({ who: "posted a photo from day one", view: "badge", items: list(BADGE_SAFE, BADGE_PLAIN, thing, n, L, 9) }),
  hotel: (n, L) => ({ who: "is calling from a hotel", view: "hotel", items: list(HOTEL_SAFE, HOTEL_PLAIN, thing, n, L, 9) }),
  vault: (n, L) => ({ who: "opened the password app", view: "vault", items: list(VAULT_SAFE, VAULT_PLAIN, login, n, L, 7) }),
  tabs: (n, L) => ({ who: "has some tabs open", view: "tabs", items: list(TAB_SAFE, TAB_PLAIN, (t) => line(t), n, L, 10) }),
  cloud: (n, L) => ({ who: "is sharing the cloud console", view: "cloud", items: list(CLOUD_SAFE, CLOUD_PLAIN, row, n, L) }),
  net: (n, L) => ({ who: "opened the browser tools", view: "net", items: list(NET_SAFE, NET_PLAIN, row, n, L) }),
  book: (n, L) => ({ who: "is sharing a notebook", view: "book", items: list(BOOK_SAFE, BOOK_PLAIN, (t) => line(t), n, L) }),
});

// Every leak of every screen. The daily challenge remembers which ones it used, by place in the list: add new ones at the end.
const toastLeak = (f) => () => { const [text, note] = f(); return put("toast", leak(`<b>${pickOne(PEOPLE)}</b><br>${text}`, note)); };
const NOTES_BOX = [() => `slow down, smile, demo login is boss / ${word()}`, () => `do NOT say that the vault PIN is ${pin(6)}`];
const POOLS = {
  env: ENV_LEAKS, example: EXAMPLE_LEAKS, code: CODE, term: TERM_LEAKS, logs: LOG_LEAKS, pr: PR_LEAKS, settings: SET_LEAKS, clip: CLIP_LEAKS, commits: COMMIT_LEAKS, err: ERR_LEAKS, cal: CAL_LEAKS, ai: TALK_LEAKS, sheet: SHEET_LEAKS,
  web: [...URLS.map((f) => () => put("url", f())), ...PAGE_LEAKS],
  cam: [...NOTE_LEAKS.map((f) => () => leak(...f())), ...BOARD_LEAKS],
  slide: [...TOASTS.slice(0, 4).map(toastLeak), ...NOTES_BOX.map((f) => () => put("notes", leak(`Speaker notes: ${f()}`, "Presenter view, on the wrong screen. It happens to everyone once.")))],
  desk: [...DESK_LEAKS, ...TOASTS.slice(4).map(toastLeak)],
  lock: LOCK_LEAKS, team: TEAM_LEAKS, mail: MAIL_LEAKS, callchat: CALL_LEAKS, stream: STREAM_LEAKS, home: HOME_LEAKS, ticket: TICKET_LEAKS, fridge: FRIDGE_LEAKS, badge: BADGE_LEAKS, hotel: HOTEL_LEAKS, vault: VAULT_LEAKS, tabs: TAB_LEAKS, cloud: CLOUD_LEAKS, net: NET_LEAKS, book: BOOK_LEAKS,
};

// Sunday: one person, one bad day. A line for every screen, "N" is the name.
const STORY = {
  env: "N opens one file, just to check one thing.", code: "N has a quick fix. It is never a quick fix.", web: "N wants to show one number in the report.", sheet: "Somebody asks N about the budget.", cam: "N turns the camera on. The room was not ready.", term: "N types faster when people watch.",
  slide: "N presents. The slides are from last year.", pr: "N asks for a review of 'a small change'.", cal: "N looks for a free hour. There is none.", desk: "N shares the whole desktop. Brave.", ai: "N asks the AI for help, in front of everyone.", commits: "Somebody asks who broke it. N scrolls back.",
  logs: "Something is on fire. N opens the logs.", example: "A new colleague needs the setup file. N helps.", settings: "N must turn on two-step sign-in. Today.", clip: "N pastes the wrong thing, and looks for the right one.", err: "The shop is down. N is not surprised.",
  lock: "The phone of N lights up. Everyone looks.", team: "N reads the team chat out loud.", mail: "N searches for one email. There are 214.", callchat: "The chat is faster than the meeting. N opens it.", stream: "N streams in the evening, to relax.", home: "The heating at home is on. N checks the app.",
  ticket: "N books a flight, far away from here.", fridge: "N takes the call from the kitchen.", badge: "N gets a new badge, and is proud of it.", hotel: "N is on a work trip. The wall is thin.", vault: "N forgot a password, and opens the right app for it.", tabs: "N looks for a tab. It is one of these.",
  cloud: "The bill is high. N opens the cloud console.", net: "'It is slow.' N opens the browser tools.", book: "The data people need N for a minute.",
};
