const url = "https://newsapi.org/v2/top-headlines?country=us&category=technology&apiKey=46fef54be8a54c43812cec8fcec750fa";

fetch(url)
    .then(response => response.json())
    .then(data => {
        let articles = data.articles;
        let newsBox = document.getElementById("news-container");
        newsBox.innerHTML = "";

        articles.forEach(item => {
            newsBox.innerHTML += `
                <div class="news-card">
                    <h2>${item.title}</h2>
                    <p>${item.description}</p>
                    <a href="${item.url}" target="_blank">Read More</a>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Error fetching news:", error);
    });
