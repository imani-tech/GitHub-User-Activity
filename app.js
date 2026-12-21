let username = process.argv[2]
if(username){
    //do something
}else{
    console.error("Please provide a GitHub username.")
    console.log("Usage: node app.js <username>")
    process.exit(1)
}
async function handleUserGitHubEvents() {
    try {
        const url = `https://api.github.com/users/${username}/events`
        const response = await fetch(url) 
        console.log(response)    
        if(!response.ok){ 
            let meaning;
            switch(response.status){
                case 404:
                    meaning = 'GitHub user not found'
                    break;
                case 403:
                    meaning = 'Forbidden or API rate limit exceeded'
                    break;
                case 500:
                    meaning = 'GitHub server error'
                    break;
                default:
                    meaning = 'Unknown error' 
                    break;           
            }
            throw new Error(`Request failed with status ${response.status} ${meaning}`)
        } 
            let data = await response.json()
            let message;
            data.forEach(event => {
                switch(event.type){
            case 'PushEvent':
                message = `Pushed changes to ${event.repo.name}`; 
                break;
            case 'WatchEvent':
                message = `Starred ${event.repo.name}`
                break;
            case 'IssuesEvent':
                message = `Interacted with an issue.`
                break;
            case 'ForkEvent':
                message = `Forked ${event.repo.name}`  
                break;
            default:
                message = `Performed an activity in ${event.repo.name}`;
                break;             
        }
        console.log(message)
            }); 
    
    } catch (error) {
        console.error(error.message)
    }  
}
handleUserGitHubEvents()