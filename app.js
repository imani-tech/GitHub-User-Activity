let username = process.argv[2]
if(username){
    //do something
}else{
    console.error("Please provide a GitHub username.")
    console.log("Usage: node app.js <username>")
    process.exit(1)
}
async function handleUserGitHubEvents() {
    const url = `https://api.github.com/users/${username}/events`
    const response = await fetch(url)     
    if(response.ok){  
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
          
       
    }else{
        console.error("Username unavailable")
    }
   
  
}
handleUserGitHubEvents()