
const songs = [
    {
        name: "SoundHelix Song 1",
        artist: "T. Schürger",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500"
    },
    {
        name: "SoundHelix Song 2",
        artist: "T. Schürger",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500"
    },
    {
        name: "SoundHelix Song 3",
        artist: "T. Schürger",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500"
    },
    {
        name: "SoundHelix Song 4",
        artist: "T. Schürger",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500"
    },
    {
        name: "SoundHelix Song 5",
        artist: "T. Schürger",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500"
    }
];

const audio = new Audio();

let currentSong = 0;
let isPlaying = false;

// HTML elements
const songName = document.getElementById("song-name");
const artistName = document.getElementById("artist-name");
const albumImage = document.getElementById("album-image");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

// Load song
function loadSong(index) {

    audio.src = songs[index].src;

    songName.textContent = songs[index].name;
    artistName.textContent = songs[index].artist;

    albumImage.src = songs[index].image;

    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    displayPlaylist();
}

// Display playlist
function displayPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const item = document.createElement("div");

        item.classList.add("playlist-item");

        if (index === currentSong) {
            item.classList.add("active");
        }

        const title = document.createElement("strong");
        title.textContent = song.name;

        const artist = document.createElement("p");
        artist.textContent = song.artist;

        item.appendChild(title);
        item.appendChild(artist);

        item.addEventListener("click", () => {

            currentSong = index;

            loadSong(currentSong);

            playSong();

        });

        playlist.appendChild(item);

    });
}

// Play song
function playSong() {

    audio.play()
        .then(() => {

            isPlaying = true;
            playBtn.textContent = "⏸";

        })
        .catch((error) => {

            isPlaying = false;
            playBtn.textContent = "▶";

            console.log("Unable to play audio:", error);

        });
}

// Pause song
function pauseSong() {

    audio.pause();

    isPlaying = false;

    playBtn.textContent = "▶";
}

// Play / Pause
playBtn.addEventListener("click", () => {

    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }

});

// Next song
function nextSong() {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);

    playSong();
}

// Previous song
function prevSong() {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);

    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Format time
function formatTime(time) {

    if (!Number.isFinite(time)) {
        return "0:00";
    }

    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");
}

// Update duration
audio.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(audio.duration);

});

// Update progress
audio.addEventListener("timeupdate", () => {

    if (audio.duration) {

        progress.value = (audio.currentTime / audio.duration) * 100;

        currentTime.textContent = formatTime(audio.currentTime);

    }

});

// Seek song
progress.addEventListener("input", () => {

    if (audio.duration) {

        audio.currentTime = (progress.value / 100) * audio.duration;

    }

});

// Volume control
volume.addEventListener("input", () => {

    audio.volume = Number(volume.value);

});

// Automatically play next song
audio.addEventListener("ended", nextSong);

// Handle audio errors
audio.addEventListener("error", () => {

    console.log("Audio file could not be loaded.");

});

// Load first song
loadSong(currentSong);
