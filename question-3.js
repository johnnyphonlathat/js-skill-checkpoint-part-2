

// เริ่มเขียนโค้ดตรงนี้
async function getUsers() {
    let responsive = await fetch("https://jsonplaceholder.typicode.com/users");

    let data = await responsive.json();

    let result = data
        .filter(user => user.name.length > 17)
        .map(user => user.name);

    return result;
}
getUsers().then(console.log);
