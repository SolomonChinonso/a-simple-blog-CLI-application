# Simple Blog CLI

A command-line interface (CLI) application for creating, viewing, and deleting blog posts.

## Features
- Create new blog posts with title and content
- View all existing blog posts
- Delete a specific blog post
- Exit the application

## Usage
1. Run the application
2. Choose an option from the menu:
   - `1`: Create a new post
   - `2`: View all posts
   - `3`: Delete a post
   - `4`: Exit

## Code Structure
- `menu()`: Displays the main menu and handles user input
- `createPost()`: Creates a new blog post
- `viewPosts()`: Displays all existing blog posts
- `deletePost()`: Deletes a specific blog post

## Limitations
- Data is not persisted; posts are lost when the application exits
- No validation for post title or content
- No error handling for non-numeric input in delete option
-
