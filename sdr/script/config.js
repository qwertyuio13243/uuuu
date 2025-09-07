// zoom
zoom.zoom = 0.9

//  WELCOME
/* welcomeSpan.textContent = 'Welcome' */
/* welcomeMessage.textContent = 'Get ready for an amazing experience!' */

// here is the
backgroundvideo.src = "https://cdn.discordapp.com/attachments/1365551416516677683/1385625915580485682/cRspGcKyhzgWCExG.mp4?ex=6856c031&is=68556eb1&hm=f5f1c04badd04f345899a98d040a7bdeb3284f332f8754247de98e3465ff6e98&"
backgroundvideo.autoplay = true
backgroundvideo.loop = true
backgroundvideo.muted = true
backgroundvideo.playsInline = true

/* console.log(backgroundvideo) */
/* videoverlay.style.background = 'linear-gradient(135deg, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.0) 100%)'  */

// STAFF
stafftitle.textContent = "'3naty's Family "
FirstStaffName.textContent = 'BoShhab'
FirstStaffRole.textContent = ''
FirstStaffImg.setAttribute('src', 'img/person1.png')
FirstStaffRole.style.background = 'linear-gradient(135deg, #ff4757, #ff6b81)'
FirstStaffRole.style.boxShadow = '0 2px 10px rgba(255,71,87,0.3)'

SecondStaffName.textContent = 'Bo3of'
SecondStaffRole.textContent = ''
SecondStaffImg.setAttribute('src', 'img/person2.png')
SecondStaffRole.style.background = 'linear-gradient(135deg, #ffa502, #ffb84d)' 
SecondStaffRole.style.boxShadow = '0 2px 10px rgba(255,165,2,0.3)'


// UPDATES
updatestitle.textContent = 'UPDATES / NEWS'
lastupdates.textContent = 'LAST UPDATED: 16:35 2023-06-07'
p.innerHTML = `<p>discord.gg/uaee</p>`
p2.innerHTML = `<p>-</p>`

// INFORMATION
infotitle.textContent = 'SERVER INFORMATION'
i.innerHTML = `<p>Discord.gg/UAEE</p>`
i2.innerHTML = `<p>-/p>`

// LOGO
logo.setAttribute('src', 'logo/logo.png')

// DEFAULT SONGS don't touch here
window.updateDefaultSongs = function(newSongs) {
    songs = newSongs;
    updatePlaylistDisplay();
}

window.defaultSongs = [
    { file: 'song/song1.mp3', name: 'Haeven', thumbnail: 'img/default.png' }
];

// Update default songs don't touch here
window.updateDefaultSongs(window.defaultSongs);
