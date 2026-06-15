// Companion audio tracks metadata mapping
const TRACKS = [
  {
    id: 'hz-hatice',
    name: 'Hz. Hatice (Seyyidetün-Nisa)',
    subtitle: 'Peygamberimizin En Büyük Desteği',
    file: 'assets/Hz-Hatice-Seyyide.mp3',
    starType: 'main-sequence',
    starName: 'Main Sequence Star'
  },
  {
    id: 'hz-aise',
    name: 'Hz. Aişe-i Sıddıka',
    subtitle: 'Müminlerin Annesi, İlim Pınarı',
    file: 'assets/Hz-Aise-Siddika.mp3',
    starType: 'main-sequence',
    starName: 'Main Sequence Star'
  },
  {
    id: 'hz-omer',
    name: 'Hz. Ömer (ül-Faruk)',
    subtitle: 'Adaletin ve Hakkaniyetin Simgesi',
    file: 'assets/Hz-Omer-ul-Faruk.mp3',
    starType: 'red-giant',
    starName: 'Red Giant'
  },
  {
    id: 'hz-ali',
    name: 'Hz. Ali (Haydar-ı Kerrar)',
    subtitle: 'İlmin Kapısı, Allah\'ın Aslanı',
    file: 'assets/Hz-Ali-Haydar-i-Kerrar.mp3',
    starType: 'red-giant',
    starName: 'Red Giant'
  },
  {
    id: 'hz-osman',
    name: 'Hz. Osman (Zinnureyn)',
    subtitle: 'Haya ve Cömertlik Timsali',
    file: 'assets/Hz-Osman-zinnureyn.mp3',
    starType: 'white-dwarf',
    starName: 'White Dwarf'
  },
  {
    id: 'ummu-seleme',
    name: 'Ümmü Seleme Validemiz',
    subtitle: 'Fikir ve Metanet Sahibi Anne',
    file: 'assets/Ummu-Seleme-validemiz.mp3',
    starType: 'white-dwarf',
    starName: 'White Dwarf'
  },
  {
    id: 'hz-bilal',
    name: 'Hz. Bilal-i Habeşî',
    subtitle: 'İslam\'ın İlk Müezzini',
    file: 'assets/Hz-Bilal-Habesii.mp3',
    starType: 'neutron-star',
    starName: 'Neutron Star'
  },
  {
    id: 'hz-cafer',
    name: 'Hz. Cafer-i Tayyar',
    subtitle: 'Kanatlanan Kahraman',
    file: 'assets/Hz-Cafer-i-Tayyar.mp3',
    starType: 'neutron-star',
    starName: 'Neutron Star'
  },
  {
    id: 'hz-musab',
    name: 'Hz. Mus\'ab bin Umeyr',
    subtitle: 'İslam\'ın İlk Muallimi',
    file: 'assets/Hz-Mus-ab-b-Umeyr-ilk-muallim.mp3',
    starType: 'red-dwarf',
    starName: 'Red Dwarf'
  },
  {
    id: 'hz-fatima',
    name: 'Hz. Fatıma (Ez-Zehra)',
    subtitle: 'Cennet Kadınlarının Seyyidesi',
    file: 'assets/Hz-Fatima-Ez-Zehra.mp3',
    starType: 'red-dwarf',
    starName: 'Red Dwarf'
  },
  {
    id: 'ebu-huzeyfe',
    name: 'Ebu Huzeyfe',
    subtitle: 'Sadakat ve Teslimiyet Timsali',
    file: 'assets/Ebu-Huzeyfe.mp3',
    starType: 'brown-dwarf',
    starName: 'Brown Dwarf'
  },
  {
    id: 'sad-bin-ebu-vakkas',
    name: 'Sa\'d bin Ebu Vakkas',
    subtitle: 'İslam\'ın Okçusu, Kahraman Süvari',
    file: 'assets/Sad-bin-Ebu-Vakkas.mp3',
    starType: 'brown-dwarf',
    starName: 'Brown Dwarf'
  }
];

// SVGs for the 6 star categories
const STAR_SVGS = {
  'main-sequence': `
    <svg viewBox="0 0 100 100" class="star-svg main-sequence-star">
      <defs>
        <radialGradient id="ms-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="25%" stop-color="#fff6cc" />
          <stop offset="70%" stop-color="#ffd214" />
          <stop offset="100%" stop-color="#e6a100" />
        </radialGradient>
        <filter id="ms-glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="50" cy="50" r="38" fill="url(#ms-grad)" filter="url(#ms-glow)" class="star-core" />
      <path d="M 50,5 L 54,42 L 95,50 L 54,58 L 50,95 L 46,58 L 5,50 L 46,42 Z" fill="#ffd214" opacity="0.3" class="star-rays" />
    </svg>
  `,
  'red-giant': `
    <svg viewBox="0 0 100 100" class="star-svg red-giant-star">
      <defs>
        <radialGradient id="rg-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff9900" />
          <stop offset="40%" stop-color="#ff3c00" />
          <stop offset="85%" stop-color="#cc0000" />
          <stop offset="100%" stop-color="#660000" />
        </radialGradient>
        <filter id="rg-glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <!-- Background giant halo -->
      <circle cx="50" cy="50" r="44" fill="#ff3c00" opacity="0.15" class="star-corona" />
      <circle cx="50" cy="50" r="36" fill="url(#rg-grad)" filter="url(#rg-glow)" class="star-core" />
      <!-- Solar flares -->
      <g class="star-flares">
        <path d="M 50,14 C 55,25 60,25 60,30 C 60,35 50,38 50,42" stroke="#ff3c00" stroke-width="2" fill="none" opacity="0.6" />
        <path d="M 86,50 C 75,55 75,60 70,60 C 65,60 62,50 58,50" stroke="#ff3c00" stroke-width="2" fill="none" opacity="0.6" />
        <path d="M 50,86 C 45,75 40,75 40,70 C 40,65 50,62 50,58" stroke="#ff3c00" stroke-width="2" fill="none" opacity="0.6" />
        <path d="M 14,50 C 25,45 25,40 30,40 C 35,40 38,50 42,50" stroke="#ff3c00" stroke-width="2" fill="none" opacity="0.6" />
      </g>
    </svg>
  `,
  'white-dwarf': `
    <svg viewBox="0 0 100 100" class="star-svg white-dwarf-star">
      <defs>
        <radialGradient id="wd-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="40%" stop-color="#e3f2fd" />
          <stop offset="85%" stop-color="#90caf9" />
          <stop offset="100%" stop-color="#42a5f5" />
        </radialGradient>
        <filter id="wd-glow">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="50" cy="50" r="46" fill="#e3f2fd" opacity="0.1" class="star-corona" />
      <circle cx="50" cy="50" r="22" fill="url(#wd-grad)" filter="url(#wd-glow)" class="star-core" />
      <!-- Magnetic field lines representation -->
      <path d="M 50,28 C 30,28 30,72 50,72 C 70,72 70,28 50,28 Z" fill="none" stroke="#90caf9" stroke-dasharray="2,2" opacity="0.4" class="field-line" />
      <path d="M 50,15 C 15,15 15,85 50,85 C 85,85 85,15 50,15 Z" fill="none" stroke="#90caf9" stroke-dasharray="3,3" opacity="0.2" class="field-line-outer" />
    </svg>
  `,
  'neutron-star': `
    <svg viewBox="0 0 100 100" class="star-svg neutron-star">
      <defs>
        <radialGradient id="ns-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="50%" stop-color="#e0f7fa" />
          <stop offset="90%" stop-color="#00e5ff" />
          <stop offset="100%" stop-color="#00838f" />
        </radialGradient>
        <filter id="ns-glow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <!-- Pulsar Jets -->
      <g class="pulsar-jets">
        <!-- Top Jet -->
        <polygon points="50,45 25,0 75,0" fill="url(#ns-jet-grad-top)" opacity="0.4" />
        <!-- Bottom Jet -->
        <polygon points="50,55 25,100 75,100" fill="url(#ns-jet-grad-bot)" opacity="0.4" />
      </g>
      <linearGradient id="ns-jet-grad-top" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#00e5ff" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#00e5ff" stop-opacity="0" />
      </linearGradient>
      <linearGradient id="ns-jet-grad-bot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#00e5ff" stop-opacity="0.8" />
        <stop offset="100%" stop-color="#00e5ff" stop-opacity="0" />
      </linearGradient>
      
      <circle cx="50" cy="50" r="16" fill="url(#ns-grad)" filter="url(#ns-glow)" class="star-core" />
    </svg>
  `,
  'red-dwarf': `
    <svg viewBox="0 0 100 100" class="star-svg red-dwarf-star">
      <defs>
        <radialGradient id="rd-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff8a80" />
          <stop offset="40%" stop-color="#ff5252" />
          <stop offset="85%" stop-color="#d50000" />
          <stop offset="100%" stop-color="#5d0000" />
        </radialGradient>
        <filter id="rd-glow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <circle cx="50" cy="50" r="28" fill="url(#rd-grad)" filter="url(#rd-glow)" class="star-core" />
    </svg>
  `,
  'brown-dwarf': `
    <svg viewBox="0 0 100 100" class="star-svg brown-dwarf-star">
      <defs>
        <radialGradient id="bd-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#d84315" />
          <stop offset="35%" stop-color="#8c2f11" />
          <stop offset="75%" stop-color="#4e1505" />
          <stop offset="100%" stop-color="#210500" />
        </radialGradient>
        <filter id="bd-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id="bd-clip">
          <circle cx="50" cy="50" r="32" />
        </clipPath>
      </defs>
      <!-- Base Glowing Sphere -->
      <circle cx="50" cy="50" r="32" fill="url(#bd-grad)" filter="url(#bd-glow)" class="star-core" />
      <!-- Striped atmosphere clipping -->
      <g clip-path="url(#bd-clip)" opacity="0.35" class="star-bands">
        <rect x="10" y="32" width="80" height="4" fill="#ff7043" />
        <rect x="10" y="44" width="80" height="3" fill="#bf360c" />
        <rect x="10" y="52" width="80" height="5" fill="#ff7043" />
        <rect x="10" y="60" width="80" height="2" fill="#3e1b0f" />
      </g>
    </svg>
  `
};

// Application State
let currentTrackIndex = -1;
let isPlaying = false;
let isSequenceMode = true; // Auto-play the next song by default

// Audio Element
const audioPlayer = new Audio();

// DOM Elements
const trackListContainer = document.getElementById('track-list');
const bottomPlayer = document.getElementById('bottom-player');
const currentStarIcon = document.getElementById('current-star-icon');
const currentTrackTitle = document.getElementById('current-track-title');
const currentTrackSubtitle = document.getElementById('current-track-subtitle');
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const progressContainer = document.getElementById('progress-container');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');
const sequenceToggle = document.getElementById('sequence-toggle');
const volumeSlider = document.getElementById('volume-slider');
const volumeIcon = document.getElementById('volume-icon');

// Initialize App
function init() {
  renderTrackList();
  setupEventListeners();
  
  // Set initial volume
  audioPlayer.volume = parseFloat(volumeSlider.value);
}

// Render the 12 companion tracks
function renderTrackList() {
  trackListContainer.innerHTML = '';
  TRACKS.forEach((track, index) => {
    const card = document.createElement('div');
    card.className = `track-card star-theme-${track.starType}`;
    card.dataset.index = index;
    card.id = `card-${track.id}`;

    // Generate inner structure
    card.innerHTML = `
      <div class="card-icon-container">
        ${STAR_SVGS[track.starType]}
      </div>
      <div class="card-details">
        <h3 class="companion-name">${track.name}</h3>
        <p class="companion-subtitle">${track.subtitle}</p>
        <span class="track-duration" id="duration-${track.id}">--:--</span>
      </div>
      <button class="card-play-btn" aria-label="Dinle">
        <svg viewBox="0 0 24 24" class="play-svg"><path d="M8,5v14l11-7L8,5z"/></svg>
        <svg viewBox="0 0 24 24" class="pause-svg"><path d="M6,19h4V5H6V19z M14,5v14h4V5H14z"/></svg>
      </button>
    `;

    // Add click event for play card
    card.querySelector('.card-play-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      selectAndPlayTrack(index);
    });
    
    card.addEventListener('click', () => {
      selectAndPlayTrack(index);
    });

    trackListContainer.appendChild(card);

    // Preload audio metadata to display durations in the list
    const tempAudio = new Audio();
    tempAudio.src = track.file;
    tempAudio.addEventListener('loadedmetadata', () => {
      const durationEl = document.getElementById(`duration-${track.id}`);
      if (durationEl) {
        durationEl.textContent = formatTime(tempAudio.duration);
      }
    });
  });
}

// Format time utility (seconds -> mm:ss)
function formatTime(secs) {
  if (isNaN(secs)) return '00:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

// Select track, prepare, and play
function selectAndPlayTrack(index) {
  if (index < 0 || index >= TRACKS.length) return;

  const sameTrack = currentTrackIndex === index;
  currentTrackIndex = index;
  const track = TRACKS[currentTrackIndex];

  // Update UI Card classes
  document.querySelectorAll('.track-card').forEach((card, idx) => {
    if (idx === currentTrackIndex) {
      card.classList.add('active');
    } else {
      card.classList.remove('active');
      card.classList.remove('playing');
    }
  });

  const activeCard = document.getElementById(`card-${track.id}`);

  if (sameTrack) {
    // Toggle play state on same track
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  } else {
    // Play new track
    audioPlayer.src = track.file;
    
    // Show active track in bottom player bar
    currentStarIcon.innerHTML = STAR_SVGS[track.starType];
    currentTrackTitle.textContent = track.name;
    currentTrackSubtitle.textContent = track.subtitle;
    
    // Add current class to active star SVG in the bar
    currentStarIcon.firstElementChild.classList.add('playing');
    
    // Show bottom player if hidden
    bottomPlayer.classList.add('show');
    
    // Play audio
    playAudio();
  }
}

// Play Audio
function playAudio() {
  audioPlayer.play().then(() => {
    isPlaying = true;
    updatePlaybackUI();
  }).catch(err => {
    console.error('Audio playback failed:', err);
    isPlaying = false;
    updatePlaybackUI();
  });
}

// Pause Audio
function pauseAudio() {
  audioPlayer.pause();
  isPlaying = false;
  updatePlaybackUI();
}

// Update Play/Pause icons in the bottom player and active card
function updatePlaybackUI() {
  const activeTrack = TRACKS[currentTrackIndex];
  const activeCard = activeTrack ? document.getElementById(`card-${activeTrack.id}`) : null;

  if (isPlaying) {
    // Bottom player play icon -> pause icon
    playPauseBtn.classList.add('playing');
    // Active card icon -> pause icon
    if (activeCard) {
      activeCard.classList.add('playing');
    }
    // Add active animation class to SVG star
    if (currentStarIcon.firstElementChild) {
      currentStarIcon.firstElementChild.classList.add('playing');
    }
  } else {
    // Bottom player pause icon -> play icon
    playPauseBtn.classList.remove('playing');
    // Active card icon -> play icon
    if (activeCard) {
      activeCard.classList.remove('playing');
    }
    // Remove animation class from SVG star
    if (currentStarIcon.firstElementChild) {
      currentStarIcon.firstElementChild.classList.remove('playing');
    }
  }
}

// Setup player event listeners
function setupEventListeners() {
  // Play Pause button toggle
  playPauseBtn.addEventListener('click', () => {
    if (currentTrackIndex === -1) {
      // If nothing loaded, play the first track
      selectAndPlayTrack(0);
    } else {
      if (isPlaying) {
        pauseAudio();
      } else {
        playAudio();
      }
    }
  });

  // Previous Track
  prevBtn.addEventListener('click', () => {
    let prevIndex = currentTrackIndex - 1;
    if (prevIndex < 0) prevIndex = TRACKS.length - 1; // Wrap around
    selectAndPlayTrack(prevIndex);
  });

  // Next Track
  nextBtn.addEventListener('click', playNextTrack);

  // Audio Player Event Listeners
  audioPlayer.addEventListener('timeupdate', () => {
    const duration = audioPlayer.duration || 0;
    const currentTime = audioPlayer.currentTime || 0;
    
    // Update progress bar
    if (duration > 0) {
      const percentage = (currentTime / duration) * 100;
      progressBar.style.width = `${percentage}%`;
    } else {
      progressBar.style.width = '0%';
    }
    
    // Update timestamps
    currentTimeEl.textContent = formatTime(currentTime);
  });

  audioPlayer.addEventListener('loadedmetadata', () => {
    durationTimeEl.textContent = formatTime(audioPlayer.duration);
  });

  audioPlayer.addEventListener('ended', () => {
    if (isSequenceMode) {
      // Play next in list
      playNextTrack();
    } else {
      // Stop and reset playing state
      isPlaying = false;
      updatePlaybackUI();
      audioPlayer.currentTime = 0;
    }
  });

  // Click on progress container to scrub audio position
  progressContainer.addEventListener('click', (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    if (duration > 0) {
      audioPlayer.currentTime = (clickX / width) * duration;
    }
  });

  // Sequence Play Toggle
  sequenceToggle.addEventListener('click', () => {
    isSequenceMode = !isSequenceMode;
    if (isSequenceMode) {
      sequenceToggle.classList.add('active');
      sequenceToggle.setAttribute('title', 'Liste Sırasıyla Çalınıyor');
    } else {
      sequenceToggle.classList.remove('active');
      sequenceToggle.setAttribute('title', 'Sıralı Çalma Kapalı');
    }
  });

  // Volume control
  volumeSlider.addEventListener('input', (e) => {
    const vol = parseFloat(e.target.value);
    audioPlayer.volume = vol;
    updateVolumeIcon(vol);
  });

  volumeIcon.addEventListener('click', () => {
    if (audioPlayer.volume > 0) {
      audioPlayer.dataset.lastVolume = audioPlayer.volume;
      audioPlayer.volume = 0;
      volumeSlider.value = 0;
      updateVolumeIcon(0);
    } else {
      const lastVol = parseFloat(audioPlayer.dataset.lastVolume || '0.5');
      audioPlayer.volume = lastVol;
      volumeSlider.value = lastVol;
      updateVolumeIcon(lastVol);
    }
  });
}

// Next track logic
function playNextTrack() {
  if (currentTrackIndex === -1) {
    selectAndPlayTrack(0);
    return;
  }
  let nextIndex = currentTrackIndex + 1;
  // If sequence mode reaches the end, wrap to first or stop
  if (nextIndex >= TRACKS.length) {
    nextIndex = 0;
  }
  selectAndPlayTrack(nextIndex);
}

// Update the speaker icon based on volume level
function updateVolumeIcon(vol) {
  if (vol === 0) {
    volumeIcon.innerHTML = `<svg viewBox="0 0 24 24"><path d="M16.5,12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45,2.45C16.42,12.43,16.5,12.22,16.5,12z M19,12c0,0.94-0.2,1.82-0.54,2.64l1.51,1.51 C20.63,14.91,21,13.5,21,12c0-4.28-2.99-7.86-7-8.77v2.06C17.55,6.17,19,8.91,19,12z M4.27,3L3,4.27L7.73,9H3v6h4l5,5v-6.73l4.25,4.25 C15.4,18.02,14.25,18.43,13,18.54v2.02c1.79-0.18,3.43-0.89,4.74-1.99l2.99,2.99L22,20.27L4.27,3z M12,4L9.91,6.09L12,8.18V4z"/></svg>`;
  } else if (vol < 0.5) {
    volumeIcon.innerHTML = `<svg viewBox="0 0 24 24"><path d="M18.5,12c0-1.77-1.02-3.29-2.5-4.03v8.05C17.48,15.29,18.5,13.77,18.5,12z M5,9v6h4l5,5V4L9,9H5z"/></svg>`;
  } else {
    volumeIcon.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3,9v6h4l5,5V4L9,9H3z M16.5,12c0-1.77-1.02-3.29-2.5-4.03v8.05C15.48,15.29,16.5,13.77,16.5,12z M14,3.23v2.06c2.89,0.86,5,3.54,5,6.71s-2.11,5.85-5,6.71v2.06c4.01-0.91,7-4.49,7-8.77S18.01,4.14,14,3.23z"/></svg>`;
  }
}

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('Service Worker registered successfully with scope:', reg.scope))
      .catch(err => console.error('Service Worker registration failed:', err));
  });
}

// Start application
document.addEventListener('DOMContentLoaded', init);
