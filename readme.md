

# GitHub Activity CLI

A simple command-line application built with Node.js that fetches and displays a GitHub user's recent public activity using the GitHub Events API.

## About the Project

GitHub Activity CLI allows users to view the recent public activities of any GitHub user directly from their terminal.

Instead of opening GitHub in a browser, you can provide a username and see activities such as pushing code, starring repositories, creating forks, and interacting with issues.

This project was built to practise working with APIs, asynchronous JavaScript, command-line arguments, and error handling in Node.js.

## Features

- Fetches recent public GitHub activity using the GitHub Events API.
- Displays different types of GitHub activities.
- Shows the repository associated with each activity.
- Displays activity dates in a readable format.
- Handles missing usernames.
- Handles HTTP errors, including 404, 403, and 500.
- Handles network errors using `try...catch`.
- Provides a default message for unrecognised event types.

## Technologies Used

- **Node.js** – JavaScript runtime.
- **JavaScript** – Application logic.
- **GitHub Events API** – Retrieves public GitHub activity.
- **Fetch API** – Makes HTTP requests.

## Requirements

Before running the project, make sure you have:

- [Node.js](https://nodejs.org/) installed.
- An active internet connection.

No external dependencies are required.

## How to Run

**1. Clone the repository**

Open your terminal and clone the project:

```bash
git clone <your-repository-url>
```

**2. Navigate into the project folder**

```bash
cd github-activity
```

**3. Run the application**

Provide a GitHub username as a command-line argument:

```bash
node app.js <username>
```

Replace `<username>` with the GitHub username you want to inspect.

For example:

```bash
node app.js torvalds
```

## Example Output

```text
Pushed changes to torvalds/linux on December 14, 2026
Starred torvalds/some-repository on December 13, 2026
Forked torvalds/another-repository on December 12, 2026
Interacted with an issue.
```

*The actual output depends on the user's recent public GitHub activity.*

## Error Handling

The application handles different error situations:

| Error | Description |
|---|---|
| Missing username | Prompts the user to provide a username. |
| 404 | GitHub user not found. |
| 403 | Forbidden or API rate limit exceeded. |
| 500 | GitHub server error. |
| Network error | Unable to connect to GitHub. |
| Unknown error | Displays a general error message. |

## What I Learned

Building this project helped me practise:

- Working with command-line arguments using `process.argv`.
- Making API requests using `fetch()`.
- Understanding Promises and `async/await`.
- Handling errors using `try...catch`.
- Working with JSON responses.
- Iterating through arrays using `forEach()`.
- Using `switch` statements to handle different event types.
- Formatting dates using JavaScript's Date object.

## Future Improvements

- Add more GitHub event types.
- Improve the formatting of terminal output.
- Allow users to filter activities by event type.
- Display more information about individual activities.

---

**Author:** [Your GitHub username](https://github.com/your-username)

