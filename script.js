const loadData = () => {
    const url = "https://jsonplaceholder.typicode.com/posts";

    fetch(url)
        .then(res => res.json())
        .then(data => displayData(data))
}

const displayData = (posts) => {

    const postContainer = document.getElementById("post-container");
    // console.log(postContainer);
    postContainer.innerHTML = "";

    

    posts.forEach((post) => {
        const postCard = document.createElement("div")

        postCard.innerHTML = `
        <div class="post-card">
            <h2>${post.title}</h2>
            <p>
                ${post.body}
            </p>

        </div>
        `
    postContainer.append(postCard);

    });  
    

}