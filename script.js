fetch("events.json")
  .then((response) => {
    // Reject HTTP errors before trying to parse the response body.
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  })
  .then((events) => {
    if (!Array.isArray(events)) {
      throw new TypeError("Expected repository events to be an array");
    }

    const list = document.querySelector("#starred");
    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });
    document.querySelector("#status").textContent = events.length
      ? `Loaded ${events.length} starred repositories.`
      : "No starred repositories yet.";
  })
  .catch((error) => {
    // Show fetch, HTTP, and data errors instead of leaving the list silently blank.
    console.error("Unable to load starred repositories.", error);
    document.querySelector("#status").textContent =
      "Unable to load starred repositories. Please try again later.";
  });
