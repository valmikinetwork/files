import { data } from "./data.js";

const dl = document.getElementById('datalist');

data.forEach(topic => {
    dl.innerHTML += `
    <li>
            <span class="banner">
                <ol class="tags">
                    <li>${topic.subject}</li>
                </ol>
                <i class="fi fi-sr-file-pdf"></i>
            </span>
            <b class="title">${topic.title}</b>
            <p class="info">${topic.author}</p>
            <a title="Download file" class="action" href="${topic.link}" target="_blank"><i class="fi fi-sr-down-to-line"></i></a>
    </li>
    `
});