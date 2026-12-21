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
         data.forEach(events => {
            switch(data.type){
        case 'PushEvent':
            message = `Pushed changes to ${data.repo.name}`; 
            break;
        case 'WatchEvent':
            message = `Starred ${data.repo.name}`
            break;

    }
         });
          
        console.log(data)
    }else{
        console.error("Username unavailable")
    }
   
  
}
handleUserGitHubEvents()