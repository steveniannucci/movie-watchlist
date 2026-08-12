let mainContainer = document.querySelector("#main-container");
const searchQuery = document.querySelector("#search-input").value;

document.querySelector("search-bar").addEventListener("submit", (e) => {
    e.preventDefault();
    mainContainer.innerHTML = ``;
    mainContainer.innerHTML += `
    <div>
        <div>
            <h2>Movie Title</h2>
        </div>
        
    </div>`
    
})

/* <img id="movie-icon" src="./images/movie-icon.svg">
                <span id="default-span">Start exploring</span> */