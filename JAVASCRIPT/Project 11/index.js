
let user=document.getElementById('userid')

async function fetchuser(username){
    let response=await fetch(`https://api.github.com/users/${username}`)
    let result=await response.json();
    displayuser(result);
}


document.getElementById('btn').addEventListener('click',()=>{
    let userid=user.value;
    document.getElementById("userprofile").classList.add('seconddiv')
    document.getElementById("userprofile").classList.remove('seconddivhidden')
    fetchuser(userid);
});

function displayuser(result){
    const {avatar_url,name,bio,followers,following,public_repos,html_url} =result;   //destructuring

    if(!avatar_url){
        document.getElementById('userprofile').innerHTML=`<h1>User Not Found</h1>`
        return
    }
    // if(!bio){
    //     bio=''
    // }
    document.getElementById('userprofile').innerHTML=`
    <div class="userinfo">
                <img src=${avatar_url} class="userimage" alt="">
                <div class="userdetail">
                    <p class="username">${name}</p>
                    <p class="userbio">${bio}</p>
                </div>
            </div>
            <div class="userfollow">
                <div class="follower">
                    <div class="repo">
                        <p>Follower</p>
                        <p>${followers}</p>
                    </div>
                    <div class="repo">
                        <p>Following</p>
                        <p>${following}</p>
                    </div>
                    <div class="repo">
                        <p>Repository</p>
                        <p>${public_repos}</p>
                    </div>
                </div>
                <a href=${html_url} target='_blank' class="visitprofile">
                    <div class="visitprofile">
                        Visit Profile
                    </div>
                </a>
            </div>`
}
