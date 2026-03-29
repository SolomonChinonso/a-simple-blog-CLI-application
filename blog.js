// Fetching my readline module from Javascript set of modules
const myBlog = require("readline");

// creating an interface that helps to input and output my commands
const author = myBlog.createInterface({
  input: process.stdin,
  output: process.stdout
});

// creating an empty Arrays for storage of my posts
let posts = [];

// creating a function for outputing user's direction using cosole.log
function menu() {
  console.log("Simple Blog CLI");
  console.log("1. Create Post");
  console.log("2. View Posts");
  console.log("3. Delete Post");
  console.log("4. Exit");

// creating function that directs the activity of the blog terminal
  author.question("Choose an option: ", (choice) => {
    if (choice === "1") createPost();
    else if (choice === "2") viewPosts();
    else if (choice === "3") deletePost();
    else if (choice === "4") author.close();
    else {
      console.log("Invalid option");
      menu();
    }
  });
}

// Functions for createPost(), viewPosts(), deletePost()
function createPost() {
  author.question("Enter post title: ", (title) => {
    author.question("Enter post content: ", (content) => {
      

      if (title.trim() === "" || content.trim() === "") {
        console.log("Empty post cannot be published");
        return createPost()
      } else {
        posts.push({ title, content });
        console.log("Post created successfully!");
      }
      menu();
    });
  });
}

function viewPosts() {
  if (posts.length === 0) {
    console.log("No blog posts available.");
  } else {
    posts.forEach((post, index) => {
      console.log(`\nPost ${index + 1}`);
      console.log("Title:", post.title);
      console.log("Content:", post.content);
      console.log("-------------------");
    });
  }
  menu();
}

function deletePost() {
  if (posts.length === 0) {
    console.log("No posts to delete.");
    return menu();
  }


  posts.forEach((post, index) => {
      console.log(`\nPost ${index + 1}`);
      console.log("Title:", post.title);
      console.log("Content:", post.content);
      console.log("-------------------");
    });

  author.question("Enter post number to delete: ", (num) => {
    const index = num - 1;

    if (posts[index]) {
      posts.splice(index, 1);
      console.log("Post deleted.");
    } else {
      console.log("Invalid number.");
      return deletePost()
    }

    menu();
  });
}

menu();