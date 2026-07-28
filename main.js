// Main Variables 

let theInput = document.querySelector(".get-repos input");
let getButton = document.querySelector(".get-button");
let reposData = document.querySelector(".show-data");

    getButton.onclick = function() {
        getRepos();
    }

// Get Repos Function 
function getRepos() {
    if (theInput.value == "") { // If Value Is Empty 
        reposData.innerHTML = "<span>Please Write Github Username.</span>";
    } else {
        fetch(`https://api.github.com/users/${theInput.value}/repos`)
        .then((res) => {
            if (!res.ok) {
                throw new Error("User Not Found");
            }
            return res.json();
        })
        .then((repos) => {
        // Empty The Container 
        reposData.innerHTML = "";

        // حماية إضافية: لو الحساب موجود بس معندوش مستودعات عامة
            if (repos.length === 0) {
                reposData.innerHTML = "<span>This User Has No Public Repositories.</span>";
                return;
            }
        // Loop In The Repositories
        repos.forEach(repo => {
            let mainDiv = document.createElement("div");
            let repoName = document.createTextNode(repo.name);

            mainDiv.appendChild(repoName);

            let theUrl = document.createElement("a");
            let theUrlText = document.createTextNode("Visit");

            theUrl.appendChild(theUrlText);

            theUrl.href = `https://github.com/${theInput.value}/${repo.name}`;

            theUrl.setAttribute('target', '_blank');

            mainDiv.appendChild(theUrl);

            let starsSpan = document.createElement("span");
            let starsText = document.createTextNode(`Stars ${repo.stargazers_count}`);

            starsSpan.appendChild(starsText);

            mainDiv.appendChild(starsSpan);

            mainDiv.className = 'repo-box';

            reposData.appendChild(mainDiv);
        });

        })
        .catch((error) => {
            reposData.innerHTML = `<span> ${error.message}</span>`;
        })
    }
}
