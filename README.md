Online Book Library System
This is an Online Book Library System built with React and Redux. The application allows users to explore popular books, browse all books, search by title or author, view book details, and add new books to the library.

Features
Home Page: Displays popular books with ratings above 85.

Browse Page: Allows users to browse all available books with an option to filter them by category.

Book Info Page: Clicking on a book will take the user to a detailed page for that specific book.

Search Functionality: Users can search for books by author or title name.

Add Book Page: Users can add a new book to the library by filling out a form. After adding a book, a button will appear to redirect the user to the Browse Page.

Use Case
1. Home Page
Displays a list of popular books (books with a rating greater than 85). This page serves as a quick overview of high-rated books in the system.

2. Browse Page
Users can browse all available books in the library.

There is a category filter dropdown to filter books based on different categories.

Clicking on a book redirects the user to the Book Info Page, where detailed information about the selected book is displayed.

3. Book Info Page
Once a book is clicked in the Browse Page, users are directed to a page that displays detailed information about the book, including the title, author, rating, and description.

4. Search Functionality
Users can search for books either by author name or book title using a search bar.

5. Add Book Page
Users can add new books to the library by filling out a form with book details (e.g., title, author, category, rating, etc.).

After successfully adding a book, a button appears to redirect the user back to the Browse Page to view the newly added book.

Tech Stack
Frontend: React.js

State Management: Redux

Routing: React Router

Styling: (You can specify your styling approach, like CSS or styled-components)

Setup Instructions
Prerequisites
Before you begin, make sure you have the following installed:

Node.js (>= 14.x)

npm or yarn

Installation
Note: Node modules have been deleted due to size consumption. In order to use the project, follow the steps below:

Unzip the project folder if it's in a compressed format.

Open the project in any IDE or code editor of your choice.

Run the following command to install the necessary dependencies:

bash
Copy
Edit
npm install
Once the dependencies are installed, you can start the project by running:

bash
Copy
Edit
npm run dev
The app will run on http://localhost:3000.