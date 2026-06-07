// Sample video data
const videos = [
    {
        id: 1,
        title: "Amazing Sunset View",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        likes: 1250,
        comments: 89,
        shares: 45
    },
    {
        id: 2,
        title: "Funny Cat Compilation",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        likes: 2340,
        comments: 156,
        shares: 89
    },
    {
        id: 3,
        title: "Cooking Tutorial: Pasta",
        url: "https://www.w3schools.com/html/mov_bbb.mp4",
        likes: 890,
        comments: 67,
        shares: 34
    }
];

// DOM elements
const videoContainer = document.getElementById('video-container');

// Load videos on page load
document.addEventListener('DOMContentLoaded', loadVideos);

function loadVideos() {
    videoContainer.innerHTML = '';
    
    videos.forEach(video => {
        const videoCard = document.createElement('div');
        videoCard.className = 'video-card';
        
        videoCard.innerHTML = `
            <video class="video-player" controls>
                <source src="${video.url}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
            <div class="video-info">
                <div class="video-title">${video.title}</div>
                <div class="video-stats">❤️ ${video.likes} | 💬 ${video.comments} | 🔄 ${video.shares}</div>
                <div class="video-actions">
                    <button class="btn btn-like" onclick="likeVideo(${video.id})">Like</button>
                    <button class="btn btn-comment" onclick="commentOnVideo(${video.id})">Comment</button>
                    <button class="btn btn-share" onclick="shareVideo(${video.id})">Share</button>
                    <button class="btn btn-download" onclick="downloadVideo(${video.id})">Download</button>
                    <button class="btn btn-follow" onclick="followUser(${video.id})">Follow</button>
                </div>
            </div>
        `;
        
        videoContainer.appendChild(videoCard);
    });
}

function likeVideo(id) {
    alert(`You liked video ${id}`);
}

function commentOnVideo(id) {
    const comment = prompt('Enter your comment:');
    if (comment) {
        alert(`Comment added to video ${id}: ${comment}`);
    }
}

function shareVideo(id) {
    if (navigator.share) {
        navigator.share({
            title: 'Check out this video on ENJOY',
            text: 'Amazing video on ENJOY platform',
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
    }
}

function downloadVideo(id) {
    alert('Downloading video... (In a real app, this would trigger a download)');
}

function followUser(id) {
    alert(`You are now following the creator of video ${id}`);
}

// Search functionality
function setupSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search videos...';
    searchInput.className = 'search-bar';
    
    const header = document.querySelector('header');
    header.appendChild(searchInput);
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredVideos = videos.filter(video => 
            video.title.toLowerCase().includes(searchTerm)
        );
        
        videoContainer.innerHTML = '';
        
        filteredVideos.forEach(video => {
            const videoCard = document.createElement('div');
            videoCard.className = 'video-card';
            
            videoCard.innerHTML = `
                <video class="video-player" controls>
                    <source src="${video.url}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
                <div class="video-info">
                    <div class="video-title">${video.title}</div>
                    <div class="video-stats">❤️ ${video.likes} | 💬 ${video.comments} | 🔄 ${video.shares}</div>
                    <div class="video-actions">
                        <button class="btn btn-like" onclick="likeVideo(${video.id})">Like</button>
                        <button class="btn btn-comment" onclick="commentOnVideo(${video.id})">Comment</button>
                        <button class="btn btn-share" onclick="shareVideo(${video.id})">Share</button>
                        <button class="btn btn-download" onclick="downloadVideo(${video.id})">Download</button>
                        <button class="btn btn-follow" onclick="followUser(${video.id})">Follow</button>
                    </div>
                </div>
            `;
            
            videoContainer.appendChild(videoCard);
        });
    });
}

// Add search bar when DOM is loaded
document.addEventListener('DOMContentLoaded', setupSearch);