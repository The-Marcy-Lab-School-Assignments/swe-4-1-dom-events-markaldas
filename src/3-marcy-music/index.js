const playlists = [
  {
    title: 'Chill Vibes',
    image: './img/playlist-chill.jpg',
    description: 'A playlist for chill vibes',
  },
  {
    title: 'Focus',
    image: './img/playlist-focus.jpg',
    description: 'A playlist for focus',
  },
  {
    title: 'Late Night',
    image: './img/playlist-late-night.jpg',
    description: 'A playlist for late night',
  },
  {
    title: 'Love Songs',
    image: './img/playlist-love.jpg',
    description: 'A playlist for love songs',
  },
  {
    title: 'Oldies',
    image: './img/playlist-oldies.jpg',
    description: 'A playlist for oldies',
  },
  {
    title: 'Sad',
    image: './img/playlist-sad.jpg',
    description: 'A playlist for sad songs',
  },
];

// Add your code here...

const ul = document.querySelector('#playlists-grid');


playlists.forEach((playlist) => {
  const playlistLi = document.createElement('li');
  const playlistImg = document.createElement('img');
  const playlistP = document.createElement('p');
  playlistLi.classList.add("playlist-card");
  playlistLi.setAttribute('data-title', playlist.title);
  playlistImg.src = playlist.image;
  playlistImg.alt = 'A playlist';
  playlistP.textContent = playlist.description;

  playlistLi.append(playlistImg, playlistP);
  ul.append(playlistLi);

  ul.addEventListener('click', (playlist) => {

    const clickedLi = playlist.target.closest('li');
    clickedLi.classList.add('selected');
    const playingTitle = document.querySelector('#now-playing-title');
    playingTitle.textContent = playlist.title;
  })
});



