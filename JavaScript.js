// Dynamic Audio Context Object Created
const audio = new Audio();

// Dummy Tracks Data (Aap yahan apni files ka link daal sakte hain)
const songs = [
    { title: "Inaam", artist: "Jasleen Royal Ft. Badshah", path: "Inaam.mp3" },
    { title: "Hum Tere Pyar Mein", artist: "Meena Kumari ", path: "Hum Tere Pyar Mein.mp3" },
    { title: "I’m Done", artist: "Maan Panu", path: "" }
];

let songIndex = 0;
let isPlaying = false;

// DOM Elements
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume');
const playlistContainer = document.getElementById('playlist');

// Load Initial Song Setup
function loadSong(song) {
    title.innerText = song.title;
    artist.innerText = song.artist;
    audio.src = song.path;
}

// Play & Pause Logic
function playSong() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    audio.pause();
}

playBtn.addEventListener('click', () => (isPlaying ? pauseSong() : playSong()));

// Next & Previous Controls
function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    updatePlaylistUI();
    if (isPlaying) playSong();
}

function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    updatePlaylistUI();
    if (isPlaying) playSong(); // Autoplay functionality integrated
}

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

// Automatically play next song when one ends (Autoplay Bonus Feature)
audio.addEventListener('ended', nextSong);

// Update Progress Bar & Time Stamps
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.value = progressPercent;

        // Calculate minutes and seconds
        let currentMins = Math.floor(audio.currentTime / 60);
        let currentSecs = Math.floor(audio.currentTime % 60);
        let durMins = Math.floor(audio.duration / 60);
        let durSecs = Math.floor(audio.duration % 60);

        if (currentSecs < 10) currentSecs = `0${currentSecs}`;
        if (durSecs < 10) durSecs = `0${durSecs}`;

        currentTimeEl.innerText = `${currentMins}:${currentSecs}`;
        durationEl.innerText = `${durMins}:${durSecs}`;
    }
});

// User seek operation
progress.addEventListener('input', () => {
    const seekTime = (progress.value / 100) * audio.duration;
    audio.currentTime = seekTime;
});

// Volume Adjustment
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

// Build Playlist UI dynamically
function buildPlaylist() {
    playlistContainer.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.innerText = `${song.title} - ${song.artist}`;
        li.setAttribute('data-index', index);
        
        li.addEventListener('click', () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            updatePlaylistUI();
            playSong();
        });

        playlistContainer.appendChild(li);
    });
    updatePlaylistUI();
}

function updatePlaylistUI() {
    const items = playlistContainer.querySelectorAll('li');
    items.forEach((item, index) => {
        if (index === songIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Initialize Application
loadSong(songs[songIndex]);
buildPlaylist();